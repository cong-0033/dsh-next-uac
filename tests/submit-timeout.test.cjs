"use strict";

// Regression for the real update handoff: staging a full DSH archive takes
// longer than a normal guard status request. The submit response has its own
// bounded timeout, while an error status is still rejected at the short limit.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const net = require("node:net");
const os = require("node:os");
const path = require("node:path");
const { UpdateUacManager } = require("../source/lib/update-uac.cjs");

const results = [];
async function check(name, fn) {
  await fn();
  results.push({ name, ok: true });
  console.log(`ok - ${name}`);
}

const sha256 = (value) => crypto.createHash("sha256").update(value).digest("hex");

function delayedGuard(pipeName, artifactSize, delayMs) {
  return new Promise((resolve, reject) => {
    const server = net.createServer((socket) => {
      socket.on("error", () => {});
      let buffer = Buffer.alloc(0);
      let remaining = 0;
      let responded = false;
      const consume = () => {
        while (true) {
          if (remaining > 0) {
            const take = Math.min(remaining, buffer.length);
            if (take === 0) return;
            buffer = buffer.subarray(take);
            remaining -= take;
            if (remaining === 0 && !responded) {
              responded = true;
              setTimeout(() => {
                if (socket.destroyed) return;
                socket.write(`${JSON.stringify({
                  ok: true, status: "awaiting_health", txId: "a".repeat(32), healthToken: "b".repeat(64),
                  slot: "A", version: "2.0.30-next", entryPoint: "DSH NEXT.exe", deadlineUtc: "2099-01-01T00:00:00.000Z"
                })}\n`);
              }, delayMs);
              return;
            }
            continue;
          }
          const newline = buffer.indexOf(10);
          if (newline < 0) return;
          const request = JSON.parse(buffer.subarray(0, newline).toString("utf8"));
          buffer = buffer.subarray(newline + 1);
          if (request.op === "status") {
            socket.write(`${JSON.stringify({ ok: true, registered: true, enabled: true, mode: "silent_trusted", agentVersion: "test" })}\n`);
          } else if (request.op === "submit") {
            remaining = artifactSize;
            socket.write(`${JSON.stringify({ ok: true, accept: "artifact", txId: "a".repeat(32), artifactSize })}\n`);
          } else {
            socket.write(`${JSON.stringify({ ok: false, error: "unexpected_operation" })}\n`);
          }
        }
      };
      socket.on("data", (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        consume();
      });
    });
    server.once("error", reject);
    server.listen(pipeName, () => resolve(server));
  });
}

async function managerFor(name, artifact, delayMs, timeoutMs, submitTimeoutMs) {
  const userData = fs.mkdtempSync(path.join(os.tmpdir(), `dsh-submit-timeout-${name}-`));
  fs.writeFileSync(path.join(userData, "update-uac.json"), JSON.stringify({
    schema: "dsh-update-uac-preference/v1", promptForUac: false, updatedUtc: new Date().toISOString()
  }));
  const artifactPath = path.join(userData, "artifact.zip");
  fs.writeFileSync(artifactPath, artifact);
  const manifest = Buffer.from(JSON.stringify({
    schema: "dsh-trusted-update/v1", product: "DSH NEXT", channel: "next", version: "2.0.30-next",
    artifactSha256: sha256(artifact), artifactSize: artifact.length, entryPoint: "DSH NEXT.exe",
    abi: { node: "137", electron: "39.0.0" }
  })).toString("base64");
  const pipeName = `\\\\.\\pipe\\DshUpdateSubmitTimeout-${process.pid}-${name}-${Date.now()}`;
  const server = await delayedGuard(pipeName, artifact.length, delayMs);
  const manager = new UpdateUacManager({ userData, platform: "win32", pipeName, timeoutMs, submitTimeoutMs });
  return {
    manager, server, artifactPath, manifest,
    close: () => new Promise((resolve) => server.close(resolve))
  };
}

(async () => {
  const artifact = Buffer.from("delayed signed-update fixture\n");
  try {
    await check("delayed staging acknowledgement outlives the short status timeout", async () => {
      const fixture = await managerFor("slow-ok", artifact, 180, 40, 1500);
      try {
        const result = await fixture.manager.submitTrustedUpdate({
          artifactPath: fixture.artifactPath, manifestBase64: fixture.manifest, signatureBase64: "AA=="
        });
        assert.equal(result.txId, "a".repeat(32));
        assert.equal(result.version, "2.0.30-next");
        assert.equal(result.slot, "A");
        assert.equal(fixture.manager.snapshot().progress.stage, "health-checking");
        assert.deepEqual(fixture.manager.healthEnvironment(), {
          DSH_UPDATE_HEALTH_TX: "a".repeat(32), DSH_UPDATE_HEALTH_TOKEN: "b".repeat(64)
        });
      } finally {
        await fixture.close();
      }
    });

    await check("an unresponsive agent is still bounded by submitTimeoutMs", async () => {
      const fixture = await managerFor("slow-timeout", artifact, 300, 40, 80);
      try {
        await assert.rejects(fixture.manager.submitTrustedUpdate({
          artifactPath: fixture.artifactPath, manifestBase64: fixture.manifest, signatureBase64: "AA=="
        }), (error) => error.code === "guard_timeout");
      } finally {
        await fixture.close();
      }
    });

    console.log(JSON.stringify({ ok: true, checks: results.length, results }));
  } catch (error) {
    console.error(error && error.stack || error);
    process.exitCode = 1;
  }
})();
