import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '..');
const guardDir = path.join(repoRoot, 'guard');
const guardExe = path.join(guardDir, 'DshUpdateGuard.exe');
const launcherExe = path.join(repoRoot, 'launcher', 'DshUpdateLauncher.exe');
const slotClient = path.join(here, 'bin', 'SlotClient.exe');
const signerExe = process.env.DSH_UAC_TEST_SIGNER || path.join(guardDir, 'ReleaseSigner.exe');
// These fixtures are not published. See the public README/acceptance report.
const pfx = process.env.DSH_UAC_TEST_PFX || path.join(guardDir, 'keys', 'test-release-signer.pfx');
const pfxPassword = process.env.DSH_UAC_TEST_PFX_PASSWORD_FILE || path.join(guardDir, 'keys', 'pfx-password.txt');
const run = path.join(os.tmpdir(), 'dsh-next-uac-launcher-test');
const root = path.join(run, 'install');
const dataDir = path.join(run, 'data');
const fixtureDir = path.join(run, 'fixtures');
const pipeName = `DshUpdateGuardLauncher-${process.pid}`;
function currentUserSid() {
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', '(New-Object System.Security.Principal.WindowsIdentity).User.Value'], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0 || !/^S-1-[0-9-]+$/.test(r.stdout.trim())) throw new Error('Could not determine the current Windows user SID');
  return r.stdout.trim();
}
const SID = process.env.DSH_UAC_TEST_SID || currentUserSid();
const ABI = { node: '137', electron: '39.0.0', modules: { 'test-native': '7' } };
const results = [];
const json = (x) => JSON.stringify(x);
const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (name, condition, detail = '') => {
  if (!condition) throw new Error(`ASSERT FAILED: ${name}: ${detail}`);
  results.push({ name, ok: true });
  console.log(`PASS ${name}`);
};

fs.rmSync(run, { recursive: true, force: true });
for (const d of [root, dataDir, fixtureDir, path.join(run, 'baseline'), path.join(run, 'requests')]) fs.mkdirSync(d, { recursive: true });
const baselineExe = path.join(run, 'baseline', 'SlotClient.exe');
fs.copyFileSync(slotClient, baselineExe);
const clientHash = sha256(fs.readFileSync(baselineExe));
const policy = {
  Schema: 'dsh-update-guard-policy/v1', Product: 'DSH NEXT', Channel: 'next',
  InstallRoot: root, ClientExecutable: baselineExe, ClientSid: SID,
  ClientExeSha256: clientHash, ClientVersion: '2.0.29',
  PublisherCertificateSha256: '5c50dcead3e1fba392002d4b34acc7740804c2d2f78d3bf28e1737bc8fb82dde',
  DataDirectory: dataDir, PipeName: pipeName, AbiJson: json(ABI), HealthTimeoutSeconds: 8,
};
const policyPath = path.join(run, 'policy.json');
fs.writeFileSync(policyPath, json(policy), 'utf8');
fs.writeFileSync(path.join(dataDir, 'state.json'), json({ Schema: 'dsh-update-guard-state/v1', Enabled: false, UpdatedUtc: '' }), 'utf8');

function signManifest(manifest, name) {
  const mp = path.join(fixtureDir, name + '.manifest.json');
  const sp = path.join(fixtureDir, name + '.manifest.sig');
  fs.writeFileSync(mp, json(manifest), 'utf8');
  const r = spawnSync(signerExe, ['sign', pfx, pfxPassword, mp, sp], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0) throw new Error('signing fixture failed: ' + r.stderr + r.stdout);
  return { manifest: fs.readFileSync(mp).toString('base64'), signature: fs.readFileSync(sp, 'utf8') };
}
function makeFixture(version) {
  const src = path.join(fixtureDir, 'src-' + version);
  fs.mkdirSync(src, { recursive: true });
  fs.copyFileSync(slotClient, path.join(src, 'SlotClient.exe'));
  const zip = path.join(fixtureDir, 'v' + version + '.zip');
  const cmd = `Compress-Archive -Path '${src}\\*' -DestinationPath '${zip}' -Force`;
  const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', cmd], { encoding: 'utf8', windowsHide: true });
  if (r.status !== 0 || !fs.existsSync(zip)) throw new Error('Compress-Archive failed: ' + r.stderr + r.stdout);
  const artifact = fs.readFileSync(zip);
  const manifest = { schema: 'dsh-trusted-update/v1', product: 'DSH NEXT', channel: 'next', installRoot: root, version,
    artifactSha256: sha256(artifact), artifactSize: artifact.length, entryPoint: 'SlotClient.exe', healthTimeoutSeconds: 8, abi: ABI };
  return { artifact, signed: signManifest(manifest, 'v' + version) };
}
let sequence = 0;
async function viaLauncher(req, artifactPath = null) {
  const n = ++sequence;
  const reqPath = path.join(run, 'requests', `req-${n}.json`);
  const outPath = path.join(run, 'requests', `out-${n}.json`);
  fs.writeFileSync(reqPath, json(req), 'utf8');
  fs.rmSync(outPath, { force: true });
  const child = ['--pipe', pipeName, '--request', reqPath, '--out', outPath];
  if (artifactPath) child.push('--artifact', artifactPath);
  const r = spawnSync(launcherExe, ['--policy', policyPath, '--', ...child], { encoding: 'utf8', timeout: 10000, windowsHide: true });
  if (r.status !== 0) throw new Error(`launcher failed (${r.status}): ${r.stderr} ${r.stdout}`);
  for (let i = 0; i < 400 && !fs.existsSync(outPath); i++) await sleep(25);
  if (!fs.existsSync(outPath)) throw new Error('slot client produced no response');
  const text = fs.readFileSync(outPath, 'utf8').trim();
  const lines = text.split(/\r?\n/).map((x) => JSON.parse(x));
  return lines.length > 1 ? { first: lines[0], final: lines[1] } : lines[0];
}
function pointer() { const p = path.join(root, 'current'); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null; }
function logs() {
  const dir = path.join(dataDir, 'logs');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((x) => x.endsWith('.jsonl')).sort().flatMap((f) => fs.readFileSync(path.join(dir, f), 'utf8').trim().split(/\r?\n/).filter(Boolean).map((x) => JSON.parse(x)));
}
let guard;
try {
 guard = spawn(guardExe, ['--console', '--policy', policyPath], { cwd: repoRoot, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let consoleOut = ''; guard.stdout.on('data', (d) => consoleOut += d); guard.stderr.on('data', (d) => consoleOut += d);
  for (let i = 0; i < 100 && !consoleOut.includes('DSH_GUARD_READY'); i++) await sleep(50);
  check('guard console ready for launcher integration', consoleOut.includes('DSH_GUARD_READY'), consoleOut);

  const baseStatus = await viaLauncher({ op: 'status' });
  check('launcher selects pinned baseline while current pointer is absent', baseStatus.ok && baseStatus.caller?.path.toLowerCase() === baselineExe.toLowerCase() && baseStatus.caller?.identity === 'baseline_client', json(baseStatus));
  const mode = await viaLauncher({ op: 'set-mode', enabled: true });
  check('baseline can enable silent mode through actual pipe', mode.ok && mode.enabled === true);

  const v30 = makeFixture('2.0.30');
  const artifact30 = path.join(fixtureDir, 'v2.0.30.zip');
  const submitted30 = await viaLauncher({ op: 'submit', ...v30.signed }, artifact30);
  check('baseline fixture submits signed update and guard awaits health', submitted30.first?.accept === 'artifact' && submitted30.final?.ok && submitted30.final.status === 'awaiting_health', json(submitted30));
  const p30 = pointer();
  check('pointer carries signed entry point and executable SHA256', p30?.slot === 'A' && p30?.entryPoint === 'SlotClient.exe' && p30?.executableSha256 === clientHash, json(p30));

  const slotStatus = await viaLauncher({ op: 'status' });
  const expectedA = path.join(root, 'slots', 'A', 'SlotClient.exe').toLowerCase();
  check('launcher now starts the active slot executable, not baseline', slotStatus.ok && slotStatus.caller?.path.toLowerCase() === expectedA && slotStatus.caller?.identity === 'current_slot_client', json(slotStatus));
  check('actual running slot executable is authorized by guard for pipe operations', slotStatus.caller?.verified === true && slotStatus.current?.slot === 'A', json(slotStatus));
  const healthy30 = await viaLauncher({ op: 'health-ok', txId: submitted30.final.txId, token: submitted30.final.healthToken });
  check('active slot fixture commits health-ok through real launcher launch', healthy30.ok && healthy30.status === 'committed' && pointer()?.slot === 'A' && !fs.existsSync(path.join(dataDir, 'pending.json')), json(healthy30));

  const copied = path.join(run, 'copied', 'SlotClient.exe');
  fs.mkdirSync(path.dirname(copied), { recursive: true }); fs.copyFileSync(slotClient, copied);
  const copiedReq = path.join(run, 'requests', 'evil.json'); const copiedOut = path.join(run, 'requests', 'evil-out.json');
  fs.writeFileSync(copiedReq, '{"op":"status"}', 'utf8');
  const evil = spawnSync(copied, ['--pipe', pipeName, '--request', copiedReq, '--out', copiedOut], { encoding: 'utf8', timeout: 8000, windowsHide: true });
  const evilReply = fs.existsSync(copiedOut) ? JSON.parse(fs.readFileSync(copiedOut, 'utf8').split(/\r?\n/)[0]) : null;
  check('copied slot executable is rejected outside the current slot path', evilReply?.ok === false && evilReply.error === 'caller_rejected', json(evilReply) + evil.stderr);
  check('copy rejection logs observed caller and reason', logs().some((x) => x.op === 'request.rejected' && x.reason === 'caller_rejected' && x.caller?.path.toLowerCase() === copied.toLowerCase()));

  const v31 = makeFixture('2.0.31');
  const submitted31 = await viaLauncher({ op: 'submit', ...v31.signed }, path.join(fixtureDir, 'v2.0.31.zip'));
  check('active slot A can submit the next signed update into inactive slot B', submitted31.final?.ok && submitted31.final.status === 'awaiting_health' && submitted31.final.slot === 'B' && pointer()?.slot === 'B' && fs.existsSync(path.join(root, 'slots', 'A', 'SlotClient.exe')), json(submitted31));
  const fail31 = await viaLauncher({ op: 'health-fail', txId: submitted31.final.txId, token: submitted31.final.healthToken });
  for (let i = 0; i < 240 && fs.existsSync(path.join(root, 'slots', 'B')); i++) await sleep(25);
  const deferredCleanup = logs().some((x) => x.op === 'update.cleanup' && x.ok === true && x.deferred === true && x.removedSlot === 'B');
  check('new slot B health failure rolls pointer back to A and deferred cleanup removes the rejected slot', fail31.ok && fail31.status === 'rolled_back' && pointer()?.slot === 'A' && pointer()?.version === '2.0.30' && !fs.existsSync(path.join(root, 'slots', 'B')) && deferredCleanup, json(fail31) + ' deferredCleanup=' + deferredCleanup);
  const restored = await viaLauncher({ op: 'status' });
  check('launcher returns to and authenticates restored slot A after rollback', restored.ok && restored.caller?.path.toLowerCase() === expectedA && restored.caller?.identity === 'current_slot_client', json(restored));
  check('audit records both baseline and actual current-slot callers', logs().some((x) => x.caller?.identity === 'baseline_client' && x.caller?.verified) && logs().some((x) => x.caller?.identity === 'current_slot_client' && x.caller?.verified));

  fs.appendFileSync(path.join(root, 'slots', 'A', 'SlotClient.exe'), Buffer.from([0]));
  const tampered = spawnSync(launcherExe, ['--policy', policyPath, '--', '--pipe', pipeName], { encoding: 'utf8', timeout: 10000, windowsHide: true });
  check('launcher refuses an active-slot executable with changed SHA256', tampered.status === 3 && tampered.stderr.includes('pointer_invalid'), json(tampered));
  console.log(`ALL ${results.length} LAUNCHER CHECKS PASSED`);
  fs.writeFileSync(path.join(here, 'results', 'launcher-harness.json'), json({ ok: true, checks: results.length, results }));
} catch (error) {
  fs.writeFileSync(path.join(here, 'results', 'launcher-harness.json'), json({ ok: false, results, error: String(error.stack || error) }));
  console.error(String(error.stack || error));
  process.exitCode = 1;
} finally {
  if (guard) guard.kill();
}
