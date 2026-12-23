"use strict";

// Isolated contract tests for the signed-feed client.  They use a temporary
// directory and never touch the installed DSH or any real certificate store.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");
const { TrustedUpdateClient, compareUpdateVersions } = require(path.resolve(__dirname, "..", "source", "lib", "update-uac.cjs"));

const results = [];
async function test(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`ok - ${name}`);
  } catch (error) {
    results.push({ name, ok: false, error: String(error && error.stack || error) });
    console.log(`not ok - ${name}\n${error && error.stack || error}`);
  }
}

const sha = (value) => crypto.createHash("sha256").update(value).digest("hex");
function manifestFor(overrides = {}) {
  const artifact = Buffer.from("DSH TRUSTED UPDATE FIXTURE\n", "utf8");
  return {
    artifact,
    manifest: {
      schema: "dsh-trusted-update/v1",
      product: "DSH NEXT",
      channel: "next",
      version: "2.0.30-next",
      artifactSha256: sha(artifact),
      artifactSize: artifact.length,
      entryPoint: "DSH NEXT.exe",
      abi: { node: "137", electron: "39.0.0" },
      ...overrides,
    },
  };
}

(async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "dsh-trusted-client-"));
  try {
    await test("missing feed is unavailable, never a public fallback", async () => {
      const client = new TrustedUpdateClient({});
      await assert.rejects(() => client.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === "trusted_feed_unavailable");
    });

    await test("rejects non-HTTPS remote transports, credentials, and file unless explicitly enabled", () => {
      for (const feedUrl of [
        "http://updates.example.test/manifest.json",
        "https://user:pass@updates.example.test/manifest.json",
        "file:///C:/temp/manifest.json",
        "javascript:alert(1)",
      ]) {
        const client = new TrustedUpdateClient({ feedUrl });
        assert.throws(() => client.allowedUrl(feedUrl), (e) => e.code === "trusted_feed_url_rejected");
      }
      const loopback = new TrustedUpdateClient({ feedUrl: "http://127.0.0.1:1234/manifest.json" });
      assert.equal(loopback.allowedUrl(loopback.feedUrl).protocol, "http:");
      const local = new TrustedUpdateClient({ feedUrl: path.join(root, "manifest.json"), allowFile: true });
      assert.equal(local.allowedUrl(local.feedUrl).protocol, "file:");
    });

    const { artifact, manifest } = manifestFor();
    const artifactFile = path.join(root, "artifact.zip");
    const feedDir = path.join(root, "feed");
    fs.mkdirSync(feedDir);
    fs.writeFileSync(artifactFile, artifact);
    async function writeFeed(m = manifest, signature = Buffer.from("fixture-signature").toString("base64")) {
      const body = Buffer.from(typeof m === "string" ? m : JSON.stringify(m));
      fs.writeFileSync(path.join(feedDir, "manifest.json"), body);
      fs.writeFileSync(path.join(feedDir, "manifest.json.sig"), signature);
    }
    await writeFeed({ ...manifest, artifactUrl: artifactFile });
    const localClient = new TrustedUpdateClient({ feedUrl: path.join(feedDir, "manifest.json"), allowFile: true });

    await test("reads and validates a signed offer and compares versions with SemVer precedence", async () => {
      const offer = await localClient.fetchOffer({ currentVersion: "2.0.29-next" });
      assert.equal(offer.version, "2.0.30-next");
      assert.equal(offer.artifactSha256, sha(artifact));
      assert.equal(offer.artifactSize, artifact.length);
      assert.equal((await localClient.fetchOffer({ currentVersion: "2.0.30-next" })) , null);
      assert.ok(compareUpdateVersions("2.0.30", "2.0.29") > 0);
      assert.ok(compareUpdateVersions("2.0.30-next.2", "2.0.30-next.1") > 0);
      assert.ok(compareUpdateVersions("2.0.30-next", "2.0.30") < 0);
      assert.equal(compareUpdateVersions("2.0.30-next", "2.0.30-next"), 0);
    });

    await test("rejects empty or malformed manifest signatures", async () => {
      await writeFeed(manifest, "");
      await assert.rejects(() => localClient.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === "trusted_signature_missing");
      await writeFeed(manifest, "not base64 !!!");
      await assert.rejects(() => localClient.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === "trusted_signature_missing");
    });

    await test("rejects invalid manifests, wrong channel, missing/unsafe artifact URL", async () => {
      const cases = [
        [{ ...manifest, schema: "other/v1" }, "trusted_manifest_invalid"],
        [{ ...manifest, product: "Other" }, "trusted_manifest_invalid"],
        [{ ...manifest, channel: "stable" }, "trusted_manifest_invalid"],
        [{ ...manifest, artifactSha256: "bad" }, "trusted_manifest_invalid"],
        [{ ...manifest, artifactSize: 0 }, "trusted_manifest_invalid"],
        [{ ...manifest, artifactUrl: "http://example.invalid/artifact.zip" }, "trusted_feed_url_rejected"],
        [{ ...manifest, artifactUrl: "" }, "trusted_manifest_invalid"],
        [{ ...manifest, artifactUrl: "https://example.invalid/a", entryPoint: "../outside.exe" }, "trusted_manifest_invalid"],
      ];
      for (const [bad, code] of cases) {
        await writeFeed(bad);
        await assert.rejects(() => localClient.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === code, JSON.stringify(bad));
      }
    });

    await writeFeed({ ...manifest, artifactUrl: artifactFile });
    await test("downloads a bounded artifact, verifies SHA256 and size, and reports progress", async () => {
      const offer = await localClient.fetchOffer({ currentVersion: "2.0.29-next" });
      const dest = path.join(root, "download");
      const progress = [];
      const result = await localClient.download(offer, { directory: dest, onProgress: (done, total) => progress.push([done, total]) });
      assert.equal(result.artifactPath, path.join(dest, "DSH-NEXT-2.0.30-next.zip"));
      assert.equal(fs.readFileSync(result.artifactPath).toString(), artifact.toString());
      assert.equal(result.sha256, sha(artifact));
      assert.equal(result.artifactSize, artifact.length);
      assert.deepEqual(progress.at(-1), [artifact.length, artifact.length]);
      assert.deepEqual(fs.readdirSync(dest), ["DSH-NEXT-2.0.30-next.zip"]);
    });

    await test("tampered artifact is rejected and no partial or final file is retained", async () => {
      const tampered = Buffer.from(artifact);
      tampered[0] ^= 0xff;
      const tamperedFile = path.join(root, "tampered.zip");
      fs.writeFileSync(tamperedFile, tampered);
      await writeFeed({ ...manifest, artifactUrl: tamperedFile });
      const offer = await localClient.fetchOffer({ currentVersion: "2.0.29-next" });
      const dest = path.join(root, "tampered-download");
      await assert.rejects(() => localClient.download(offer, { directory: dest }), (e) => e.code === "trusted_artifact_sha256_mismatch");
      assert.deepEqual(fs.readdirSync(dest), []);
    });

    await test("wrong artifact size is rejected before use", async () => {
      const shortFile = path.join(root, "short.zip");
      fs.writeFileSync(shortFile, artifact.subarray(0, 10));
      await writeFeed({ ...manifest, artifactUrl: shortFile });
      const offer = await localClient.fetchOffer({ currentVersion: "2.0.29-next" });
      const dest = path.join(root, "short-download");
      await assert.rejects(() => localClient.download(offer, { directory: dest }), (e) => e.code === "trusted_artifact_size_mismatch");
      assert.deepEqual(fs.readdirSync(dest), []);
    });

    await test("HTTPS/loopback fetch disables redirects and enforces content-length bound", async () => {
      let redirectSeen = false;
      const server = http.createServer((req, res) => {
        if (req.url === "/redirect.json") {
          res.writeHead(302, { location: "/manifest.json" });
          res.end();
        } else if (req.url === "/oversize.json") {
          res.writeHead(200, { "content-type": "application/json", "content-length": "999999999" });
          res.end("{}");
        } else {
          res.writeHead(200, { "content-type": "application/json" });
          res.end("{}");
        }
      });
      await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
      try {
        const port = server.address().port;
        const client = new TrustedUpdateClient({ feedUrl: `http://127.0.0.1:${port}/redirect.json`, request: (url, init) => fetch(url, init) });
        await assert.rejects(() => client.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === "trusted_feed_unavailable" || e.code === "trusted_feed_http");
        redirectSeen = true;
        const big = new TrustedUpdateClient({ feedUrl: `http://127.0.0.1:${port}/oversize.json`, request: (url, init) => fetch(url, init) });
        await assert.rejects(() => big.fetchOffer({ currentVersion: "2.0.29-next" }), (e) => e.code === "trusted_feed_too_large");
      } finally {
        await new Promise((resolve) => server.close(resolve));
      }
      assert.equal(redirectSeen, true);
    });
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }

  const report = { suite: "trusted-update-client", passed: results.filter((r) => r.ok).length, failed: results.filter((r) => !r.ok).length, results };
  const out = path.resolve(__dirname, "..", "test-results", "trusted-update-client.json");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ passed: report.passed, failed: report.failed }));
  process.exitCode = report.failed ? 1 : 0;
})();
