import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import net from 'node:net';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const guardDir = path.join(repoRoot, 'guard');
const guardExe = path.join(guardDir, 'DshUpdateGuard.exe');
const signerExe = process.env.DSH_UAC_TEST_SIGNER || path.join(guardDir, 'ReleaseSigner.exe');
// Private signing fixtures are deliberately NOT published. Provide your own
// throwaway local test certificate when re-running this Windows-only harness.
const pfx = process.env.DSH_UAC_TEST_PFX || path.join(guardDir, 'keys', 'test-release-signer.pfx');
const pfxPassword = process.env.DSH_UAC_TEST_PFX_PASSWORD_FILE || path.join(guardDir, 'keys', 'pfx-password.txt');
const run = path.join(os.tmpdir(), 'dsh-next-uac-guard-test');
const root = path.join(run, 'install');
const dataDir = path.join(run, 'data');
const fixtureDir = path.join(run, 'fixtures');
const nodeExe = process.execPath;
const pipeName = `DshUpdateGuardTest-${process.pid}`;
function currentUserSid() {
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', '(New-Object System.Security.Principal.WindowsIdentity).User.Value'], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0 || !/^S-1-[0-9-]+$/.test(r.stdout.trim())) throw new Error('Could not determine the current Windows user SID');
  return r.stdout.trim();
}
const SID = process.env.DSH_UAC_TEST_SID || currentUserSid();
const ABI = { node: '137', electron: '39.0.0', modules: { 'test-native': '7' } };
const results = [];
const check = (name, condition, detail = '') => {
  if (!condition) throw new Error(`ASSERT FAILED: ${name}${detail ? ' — ' + detail : ''}`);
  results.push({ name, ok: true });
  console.log(`PASS ${name}`);
};
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');
const json = (o) => JSON.stringify(o);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

fs.rmSync(run, { recursive: true, force: true });
fs.mkdirSync(root, { recursive: true });
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(fixtureDir, { recursive: true });
fs.writeFileSync(path.join(root, 'baseline-release.txt'), 'original unslotted DSH installation 2.0.29\n');
const nodeHash = sha256(fs.readFileSync(nodeExe));
const policy = {
  Schema: 'dsh-update-guard-policy/v1', Product: 'DSH NEXT', Channel: 'next',
  InstallRoot: root, ClientExecutable: nodeExe, ClientSid: SID, ClientExeSha256: nodeHash,
  ClientVersion: '2.0.29', PublisherCertificateSha256: '5c50dcead3e1fba392002d4b34acc7740804c2d2f78d3bf28e1737bc8fb82dde',
  DataDirectory: dataDir, PipeName: pipeName, AbiJson: json(ABI), HealthTimeoutSeconds: 2,
};
const policyPath = path.join(run, 'policy.json');
fs.writeFileSync(policyPath, json(policy), 'utf8');
fs.writeFileSync(path.join(dataDir, 'state.json'), json({ Schema: 'dsh-update-guard-state/v1', Enabled: false, UpdatedUtc: '' }), 'utf8');

function makeFixture(name, files) {
  const src = path.join(fixtureDir, 'src-' + name);
  fs.mkdirSync(src, { recursive: true });
  for (const [rel, text] of Object.entries(files)) {
    const p = path.join(src, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text, 'utf8');
  }
  const zip = path.join(fixtureDir, name + '.zip');
  const cmd = `Compress-Archive -Path '${src}\\*' -DestinationPath '${zip}' -Force`;
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0 || !fs.existsSync(zip)) throw new Error('Compress-Archive failed: ' + r.stderr + r.stdout);
  return fs.readFileSync(zip);
}
function signManifest(manifest, name) {
  const mp = path.join(fixtureDir, name + '.manifest.json');
  const sp = path.join(fixtureDir, name + '.manifest.sig');
  fs.writeFileSync(mp, typeof manifest === 'string' ? manifest : json(manifest), 'utf8');
  const r = spawnSync(signerExe, ['sign', pfx, pfxPassword, mp, sp], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0) throw new Error('sign failed: ' + r.stderr + r.stdout);
  return { manifest: fs.readFileSync(mp).toString('base64'), signature: fs.readFileSync(sp, 'utf8') };
}
function manifestFor(version, artifact, extra = {}) {
  const m = { schema: 'dsh-trusted-update/v1', product: 'DSH NEXT', channel: 'next', installRoot: root, version,
    artifactSha256: sha256(artifact), artifactSize: artifact.length, entryPoint: 'app.js', healthTimeoutSeconds: 2, abi: ABI, ...extra };
  return m;
}
class Lines {
  constructor(socket) {
    this.socket = socket; this.buf = Buffer.alloc(0); this.queue = []; this.waiters = []; this.ended = false; this.err = null;
    socket.on('data', (chunk) => {
      this.buf = Buffer.concat([this.buf, chunk]);
      while (true) { const i = this.buf.indexOf(10); if (i < 0) break; const line = this.buf.subarray(0, i).toString('utf8'); this.buf = this.buf.subarray(i + 1); this.queue.push(line); this.flush(); }
    });
    socket.on('error', (e) => { this.err = e; this.flush(); });
    socket.on('close', () => { this.ended = true; this.flush(); });
  }
  flush() {
    while (this.waiters.length && (this.queue.length || this.ended || this.err)) {
      const w = this.waiters.shift(); clearTimeout(w.timer);
      if (this.queue.length) w.resolve(JSON.parse(this.queue.shift()));
      else w.reject(this.err || new Error('pipe closed'));
    }
  }
  read(timeout = 15000) { return new Promise((resolve, reject) => { const w = { resolve, reject, timer: null }; w.timer = setTimeout(() => { const i = this.waiters.indexOf(w); if (i >= 0) this.waiters.splice(i, 1); reject(new Error('pipe read timeout')); }, timeout); this.waiters.push(w); this.flush(); }); }
}
function connect() {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection(`\\\\.\\pipe\\${pipeName}`);
    const lines = new Lines(socket);
    socket.once('connect', () => resolve({ socket, lines }));
    socket.once('error', reject);
  });
}
async function call(req) {
  const { socket, lines } = await connect();
  socket.write(json(req) + '\n');
  try { return await lines.read(); } finally { socket.destroy(); }
}
async function submit(artifact, signed) {
  const { socket, lines } = await connect();
  socket.write(json({ op: 'submit', ...signed }) + '\n');
  const first = await lines.read();
  if (first.ok && first.accept === 'artifact') {
    socket.write(artifact);
    const fin = await lines.read();
    socket.destroy();
    return { first, final: fin };
  }
  socket.destroy();
  return { first, final: null };
}
async function submitAndDropAcknowledgement(artifact, signed) {
  const { socket, lines } = await connect();
  socket.write(json({ op: 'submit', ...signed }) + '\n');
  const first = await lines.read();
  if (!first.ok || first.accept !== 'artifact') {
    socket.destroy();
    return { first, final: null };
  }
  await new Promise((resolve, reject) => {
    socket.write(artifact, (error) => error ? reject(error) : resolve());
  });
  // Simulate a client that vanishes after uploading but before reading the
  // health handoff. The guard must switch, see the broken acknowledgement,
  // restore the running version, and never describe this as staging_failed.
  socket.destroy();
  return { first, final: null };
}
function logs() {
  const dir = path.join(dataDir, 'logs');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl')).sort().flatMap((f) => fs.readFileSync(path.join(dir, f), 'utf8').trim().split(/\r?\n/).filter(Boolean).map((x) => JSON.parse(x)));
}
function pointer() { const p = path.join(root, 'current'); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null; }
function slotFile(slot, rel) { return path.join(root, 'slots', slot, rel); }

let guard;
try {
 guard = spawn(guardExe, ['--console', '--policy', policyPath], { cwd: repoRoot, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let consoleOut = ''; guard.stdout.on('data', (d) => consoleOut += d); guard.stderr.on('data', (d) => consoleOut += d);
  for (let i = 0; i < 100 && !consoleOut.includes('DSH_GUARD_READY'); i++) await sleep(50);
  check('guard console starts with protected named pipe', consoleOut.includes('DSH_GUARD_READY'), consoleOut);
  guard.once('exit', (code) => { if (!guard.__expected) console.error('GUARD EXITED', code, consoleOut); });

  const st = await call({ op: 'status' });
  check('status reports registered and ordinary mode by default', st.ok && st.registered === true && st.enabled === false && st.mode === 'ordinary_uac');

  // A copy of the approved executable is still not the approved client path.
  const fakeNode = path.join(run, 'fake-node.exe');
  fs.copyFileSync(nodeExe, fakeNode);
  const evilProbe = `const net=require('net');const s=net.createConnection('\\\\\\\\.\\\\pipe\\\\'+process.env.TEST_PIPE);let d='';s.on('data',b=>{d+=b.toString();if(d.includes('\\n')){process.stdout.write(d.trim());s.end();}});s.on('connect',()=>s.write('{"op":"status"}\\n'));s.on('error',e=>{console.log('ERR '+e.message);process.exit(3)});setTimeout(()=>process.exit(2),5000);`;
  const badCaller = spawnSync(fakeNode, ['-e', evilProbe], { env: { ...process.env, TEST_PIPE: pipeName }, encoding: 'utf8', timeout: 8000, windowsHide: true });
  check('copied client executable (same SID, wrong path/hash) rejected', badCaller.stdout.includes('caller_rejected'), JSON.stringify(badCaller.stdout) + badCaller.stderr);
  const rejectLog = logs().find((x) => x.op === 'request.rejected' && x.reason === 'caller_rejected');
  check('unauthorized caller rejection is logged with observed path', !!rejectLog && rejectLog.caller.path.toLowerCase() === fakeNode.toLowerCase() && rejectLog.caller.sid === SID, JSON.stringify(rejectLog));
  fs.rmSync(fakeNode, { force: true });

  const v30 = makeFixture('v230', { 'app.js': 'console.log("DSH fixture 2.0.30");\n', 'runtime/note.txt': '2.0.30' });
  const v30Signed = signManifest(manifestFor('2.0.30', v30), 'v230');
  const disabledAttempt = await submit(v30, v30Signed);
  check('silent submit rejected while toggle is in ordinary-UAC mode', disabledAttempt.first.ok === false && disabledAttempt.first.error === 'silent_mode_disabled');
  check('disabled-mode rejection logged', logs().some((x) => x.op === 'update.rejected' && x.reason === 'silent_mode_disabled' && x.mode === 'ordinary_uac'));

  const enabled = await call({ op: 'set-mode', enabled: true });
  check('set-mode enables restricted silent channel and logs mode', enabled.ok && enabled.enabled === true && logs().some((x) => x.op === 'mode.changed' && x.mode === 'silent_trusted'));
  const disabledAgain = await call({ op: 'set-mode', enabled: false });
  check('toggle can restore ordinary mode', disabledAgain.ok && disabledAgain.enabled === false);
  const reenabled = await call({ op: 'set-mode', enabled: true });
  check('silent channel can be enabled again', reenabled.ok && reenabled.enabled === true);

  const r30 = await submit(v30, v30Signed);
  check('valid signed v2.0.30 accepted and awaits health', r30.first.ok && r30.first.accept === 'artifact' && r30.final && r30.final.ok && r30.final.status === 'awaiting_health', JSON.stringify(r30));
  check('atomic current pointer selects slot A with version 2.0.30', pointer()?.slot === 'A' && pointer()?.version === '2.0.30', JSON.stringify(pointer()));
  check('extracted payload and staged artifact exist in slot A', fs.existsSync(slotFile('A', 'app.js')) && fs.existsSync(slotFile('A', 'runtime/note.txt')) && fs.existsSync(slotFile('A', 'payload.dshpkg')));
  check('update audit has mode/caller/signature/SHA256/preflight/switch', ['update.signature', 'update.sha256', 'update.preflight', 'update.switch'].every((op) => logs().some((x) => x.op === op && x.ok && x.mode === 'silent_trusted' && x.caller && x.caller.verified === true)));
  const ok30 = await call({ op: 'health-ok', txId: r30.final.txId, token: r30.final.healthToken });
  check('health-ok commits v2.0.30 and clears pending', ok30.ok && ok30.status === 'committed' && pointer()?.slot === 'A' && !fs.existsSync(path.join(dataDir, 'pending.json')) && logs().some((x) => x.op === 'update.committed' && x.ok));

  const v31 = makeFixture('v231', { 'app.js': 'console.log("DSH fixture 2.0.31");\n', 'runtime/note.txt': '2.0.31' });
  const v31Signed = signManifest(manifestFor('2.0.31', v31), 'v231');
  const r31 = await submit(v31, v31Signed);
  check('valid v2.0.31 switches to inactive slot B while preserving A', r31.final?.ok && pointer()?.slot === 'B' && pointer()?.version === '2.0.31' && fs.existsSync(slotFile('A', 'app.js')) && fs.readFileSync(slotFile('A', 'app.js'), 'utf8').includes('2.0.30'));
  const fail31 = await call({ op: 'health-fail', txId: r31.final.txId, token: r31.final.healthToken });
  check('health-fail rolls pointer back to previous stable slot A / v2.0.30', fail31.ok && fail31.status === 'rolled_back' && pointer()?.slot === 'A' && pointer()?.version === '2.0.30');
  check('rollback is logged with target and restored details', logs().some((x) => x.op === 'update.rollback' && x.ok && x.reason === 'health_check_failed' && x.targetSlot === 'B' && x.restored === 'previous_version_slot'));
  check('previous slot A remains intact after rollback', fs.readFileSync(slotFile('A', 'app.js'), 'utf8').includes('2.0.30'));
  check('rejected slot B is removed only after the stable pointer is restored', !fs.existsSync(path.join(root, 'slots', 'B')) && logs().some((x) => x.op === 'update.cleanup' && x.ok && x.removedSlot === 'B' && x.reason === 'health_check_failed'));

  // Replay protection and unauthorized health tokens.
  const replay = await submit(v30, v30Signed);
  check('replayed/older signed update rejected before artifact transfer', replay.first.ok === false && replay.first.error === 'version_not_newer', JSON.stringify(replay.first));
  const tamperedToken = await call({ op: 'health-ok', txId: r30.final.txId, token: 'not-the-token' });
  check('invalid health token rejected', tamperedToken.ok === false && ['no_pending', 'health_token_invalid'].includes(tamperedToken.error));

  // ABI preflight failure: signed manifest is authentic, but native ABI is incompatible.
  const v33 = makeFixture('v233', { 'app.js': 'console.log("must not activate 2.0.33");\n' });
  const badAbiManifest = manifestFor('2.0.33', v33, { abi: { ...ABI, modules: { 'test-native': '99' } } });
  const badAbiSigned = signManifest(badAbiManifest, 'v233-badabi');
  const abiBefore = JSON.stringify(pointer());
  const abiAttempt = await submit(v33, badAbiSigned);
  check('incompatible native ABI rejected by preflight before artifact or switch', abiAttempt.first.ok === false && abiAttempt.first.error === 'abi_native_module_mismatch' && JSON.stringify(pointer()) === abiBefore, JSON.stringify(abiAttempt));
  check('failed ABI preflight is logged', logs().some((x) => x.op === 'update.preflight' && x.ok === false && x.reason === 'abi_native_module_mismatch'));

  // ABI node mismatch too.
  const badNodeSigned = signManifest(manifestFor('2.0.33', v33, { abi: { ...ABI, node: '999' } }), 'v233-badnode');
  const nodeAttempt = await submit(v33, badNodeSigned);
  check('incompatible host ABI rejected by preflight', nodeAttempt.first.ok === false && nodeAttempt.first.error === 'abi_host_runtime_mismatch' && JSON.stringify(pointer()) === abiBefore);

  // Valid signature but artifact bytes do not match signed SHA256.
  const v34 = makeFixture('v234', { 'app.js': 'console.log("authentic 2.0.34");\n' });
  const v34GoodSigned = signManifest(manifestFor('2.0.34', v34), 'v234');
  const tamperedV34 = Buffer.from(v34);
  tamperedV34[tamperedV34.length - 1] ^= 1;
  const shaAttempt = await submit(tamperedV34, v34GoodSigned);
  check('artifact SHA256 mismatch rejected after transfer', shaAttempt.first.ok && shaAttempt.final && shaAttempt.final.ok === false && shaAttempt.final.error === 'sha256_mismatch', JSON.stringify(shaAttempt));
  check('SHA256 mismatch keeps current stable version and logs both expected/actual', pointer()?.version === '2.0.30' && logs().some((x) => x.op === 'update.sha256' && !x.ok && x.reason === 'sha256_mismatch' && x.expectedSha256 && x.actualSha256));
  check('rejected artifact does not create a pending transaction', !fs.existsSync(path.join(dataDir, 'pending.json')));

  // Forge manifest signature by modifying bytes while retaining the signature.
  const goodBytes = Buffer.from(v34GoodSigned.manifest, 'base64');
  const idx = goodBytes.indexOf(Buffer.from('2.0.34'));
  goodBytes[idx] = '9'.charCodeAt(0);
  const forged = await submit(v34, { manifest: goodBytes.toString('base64'), signature: v34GoodSigned.signature });
  check('forged/tampered manifest signature rejected', forged.first.ok === false && forged.first.error === 'manifest_signature_invalid', JSON.stringify(forged.first));
  check('forged signature rejection logged', logs().some((x) => x.op === 'update.signature' && !x.ok && x.reason === 'manifest_signature_invalid'));

  // Health timeout: guard rolls back even when the new version never calls health-fail.
  const v32 = makeFixture('v232', { 'app.js': 'console.log("unhealthy 2.0.32");\n' });
  const v32Signed = signManifest(manifestFor('2.0.32', v32, { healthTimeoutSeconds: 1 }), 'v232');
  const r32 = await submit(v32, v32Signed);
  check('v2.0.32 staged to slot B awaiting health', r32.final?.ok && pointer()?.slot === 'B' && pointer()?.version === '2.0.32');
  const offWhilePending = await call({ op: 'set-mode', enabled: false });
  check('mode can be toggled back to ordinary UAC while a transaction is waiting for health', offWhilePending.ok && offWhilePending.enabled === false);
  await sleep(2400);
  check('monitor auto-rolls back to stable A / v2.0.30 after health deadline', pointer()?.slot === 'A' && pointer()?.version === '2.0.30' && !fs.existsSync(path.join(dataDir, 'pending.json')));
  check('timeout rollback logged with the actual ordinary-UAC mode', logs().some((x) => x.op === 'update.rollback' && x.ok && x.reason === 'health_timeout' && x.targetSlot === 'B' && x.mode === 'ordinary_uac'));
  check('timeout cleanup removed the rejected slot B and preserved A', !fs.existsSync(path.join(root, 'slots', 'B')) && fs.readFileSync(slotFile('A', 'app.js'), 'utf8').includes('2.0.30'));
  const onAgain = await call({ op: 'set-mode', enabled: true });
  check('silent mode can be re-enabled after a timeout rollback', onAgain.ok && onAgain.enabled === true);

  // The same valid newer version can be retried after its failed attempt was rolled back.
  const retrySigned = signManifest(manifestFor('2.0.32', v32), 'v232-retry');
  const retry = await submit(v32, retrySigned);
  check('valid retry after rollback is accepted', retry.final?.ok && pointer()?.slot === 'B' && pointer()?.version === '2.0.32');
  const commit32 = await call({ op: 'health-ok', txId: retry.final.txId, token: retry.final.healthToken });
  check('retried v2.0.32 commits after health-ok', commit32.ok && commit32.status === 'committed' && pointer()?.version === '2.0.32');

  // A dropped health acknowledgement must not strand the pointer on a slot
  // that never got its one-shot health token.
  const v35 = makeFixture('v235', { 'app.js': 'console.log("must be rolled back when ack is lost");\n' });
  const v35Signed = signManifest(manifestFor('2.0.35', v35), 'v235');
  const lostAck = await submitAndDropAcknowledgement(v35, v35Signed);
  check('precondition: ack-drop attempt uploaded the signed artifact', lostAck.first.ok === true && lostAck.first.accept === 'artifact');
  let ackRolledBack = false;
  for (let i = 0; i < 30; i++) {
    if (pointer()?.slot === 'B' && pointer()?.version === '2.0.32' && logs().some((x) => x.op === 'update.acknowledgement_failed' && x.ok === false && x.reason === 'health_handoff_delivery_failed')) {
      ackRolledBack = true;
      break;
    }
    await sleep(100);
  }
  check('lost health acknowledgement restores the running slot', ackRolledBack && !fs.existsSync(path.join(dataDir, 'pending.json')) && !fs.existsSync(path.join(root, 'slots', 'A')), JSON.stringify({ pointer: pointer(), pending: fs.existsSync(path.join(dataDir, 'pending.json')) }));
  check('ack failure is logged truthfully and separately from validation/staging errors',
    logs().some((x) => x.op === 'update.switch' && x.ok && x.toVersion === '2.0.35') &&
    logs().some((x) => x.op === 'update.acknowledgement_failed' && x.ok === false && x.reason === 'health_handoff_delivery_failed' && x.rolledBack === true) &&
    logs().some((x) => x.op === 'update.rollback' && x.ok && x.reason === 'health_handoff_delivery_failed') &&
    !logs().some((x) => x.op === 'update.rejected' && x.reason === 'staging_failed'));

  // Last transaction restore baseline path is also robust; every update is explicitly logged.
  const operations = new Set(logs().map((x) => x.op));
  check('audit contains update lifecycle operations', ['mode.changed', 'update.submitted', 'update.signature', 'update.preflight', 'update.sha256', 'update.switch', 'update.committed', 'update.rollback'].every((x) => operations.has(x)));
  check('every audit record has UTC timestamp, result and operation', logs().every((x) => typeof x.timestampUtc === 'string' && typeof x.op === 'string' && typeof x.ok === 'boolean'));

  fs.writeFileSync(path.join(run, 'result.json'), JSON.stringify({ ok: true, checks: results.length, checksPassed: results, pointer: pointer(), logs: logs().length }, null, 2));
  console.log(`ALL ${results.length} CHECKS PASSED`);
} catch (e) {
  console.error(e.stack || String(e));
  try { fs.writeFileSync(path.join(run, 'result.json'), JSON.stringify({ ok: false, error: e.stack || String(e), checksPassed: results }, null, 2)); } catch {}
  process.exitCode = 1;
} finally {
  if (guard) { guard.__expected = true; try { guard.kill(); } catch {} }
}
