"use strict";

/**
 * DSH self-update UAC preference and trusted-agent client.
 *
 * This module is deliberately independent of Electron.  It never elevates a
 * process, changes Windows UAC settings, or launches an arbitrary command.
 * The only privileged operation is installing the restricted DSH agent from
 * a release-signed binding, and that happens only after an explicit user
 * action in the update settings.
 */
const fs = require("node:fs");
const path = require("node:path");
const net = require("node:net");
const crypto = require("node:crypto");
const { fileURLToPath, pathToFileURL } = require("node:url");

const PREFERENCE_SCHEMA = "dsh-update-uac-preference/v1";
const STATE_SCHEMA = "dsh-update-uac-state/v1";
const DEFAULT_PIPE = "\\\\.\\pipe\\DshUpdateGuard.v1";
const SCOPE_TEXT = "仅控制 DSH 自更新；不关闭系统 UAC；外部程序写入仍受系统检查。";
const UPDATE_PROGRESS = {
  "trusted-checking": { stage: "trusted-checking", label: "正在验证受信任更新源…" },
  "trusted-available": { stage: "trusted-available", label: "发现受信任的新版本，等待下载。" },
  "trusted-downloading": { stage: "trusted-downloading", label: "正在下载受信任的新版本…" },
  "trusted-ready": { stage: "trusted-ready", label: "更新包已下载并核对清单声明的 SHA256；受限代理将在安装前验证签名、哈希和 ABI。" },
  updating: { stage: "updating", label: "正在提交受信任更新并准备重启…" },
  restarting: { stage: "restarting", label: "正在重启到新版本…" },
  "health-checking": { stage: "health-checking", label: "正在检查新版本是否正常启动…" },
  healthy: { stage: "healthy", label: "新版本已通过健康检查，更新完成。" },
  recovering: { stage: "recovering", label: "新版本未通过健康检查，正在回滚并恢复会话…" },
  recovered: { stage: "recovered", label: "新版本未通过健康检查，已自动回滚到上一稳定版本，会话已保留。" }
};

function codedError(code, message) {
  const error = new Error(message || code);
  error.code = code;
  return error;
}

function publicError(error) {
  if (!error) return undefined;
  const code = typeof error.code === "string" ? error.code : "update_uac_error";
  return { code, message: String(error.message || error).slice(0, 500) };
}

function safeWriteJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temporary = `${file}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  fs.writeFileSync(temporary, `${JSON.stringify(value)}\n`, { encoding: "utf8", mode: 0o600 });
  fs.renameSync(temporary, file);
}

function validSha(value) {
  return typeof value === "string" && /^[0-9a-f]{64}$/.test(value);
}

function sha256File(file) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash("sha256");
    const stream = fs.createReadStream(file);
    stream.on("error", reject);
    stream.on("data", (chunk) => hash.update(chunk));
    stream.on("end", () => resolve(hash.digest("hex")));
  });
}

function connectPipe(pipeName, timeoutMs) {
  return new Promise((resolve, reject) => {
    let connected = false;
    let failure;
    let buffer = Buffer.alloc(0);
    const lines = [];
    const waiting = [];
    const socket = net.createConnection(pipeName);
    socket.setNoDelay?.(true);

    const settleLine = () => {
      while (waiting.length > 0) {
        const nl = buffer.indexOf(0x0a);
        if (nl < 0) break;
        const raw = buffer.subarray(0, nl).toString("utf8").replace(/\r$/, "");
        buffer = buffer.subarray(nl + 1);
        waiting.shift().resolve(raw);
      }
    };
    socket.on("data", (chunk) => {
      buffer = Buffer.concat([buffer, chunk]);
      if (buffer.length > 1024 * 1024) {
        failure = codedError("guard_response_too_large", "The update agent returned an oversized response");
        socket.destroy();
        return;
      }
      settleLine();
    });
    socket.on("error", (error) => {
      failure = error;
      if (!connected) {
        reject(error.code === "ENOENT" || error.code === "ECONNREFUSED"
          ? codedError("guard_unavailable", "The restricted DSH update agent is not registered or not running")
          : error);
      } else {
        for (const waiter of waiting.splice(0)) waiter.reject(error);
      }
    });
    socket.on("close", () => {
      if (connected) {
        for (const waiter of waiting.splice(0)) waiter.reject(failure || codedError("guard_closed", "The update agent closed the connection"));
      }
    });
    const timer = setTimeout(() => {
      if (!connected) reject(codedError("guard_timeout", "The restricted DSH update agent did not respond"));
      else for (const waiter of waiting.splice(0)) waiter.reject(codedError("guard_timeout", "The restricted DSH update agent did not respond"));
      socket.destroy();
    }, timeoutMs);
    socket.once("connect", () => {
      connected = true;
      clearTimeout(timer);
      resolve({
        socket,
        send(value) {
          socket.write(`${JSON.stringify(value)}\n`);
        },
        readLine(responseTimeoutMs = timeoutMs) {
          if (failure) return Promise.reject(failure);
          const nl = buffer.indexOf(0x0a);
          if (nl >= 0) {
            const raw = buffer.subarray(0, nl).toString("utf8").replace(/\r$/, "");
            buffer = buffer.subarray(nl + 1);
            return Promise.resolve(raw);
          }
          return new Promise((resolveLine, rejectLine) => {
            const waiter = { resolve: resolveLine, reject: rejectLine };
            waiting.push(waiter);
            setTimeout(() => {
              const index = waiting.indexOf(waiter);
              if (index >= 0) {
                waiting.splice(index, 1);
                rejectLine(codedError("guard_timeout", "The restricted DSH update agent did not finish responding"));
                socket.destroy();
              }
            }, responseTimeoutMs).unref?.();
          });
        },
        close() {
          socket.destroy();
        }
      });
    });
  });
}

async function parseResponse(line) {
  let response;
  try {
    response = JSON.parse(line);
  } catch {
    throw codedError("guard_response_invalid", "The update agent returned an invalid response");
  }
  if (!response || typeof response !== "object") throw codedError("guard_response_invalid", "The update agent returned an invalid response");
  if (response.ok !== true) {
    const code = typeof response.error === "string" ? response.error : "guard_rejected";
    throw codedError(code, `The restricted update agent rejected the request (${code})`);
  }
  return response;
}

async function pipeRequest(pipeName, value, timeoutMs = 6000) {
  const connection = await connectPipe(pipeName, timeoutMs);
  try {
    connection.send(value);
    return await parseResponse(await connection.readLine());
  } finally {
    connection.close();
  }
}

function cleanManifest(manifest) {
  if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) throw codedError("manifest_invalid", "Signed update manifest is missing");
  if (manifest.schema !== "dsh-trusted-update/v1" || manifest.product !== "DSH NEXT") throw codedError("manifest_invalid", "Manifest is not a trusted DSH NEXT update");
  if (typeof manifest.version !== "string" || !/^[0-9]+\.[0-9]+\.[0-9]+(?:-[0-9A-Za-z.-]+)?$/.test(manifest.version)) throw codedError("manifest_invalid", "Manifest version is invalid");
  if (!validSha(manifest.artifactSha256)) throw codedError("manifest_invalid", "Manifest SHA256 is invalid");
  if (!Number.isSafeInteger(manifest.artifactSize) || manifest.artifactSize <= 0 || manifest.artifactSize > 1073741824) throw codedError("manifest_invalid", "Manifest artifact size is invalid");
  if (typeof manifest.entryPoint !== "string" || !manifest.entryPoint || path.isAbsolute(manifest.entryPoint) || manifest.entryPoint.split(/[\\/]/).some((part) => part === ".." || part === "")) throw codedError("manifest_invalid", "Manifest entry point is invalid");
  if (!manifest.abi || typeof manifest.abi !== "object" || typeof manifest.abi.node !== "string" || typeof manifest.abi.electron !== "string") throw codedError("manifest_invalid", "Manifest runtime ABI is missing");
  return manifest;
}

class UpdateUacManager {
  constructor(options) {
    this.options = options || {};
    this.platform = this.options.platform || process.platform;
    this.pipeName = this.options.pipeName || DEFAULT_PIPE;
    this.userData = this.options.userData;
    this.preferenceFile = path.join(this.userData, "update-uac.json");
    this.guardExePath = this.options.guardExePath;
    this.installRoot = this.options.installRoot;
    this.installRequestFile = this.options.installRequestFile;
    this.timeoutMs = this.options.timeoutMs || 6000;
    // Staging and verifying a real DSH archive takes longer than an ordinary
    // named-pipe request. Keep that one response alive without weakening the
    // short timeouts used by status/health calls.
    this.submitTimeoutMs = this.options.submitTimeoutMs || 10 * 60 * 1000;
    this.log = typeof this.options.log === "function" ? this.options.log : () => {};
    this.tail = Promise.resolve();
    this.healthHandoff = undefined;
    this.operation = "idle";
    this.lastError = undefined;
    this.agentStatus = undefined;
    this.progress = undefined;
    let preference = { promptForUac: true };
    try {
      if (fs.existsSync(this.preferenceFile)) {
        const parsed = JSON.parse(fs.readFileSync(this.preferenceFile, "utf8"));
        if (parsed && parsed.schema === PREFERENCE_SCHEMA && typeof parsed.promptForUac === "boolean") preference = parsed;
        else this.log("update-uac: ignored malformed preference file");
      }
    } catch (error) {
      this.log(`update-uac: could not read preference: ${error.message}`);
    }
    this.promptForUac = preference.promptForUac;
    this.state = this.buildState();
  }

  buildState() {
    const status = this.agentStatus;
    const enabled = status?.ok === true && status.enabled === true;
    const registered = status?.ok === true && status.registered === true;
    const silentReady = this.promptForUac === false && enabled;
    // A saved "off" preference is fail-closed: if the restricted agent is
    // missing or disabled, DSH must not silently downgrade to an ordinary
    // UAC update.  Report that blocked state explicitly instead.
    const effectiveMode = this.promptForUac !== false
      ? "ordinary_uac"
      : silentReady ? "silent_trusted" : "blocked_silent_unavailable";
    return {
      schema: STATE_SCHEMA,
      promptForUac: this.promptForUac,
      effectiveMode,
      desiredMode: this.promptForUac ? "ordinary_uac" : "silent_trusted",
      registered,
      agentReachable: status?.ok === true,
      agentEnabled: enabled,
      silentReady,
      platformSupported: this.platform === "win32",
      operation: this.operation,
      progress: this.progress,
      lastError: this.lastError,
      scopeText: SCOPE_TEXT,
      current: status?.current,
      pending: status?.pending,
      agentVersion: status?.agentVersion
    };
  }

  publish() {
    this.state = this.buildState();
    return this.snapshot();
  }

  snapshot() {
    return JSON.parse(JSON.stringify(this.state));
  }

  setProgress(stage, details) {
    const known = UPDATE_PROGRESS[stage];
    this.progress = known ? { ...known, ...(details || {}) } : undefined;
    return this.publish();
  }

  /** Record a trusted-flow error without exposing implementation details. */
  reportError(error) {
    this.lastError = publicError(error);
    if (this.operation === "idle") this.progress = undefined;
    return this.publish();
  }

  clearError() {
    if (this.lastError === undefined) return this.state;
    this.lastError = undefined;
    return this.publish();
  }

  serialize(operation) {
    const next = this.tail.then(operation);
    this.tail = next.catch(() => {});
    return next;
  }

  persist(promptForUac) {
    safeWriteJson(this.preferenceFile, { schema: PREFERENCE_SCHEMA, promptForUac, updatedUtc: new Date().toISOString() });
    this.promptForUac = promptForUac;
  }

  async queryStatus() {
    try {
      const response = await pipeRequest(this.pipeName, { op: "status" }, this.timeoutMs);
      if (response.registered !== true) throw codedError("guard_unregistered", "The update agent is not registered");
      this.agentStatus = response;
      return response;
    } catch (error) {
      this.agentStatus = undefined;
      if (error.code === "guard_unavailable" || error.code === "guard_unregistered") return undefined;
      throw error;
    }
  }

  /** Refresh UI state without changing the saved preference. */
  async refresh() {
    return this.serialize(async () => {
      try {
        await this.queryStatus();
        if (this.lastError?.code === "guard_unavailable") this.lastError = undefined;
      } catch (error) {
        this.lastError = publicError(error);
      }
      return this.publish();
    });
  }

  async waitForGuard(milliseconds) {
    const deadline = Date.now() + milliseconds;
    do {
      const status = await this.queryStatus();
      if (status) return status;
      await new Promise((resolve) => setTimeout(resolve, 250));
    } while (Date.now() < deadline);
    return undefined;
  }

  /**
   * The renderer can only pass a boolean here.  In particular it cannot pass
   * an executable, a command line, a path, or an update manifest.
   */
  async setPromptForUac(promptForUac) {
    if (typeof promptForUac !== "boolean") throw codedError("invalid_request", "promptForUac must be a boolean");
    return this.serialize(() => this.setPromptForUacLocked(promptForUac));
  }

  async setPromptForUacLocked(promptForUac) {
    this.lastError = undefined;
    if (promptForUac) {
      // Save the safe choice first.  Even if the optional agent cannot be
      // reached, updates immediately fall back to the normal UAC path.
      this.operation = "saving";
      this.persist(true);
      try {
        const status = await this.queryStatus();
        if (status?.enabled === true) {
          await pipeRequest(this.pipeName, { op: "set-mode", enabled: false }, this.timeoutMs);
          await this.queryStatus();
        }
      } catch (error) {
        if (error.code !== "guard_unavailable") this.lastError = publicError(error);
      } finally {
        this.operation = "idle";
      }
      this.log("update-uac: mode=ordinary_uac (saved)");
      return this.publish();
    }

    if (this.platform !== "win32") throw codedError("unsupported_platform", "The restricted silent update channel is available only on Windows");
    if (!this.guardExePath || !fs.existsSync(this.guardExePath)) throw codedError("guard_not_bundled", "The restricted DSH update agent is not present in this build");
    if (!this.installRequestFile || !fs.existsSync(this.installRequestFile)) throw codedError("install_binding_missing", "The signed DSH agent binding is not present in this build");
    if (typeof this.options.elevate !== "function") throw codedError("elevation_unavailable", "Interactive registration is unavailable");
    this.operation = "registering";
    this.progress = { stage: "registering", label: "正在请求一次 Windows UAC 确认，以注册受限制的 DSH 更新代理…" };
    this.publish();
    try {
      let status = await this.queryStatus();
      if (!status) {
        // A pre-signed, build-time binding.  The app has no private signing key
        // and this value cannot come from renderer input or the update feed.
        const request = fs.readFileSync(this.installRequestFile, "utf8").trim();
        if (!/^[A-Za-z0-9+/]+={0,2}$/.test(request)) throw codedError("install_binding_invalid", "The signed DSH agent binding is malformed");
        await this.options.elevate(this.guardExePath, request);
        status = await this.waitForGuard(12000);
        if (!status) throw codedError("agent_not_running", "The update agent was not registered or did not start");
      }
      if (status.registered !== true) throw codedError("guard_unregistered", "The update agent is not registered");
      const result = await pipeRequest(this.pipeName, { op: "set-mode", enabled: true }, this.timeoutMs);
      if (result.enabled !== true) throw codedError("agent_enable_failed", "The update agent did not enable trusted self-updates");
      this.agentStatus = result;
      this.persist(false);
      this.operation = "idle";
      this.progress = undefined;
      this.log(`update-uac: mode=silent_trusted (saved) agent=${result.agentVersion || "unknown"}`);
      return this.publish();
    } catch (error) {
      this.operation = "idle";
      this.progress = undefined;
      this.lastError = publicError(error);
      // Saving the preference last makes a cancelled/failed registration fail
      // back to ordinary UAC; the silent mode is never shown as active.
      try { await this.queryStatus(); } catch {}
      this.publish();
      const wrapped = codedError(error.code || "registration_failed", error.message || "Could not register the DSH update agent");
      throw wrapped;
    }
  }

  /**
   * Submit only a release-signed manifest and the exact artifact it names.
   * This low-level entry point never accepts a destination path or a command.
   * It is called by the trusted update source, not exposed through IPC.
   */
  async submitTrustedUpdate({ artifactPath, manifestBase64, signatureBase64 }) {
    if (this.platform !== "win32") throw codedError("unsupported_platform", "The restricted silent update channel is available only on Windows");
    if (this.promptForUac !== false) throw codedError("silent_mode_disabled", "UAC prompts are enabled; use the ordinary update flow");
    if (typeof manifestBase64 !== "string" || typeof signatureBase64 !== "string") throw codedError("invalid_request", "Signed manifest and signature are required");
    let manifestBytes;
    try { manifestBytes = Buffer.from(manifestBase64, "base64"); } catch { throw codedError("manifest_invalid", "Signed manifest is not valid base64"); }
    if (manifestBytes.length === 0 || manifestBytes.length > 256 * 1024) throw codedError("manifest_invalid", "Signed manifest is empty or too large");
    let manifest;
    try { manifest = cleanManifest(JSON.parse(manifestBytes.toString("utf8"))); } catch (error) { if (error.code) throw error; throw codedError("manifest_invalid", "Signed manifest is not valid JSON"); }
    let stat;
    try { stat = await fs.promises.stat(artifactPath); } catch { throw codedError("artifact_missing", "The trusted update artifact is missing"); }
    if (!stat.isFile() || stat.size !== manifest.artifactSize) throw codedError("artifact_size_mismatch", "The update artifact size does not match the signed manifest");
    const actualSha = await sha256File(artifactPath);
    if (actualSha !== manifest.artifactSha256) throw codedError("sha256_mismatch", "The update artifact SHA256 does not match the signed manifest");
    const status = await this.queryStatus();
    if (!status?.enabled) throw codedError("silent_agent_unavailable", "The restricted DSH update agent is not enabled");

    const connection = await connectPipe(this.pipeName, this.timeoutMs);
    try {
      connection.send({ op: "submit", manifest: manifestBytes.toString("base64"), signature: signatureBase64 });
      const ready = await parseResponse(await connection.readLine());
      if (ready.accept !== "artifact" || ready.artifactSize !== manifest.artifactSize) throw codedError("guard_protocol_error", "The update agent did not accept the signed artifact transfer");
      const input = fs.createReadStream(artifactPath);
      for await (const chunk of input) {
        if (!connection.socket.write(chunk)) await new Promise((resolve, reject) => {
          connection.socket.once("drain", resolve);
          connection.socket.once("error", reject);
        });
      }
      const result = await parseResponse(await connection.readLine(this.submitTimeoutMs));
      if (result.status !== "awaiting_health" || typeof result.txId !== "string" || typeof result.healthToken !== "string" || typeof result.slot !== "string") throw codedError("guard_protocol_error", "The update agent returned an unexpected transaction");
      this.healthHandoff = { txId: result.txId, token: result.healthToken };
      this.agentStatus = undefined;
      this.progress = UPDATE_PROGRESS["health-checking"];
      this.progress = { ...this.progress, version: result.version, slot: result.slot, entryPoint: result.entryPoint, deadlineUtc: result.deadlineUtc };
      this.publish();
      this.log(`update-uac: submitted signed update ${manifest.version} sha256=${actualSha} tx=${result.txId} slot=${result.slot}`);
      return { txId: result.txId, version: result.version, slot: result.slot, entryPoint: result.entryPoint, deadlineUtc: result.deadlineUtc };
    } finally {
      connection.close();
    }
  }

  /**
   * Read a one-shot handoff written by the launcher into the new process
   * environment.  The health token is deliberately never exposed to the UI.
   */
  consumeHealthHandoff(environment = process.env) {
    const txId = environment.DSH_UPDATE_HEALTH_TX;
    const token = environment.DSH_UPDATE_HEALTH_TOKEN;
    // This is a one-shot capability.  Remove it before any child process can
    // inherit it, even when the values are malformed and will be ignored.
    delete environment.DSH_UPDATE_HEALTH_TX;
    delete environment.DSH_UPDATE_HEALTH_TOKEN;
    if (typeof txId === "string" && /^[a-f0-9]{32}$/.test(txId) && typeof token === "string" && /^[a-f0-9]{64}$/.test(token)) {
      this.healthHandoff = { txId, token };
      this.progress = UPDATE_PROGRESS["health-checking"];
    }
    return Boolean(this.healthHandoff);
  }

  healthEnvironment() {
    if (!this.healthHandoff) throw codedError("no_health_handoff", "There is no pending update health check");
    return { DSH_UPDATE_HEALTH_TX: this.healthHandoff.txId, DSH_UPDATE_HEALTH_TOKEN: this.healthHandoff.token };
  }

  async signalHealth(ok) {
    if (!this.healthHandoff) throw codedError("no_health_handoff", "There is no pending update health check");
    const { txId, token } = this.healthHandoff;
    if (!ok) this.progress = UPDATE_PROGRESS.recovering;
    this.publish();
    let response;
    try {
      response = await pipeRequest(this.pipeName, { op: ok ? "health-ok" : "health-fail", txId, token }, this.timeoutMs);
    } catch (error) {
      // The agent already restores the previous pointer before rejecting a
      // report that arrived after the health deadline.
      if (!ok && error.code === "health_timeout") {
        this.healthHandoff = undefined;
        this.progress = UPDATE_PROGRESS.recovered;
        await this.queryStatus().catch(() => undefined);
        this.publish();
        return { ok: true, status: "rolled_back", reason: "health_timeout" };
      }
      this.publish();
      throw error;
    }
    this.healthHandoff = undefined;
    this.progress = ok
      ? UPDATE_PROGRESS.healthy
      : response.status === "rolled_back" ? UPDATE_PROGRESS.recovered : UPDATE_PROGRESS.recovering;
    await this.queryStatus().catch(() => undefined);
    this.publish();
    return response;
  }
}

/**
 * Resolve the signed, user-facing offer from the publisher's trusted feed.
 *
 * This client never treats the feed as authority to run anything: the guard
 * independently verifies the detached CMS signature against its compiled-in
 * certificate pin, enforces ABI/version/install-root policy, and verifies the
 * downloaded artifact's size and SHA256 again before staging.  This layer
 * performs bounded reads, rejects non-HTTPS transports (except loopback and
 * explicitly enabled local test feeds), and writes only to a caller-owned
 * temporary directory under a version-derived filename.
 */
function compareUpdateVersions(a, b) {
  const parse = (value) => {
    const [core, prerelease] = String(value).split("-", 2);
    return { core: core.split(".").map(Number), prerelease: prerelease ? prerelease.split(".") : [] };
  };
  const left = parse(a), right = parse(b);
  for (let index = 0; index < 3; index += 1) {
    if (left.core[index] !== right.core[index]) return left.core[index] < right.core[index] ? -1 : 1;
  }
  if (left.prerelease.length === 0 || right.prerelease.length === 0) {
    if (left.prerelease.length === right.prerelease.length) return 0;
    return left.prerelease.length === 0 ? 1 : -1;
  }
  for (let index = 0; index < Math.max(left.prerelease.length, right.prerelease.length); index += 1) {
    const aPart = left.prerelease[index], bPart = right.prerelease[index];
    if (aPart === undefined || bPart === undefined) return aPart === undefined ? -1 : 1;
    const aNumeric = /^[0-9]+$/.test(aPart), bNumeric = /^[0-9]+$/.test(bPart);
    if (aNumeric && bNumeric) {
      const difference = Number(aPart) - Number(bPart);
      if (difference !== 0) return difference < 0 ? -1 : 1;
    } else if (aNumeric !== bNumeric) return aNumeric ? -1 : 1;
    else if (aPart !== bPart) return aPart < bPart ? -1 : 1;
  }
  return 0;
}

class TrustedUpdateClient {
  constructor(options) {
    this.options = options || {};
    const feed = typeof this.options.feedUrl === "string" ? this.options.feedUrl.trim() : "";
    // On Windows a drive-qualified path (C:\...) also looks like a URI scheme.
    // Resolve filesystem paths before checking for a real URL scheme so local
    // test feeds work only when allowFile is explicitly enabled below.
    const filesystemPath = /^[A-Za-z]:[\\/]/.test(feed) || !/^[A-Za-z][A-Za-z0-9+.-]*:/.test(feed);
    this.feedUrl = feed && filesystemPath ? pathToFileURL(path.resolve(feed)).href : feed;
    this.channel = this.options.channel || "next";
    this.allowFile = this.options.allowFile === true;
    this.request = typeof this.options.request === "function" ? this.options.request : undefined;
    this.feedTimeoutMs = this.options.feedTimeoutMs || 20000;
    this.downloadTimeoutMs = this.options.downloadTimeoutMs || 600000;
  }

  allowedUrl(raw, base) {
    let url;
    try {
      const target = this.allowFile && typeof raw === "string" && path.isAbsolute(raw) ? pathToFileURL(raw).href : raw;
      url = new URL(target, base);
    } catch { throw codedError("trusted_feed_url_rejected", "Trusted update URL is invalid"); }
    if (url.username || url.password) throw codedError("trusted_feed_url_rejected", "Trusted update URL must not contain credentials");
    if (url.protocol === "https:") return url;
    if (url.protocol === "http:" && ["127.0.0.1", "[::1]", "localhost"].includes(url.hostname)) return url;
    if (url.protocol === "file:" && this.allowFile) {
      if (url.hostname && url.hostname !== "localhost") throw codedError("trusted_feed_url_rejected", "Trusted local feed must name a local file");
      return url;
    }
    throw codedError("trusted_feed_url_rejected", "Trusted update transport must be HTTPS (or an explicitly enabled local test feed)");
  }

  signatureUrl() {
    const url = new URL(this.feedUrl);
    url.pathname = `${url.pathname}.sig`;
    return url.href;
  }

  scopedSignal(signal, timeoutMs) {
    try {
      const timeout = AbortSignal.timeout(timeoutMs);
      return signal ? AbortSignal.any([signal, timeout]) : timeout;
    } catch {
      return signal;
    }
  }

  async readLimited(url, maxBytes, timeoutMs, signal) {
    const parsed = this.allowedUrl(url);
    const scoped = this.scopedSignal(signal, timeoutMs);
    if (parsed.protocol === "file:") {
      const filename = fileURLToPath(parsed);
      const stat = await fs.promises.stat(filename);
      if (!stat.isFile() || stat.size > maxBytes) throw codedError("trusted_feed_too_large", "Trusted update metadata exceeds its size limit");
      return fs.promises.readFile(filename, { signal: scoped });
    }
    if (!this.request) throw codedError("trusted_feed_unavailable", "No trusted updates request transport is configured");
    const response = await this.request(parsed.href, { method: "GET", redirect: "error", signal: scoped });
    if (!response || response.ok !== true) throw codedError("trusted_feed_http", `Trusted update feed request failed (${response?.status ?? "unknown"})`);
    const declared = Number(response.headers?.get?.("content-length"));
    if (Number.isFinite(declared) && declared > maxBytes) throw codedError("trusted_feed_too_large", "Trusted update metadata exceeds its size limit");
    const chunks = [];
    let total = 0;
    if (typeof response.body?.getReader === "function") {
      const reader = response.body.getReader();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          total += value.byteLength;
          if (total > maxBytes) { await reader.cancel().catch(() => {}); throw codedError("trusted_feed_too_large", "Trusted update metadata exceeds its size limit"); }
          chunks.push(Buffer.from(value));
        }
      } finally { reader.releaseLock(); }
    } else {
      const bytes = Buffer.from(await response.arrayBuffer());
      total = bytes.length;
      if (total > maxBytes) throw codedError("trusted_feed_too_large", "Trusted update metadata exceeds its size limit");
      chunks.push(bytes);
    }
    return Buffer.concat(chunks, total);
  }

  /**
   * Return the signed offer when the feed announces a version newer than the
   * caller, otherwise null.  The signature is verified by the guard before any
   * artifact is accepted.  Nothing returned here is accepted as a path,
   * destination, command, or authority.
   */
  async fetchOffer({ currentVersion, signal } = {}) {
    if (!this.feedUrl) throw codedError("trusted_feed_unavailable", "No publisher-signed DSH update feed is configured");
    let manifestBytes;
    let signatureBytes;
    try {
      manifestBytes = await this.readLimited(this.feedUrl, 256 * 1024, this.feedTimeoutMs, signal);
      signatureBytes = await this.readLimited(this.signatureUrl(), 64 * 1024, this.feedTimeoutMs, signal);
    } catch (error) {
      if (error?.code) throw error;
      throw codedError("trusted_feed_unavailable", `Could not read the trusted update feed: ${error?.message || error}`);
    }
    if (manifestBytes.length === 0) throw codedError("trusted_manifest_invalid", "Signed trusted update manifest is empty");
    const signatureBase64 = signatureBytes.toString("utf8").trim();
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(signatureBase64)) throw codedError("trusted_signature_missing", "Trusted update manifest signature is missing or malformed");
    let manifest;
    try { manifest = cleanManifest(JSON.parse(manifestBytes.toString("utf8"))); }
    catch (error) { throw codedError("trusted_manifest_invalid", error?.message || "Signed trusted update manifest is not valid JSON"); }
    if (manifest.channel !== undefined && manifest.channel !== this.channel) throw codedError("trusted_manifest_invalid", "Signed trusted update manifest is for a different channel");
    if (manifest.installRoot !== undefined && manifest.installRoot !== null && typeof manifest.installRoot !== "string") throw codedError("trusted_manifest_invalid", "Signed install root is invalid");
    if (typeof manifest.artifactUrl !== "string" || manifest.artifactUrl.length === 0 || manifest.artifactUrl.length > 4096) throw codedError("trusted_manifest_invalid", "Signed trusted update manifest has no artifact URL");
    const artifact = this.allowedUrl(manifest.artifactUrl, this.feedUrl);
    if (currentVersion && compareUpdateVersions(manifest.version, currentVersion) <= 0) return null;
    return {
      version: manifest.version, manifest, manifestBase64: manifestBytes.toString("base64"), signatureBase64,
      artifactUrl: artifact.href, artifactSha256: manifest.artifactSha256, artifactSize: manifest.artifactSize
    };
  }

  /**
   * Download the artifact named by the signed offer to a caller-owned directory,
   * enforcing the signed size and SHA256.  The output filename is derived from
   * the validated version only; no path from the feed is used on disk.
   */
  async download(offer, { directory, signal, onProgress } = {}) {
    if (!offer || typeof offer.manifestBase64 !== "string" || typeof offer.signatureBase64 !== "string") throw codedError("trusted_offer_missing", "Trusted update offer is missing");
    if (typeof directory !== "string" || !directory) throw codedError("trusted_download_directory_missing", "Trusted update download directory is missing");
    const expectedSha = String(offer.manifest?.artifactSha256 || "").toLowerCase();
    const expectedSize = offer.manifest?.artifactSize;
    if (!validSha(expectedSha) || !Number.isSafeInteger(expectedSize) || expectedSize <= 0 || expectedSize > 1073741824) throw codedError("trusted_manifest_invalid", "Trusted update artifact metadata is invalid");
    const artifactUrl = this.allowedUrl(offer.manifest.artifactUrl, this.feedUrl);
    const scoped = this.scopedSignal(signal, this.downloadTimeoutMs);
    const filename = `DSH-NEXT-${offer.version.replace(/[^0-9A-Za-z.-]/g, "_")}.zip`;
    await fs.promises.mkdir(directory, { recursive: true, mode: 0o700 });
    const target = path.join(directory, filename);
    const temporary = `${target}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.partial`;
    let output;
    let total = 0;
    let reportedAt = 0;
    const hash = crypto.createHash("sha256");
    try {
      output = await fs.promises.open(temporary, "wx", 0o600);
      let chunks;
      if (artifactUrl.protocol === "file:") {
        const inputPath = fileURLToPath(artifactUrl);
        const stat = await fs.promises.stat(inputPath);
        if (!stat.isFile()) throw codedError("trusted_artifact_missing", "Trusted update artifact is not a file");
        if (stat.size !== expectedSize) throw codedError("trusted_artifact_size_mismatch", "Trusted update artifact size does not match the signed manifest");
        chunks = fs.createReadStream(inputPath, { highWaterMark: 1024 * 1024, signal: scoped });
      } else {
        if (!this.request) throw codedError("trusted_feed_unavailable", "No trusted updates request transport is configured");
        const response = await this.request(artifactUrl.href, { method: "GET", redirect: "error", signal: scoped });
        if (!response || response.ok !== true) throw codedError("trusted_artifact_http", `Trusted update artifact request failed (${response?.status ?? "unknown"})`);
        const declared = Number(response.headers?.get?.("content-length"));
        if (Number.isFinite(declared) && declared !== expectedSize) throw codedError("trusted_artifact_size_mismatch", "Trusted update artifact size does not match the signed manifest");
        const reader = response.body?.getReader?.();
        if (!reader) throw codedError("trusted_artifact_empty", "Trusted update artifact response has no body");
        chunks = (async function* readBody() { try { while (true) { const { done, value } = await reader.read(); if (done) return; yield Buffer.from(value); } } finally { reader.releaseLock(); } })();
      }
      for await (const chunk of chunks) {
        const bytes = Buffer.from(chunk);
        total += bytes.length;
        if (total > expectedSize) throw codedError("trusted_artifact_size_mismatch", "Trusted update artifact is larger than its signed size");
        hash.update(bytes);
        await output.write(bytes);
        if (typeof onProgress === "function" && Date.now() - reportedAt >= 100) { reportedAt = Date.now(); onProgress(total, expectedSize); }
      }
      if (total !== expectedSize) throw codedError("trusted_artifact_size_mismatch", "Trusted update artifact size does not match the signed manifest");
      const actualSha = hash.digest("hex");
      if (actualSha !== expectedSha) throw codedError("trusted_artifact_sha256_mismatch", "Trusted update artifact SHA256 does not match the signed manifest");
      await output.sync();
      await output.close(); output = undefined;
      await fs.promises.rm(target, { force: true });
      await fs.promises.rename(temporary, target);
      if (typeof onProgress === "function") onProgress(total, expectedSize);
      return { artifactPath: target, manifestBase64: offer.manifestBase64, signatureBase64: offer.signatureBase64, version: offer.version, sha256: actualSha, artifactSize: total };
    } catch (error) {
      if (output) await output.close().catch(() => {});
      await fs.promises.rm(temporary, { force: true }).catch(() => {});
      if (error?.code) throw error;
      throw codedError("trusted_artifact_download_failed", `Could not download the trusted update artifact: ${error?.message || error}`);
    }
  }
}

module.exports = { UpdateUacManager, TrustedUpdateClient, compareUpdateVersions, SCOPE_TEXT, PREFERENCE_SCHEMA, STATE_SCHEMA, cleanManifest };
