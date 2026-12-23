"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const net = require("node:net");
const { UpdateUacManager, SCOPE_TEXT } = require("../source/lib/update-uac.cjs");

function fakeGuard(pipeName, state) {
  const requests = [];
  const server = net.createServer((socket) => {
    let buffer = "";
    socket.on("data", (chunk) => {
      buffer += chunk.toString("utf8");
      let newline;
      while ((newline = buffer.indexOf("\n")) >= 0) {
        const request = JSON.parse(buffer.slice(0, newline));
        buffer = buffer.slice(newline + 1);
        requests.push(request);
        if (request.op === "status") {
          socket.write(`${JSON.stringify({ ok: true, registered: true, enabled: state.enabled, mode: state.enabled ? "silent_trusted" : "ordinary_uac", agentVersion: "1.0.0", scope: "DSH self-update only" })}\n`);
        } else if (request.op === "set-mode") {
          state.enabled = request.enabled === true;
          socket.write(`${JSON.stringify({ ok: true, registered: true, enabled: state.enabled, agentVersion: "1.0.0" })}\n`);
        } else {
          socket.write(`${JSON.stringify({ ok: false, error: "unknown_operation" })}\n`);
        }
      }
    });
  });
  return new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(pipeName, () => resolve({ server, requests }));
  });
}

async function main() {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), "dsh-update-uac-test-"));
  const pipeName = `\\\\.\\pipe\\DshUpdateUacTest-${process.pid}-${Date.now()}`;
  const guardExePath = __filename;
  const installRequestFile = path.join(userData, "install-request.b64");
  fs.writeFileSync(installRequestFile, "dGVzdA==");

  const first = new UpdateUacManager({ userData, platform: "win32", pipeName, guardExePath, installRequestFile, timeoutMs: 1000 });
  assert.equal(first.snapshot().promptForUac, true);
  assert.equal(first.snapshot().effectiveMode, "ordinary_uac");
  assert.match(first.snapshot().scopeText, /仅控制 DSH 自更新/);
  assert.equal(first.snapshot().scopeText, SCOPE_TEXT);
  await first.refresh();
  assert.equal(first.snapshot().agentReachable, false);

  // A first silent-mode opt-in invokes exactly one fixed, signed agent registration.
  const guardState = { enabled: false };
  let guard;
  let elevateCalls = 0;
  first.options.elevate = async function(exe, request) {
    assert.equal(exe, guardExePath);
    assert.equal(request, "dGVzdA==");
    assert.equal(arguments.length, 2);
    elevateCalls += 1;
    guard = await fakeGuard(pipeName, guardState);
  };
  let snapshot = await first.setPromptForUac(false);
  assert.equal(elevateCalls, 1);
  assert.equal(snapshot.promptForUac, false);
  assert.equal(snapshot.effectiveMode, "silent_trusted");
  assert.equal(snapshot.silentReady, true);
  assert.equal(snapshot.registered, true);
  assert.equal(guardState.enabled, true);
  assert.deepEqual(guard.requests.map((r) => r.op), ["status", "set-mode"]);
  assert.equal(guard.requests[1].enabled, true);
  assert.equal(JSON.parse(fs.readFileSync(path.join(userData, "update-uac.json"), "utf8")).promptForUac, false);

  // Re-opening the client restores the saved choice.
  const reopened = new UpdateUacManager({ userData, platform: "win32", pipeName, guardExePath, installRequestFile, timeoutMs: 1000, elevate: async () => { assert.fail("already registered agent must not prompt again"); } });
  await reopened.refresh();
  assert.equal(reopened.snapshot().promptForUac, false);
  assert.equal(reopened.snapshot().silentReady, true);

  // A previously registered agent does not prompt again.
  snapshot = await reopened.setPromptForUac(true);
  assert.equal(snapshot.promptForUac, true);
  assert.equal(snapshot.effectiveMode, "ordinary_uac");
  assert.equal(snapshot.silentReady, false);
  assert.equal(guardState.enabled, false);
  assert.equal(guard.requests.at(-2).op, "set-mode");
  assert.equal(guard.requests.at(-2).enabled, false);
  assert.equal(guard.requests.at(-1).op, "status");
  assert.equal(elevateCalls, 1);
  const beforeSecondOptIn = guard.requests.length;
  snapshot = await reopened.setPromptForUac(false);
  assert.equal(snapshot.silentReady, true);
  assert.equal(elevateCalls, 1);
  assert.equal(guard.requests.length, beforeSecondOptIn + 2);

  // Local size/SHA checks fail before anything can be queued to the agent.
  const artifact = path.join(userData, "untrusted.zip");
  fs.writeFileSync(artifact, "not a signed release");
  const manifest = Buffer.from(JSON.stringify({
    schema: "dsh-trusted-update/v1", product: "DSH NEXT", version: "9.9.9", artifactSha256: "0".repeat(64),
    artifactSize: fs.statSync(artifact).size, entryPoint: "resources/app.asar", abi: { node: "24.22.23", electron: "44.11.5" }
  })).toString("base64");
  await assert.rejects(reopened.submitTrustedUpdate({ artifactPath: artifact, manifestBase64: manifest, signatureBase64: "AA==" }), (error) => error.code === "sha256_mismatch");
  await assert.rejects(reopened.submitTrustedUpdate({ artifactPath: artifact, manifestBase64: Buffer.from("{}").toString("base64"), signatureBase64: "AA==" }), (error) => error.code === "manifest_invalid");
  assert.equal(guard.requests.length, beforeSecondOptIn + 2, "forged packages never reach the agent");

  // With ordinary mode selected, even a seemingly signed submission is refused locally.
  await reopened.setPromptForUac(true);
  await assert.rejects(reopened.submitTrustedUpdate({ artifactPath: artifact, manifestBase64: manifest, signatureBase64: "AA==" }), (error) => error.code === "silent_mode_disabled");

  // Cancelling first registration leaves ordinary UAC selected and saves no silent preference.
  const cancelData = fs.mkdtempSync(path.join(os.tmpdir(), "dsh-update-uac-cancel-"));
  const cancel = new UpdateUacManager({ userData: cancelData, platform: "win32", pipeName: `${pipeName}-missing`, guardExePath, installRequestFile, timeoutMs: 250 });
  cancel.options.elevate = async () => { throw Object.assign(new Error("cancelled"), { code: "uac_registration_cancelled" }); };
  await assert.rejects(cancel.setPromptForUac(false), (error) => error.code === "uac_registration_cancelled");
  assert.equal(cancel.snapshot().promptForUac, true);
  assert.equal(cancel.snapshot().lastError.code, "uac_registration_cancelled");
  assert.equal(fs.existsSync(path.join(cancelData, "update-uac.json")), false);

  await new Promise((resolve) => guard.server.close(resolve));
  console.log(JSON.stringify({ ok: true, tests: 22, requests: guard.requests.map((r) => r.op), userData }));
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
