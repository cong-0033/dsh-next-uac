# Threat model and security architecture

Status: experimental proposal for upstream review. This document describes the
design intent and the boundaries of the recorded evidence; it is not a claim
of formal verification or production readiness.

## 1. Security objectives

1. A DSH user can explicitly choose whether DSH's **own signed self-update**
   asks Windows UAC for elevation or uses a narrowly scoped pre-authorized
   update agent.
2. Turning the option off must not weaken Windows UAC, grant other software
   elevation, or create a general-purpose privileged execution service.
3. Update authenticity and recoverability never depend solely on the renderer,
   downloaded JSON, user-writable preferences, or the post-update process.
4. Change is reversible: a bad payload, ABI mismatch, failed start or missed
   health report leaves the previous stable slot current.

## 2. Components and trust boundaries

### Renderer/preload

Untrusted presentation layer for this purpose. It renders the preference and
progress from main-process state and may request a boolean toggle through a
preload allow-listed IPC bridge. It cannot submit arbitrary commands, target
directories, hash overrides, or signing keys to the guard.

### Electron main process (`main.js`, `update-uac.cjs`)

Trusted to coordinate user intent, perform the signed-feed pre-check, present
progress and call the guard. It is not the final authorization authority.
Trusted-update submission uses the already verified signed manifest; the guard
re-verifies independently. Health handoff uses a per-update random token and
transaction ID delivered through the launcher environment, consumed from
`process.env` early in startup, and reported after application startup.

### Restricted guard service (`DshUpdateGuard.exe`, C#)

Separate local privilege boundary. It owns protected update state and is the
only component allowed to write active slot pointers. It parses a small
fixed-schema named-pipe protocol and rejects unknown operations, bad lengths,
timeouts and malformed input. It verifies the connecting process identity
against policy: SID, executable path and hash, trusted current/base client
binding, and active-slot constraints. A copied executable, unrelated account,
or process outside the permitted DSH installation is rejected and audited.

Only the guard process (its service SID) has write permission to `current`,
`slots` and `staging`. The installation root and original application files
remain non-writable to the service. Files downloaded in user space are inputs
to the guard, not trusted by location.

### Launcher (`DshUpdateLauncher.exe`)

A small fixed-slot selector. After commit it waits for the old process to
exit, resolves the executable from the pinned active slot, and starts it with
the health handoff and normal DSH arguments. It does not accept a caller
chosen executable path or arbitrary environment block. Events are attributable
to the update transaction.

### Publisher and update feed

The production trust root should be controlled by the upstream DSH Desktop release
organization. A signed manifest binds product/channel/version, artifact
URL, expected SHA256 and size, entry point, and runtime ABI constraints; the
publisher signature is verified against a pinned public-key/certificate
fingerprint. Tests use a throwaway local certificate and local file feed; that
is explicitly not a production trust anchor.

## 3. Adversaries considered

- An unprivileged local process or unrelated application trying to get the
  agent to install/overwrite files, run commands, or switch DSH to a fake
  version.
- Tampering with a downloaded archive or feed response in transit or at rest.
- Supplying a structurally valid zip with extra entries, path traversal,
  oversized content, wrong entry point, wrong runtime/native ABI, wrong hash or
  a signature from another key.
- Replaying an older signed release, reusing a completed health ticket or
  racing duplicate update requests.
- Crashing or killing the new process before health confirmation to induce an
  unusable update; the guard must time out and restore the previous slot.
- A lower-privilege user trying to write the guard installation, state or
  audit logs directly.

## 4. Controls mapped to threats

| Threat | Control | Evidence boundary |
|---|---|---|
| Arbitrary caller writes files | Caller validation plus fixed protocol with the only write operation being verified DSH update submission. | Guard harness includes copied exe/unauthorized caller cases; real log includes rejected caller. |
| Replace target exe / path confusion | Current slot pointer pinned and protected; active slot contents/hash expected by guard; staging only under service-controlled tree. | Guard/launcher harness and ACL scope tests. |
| Forged update | Manifest signature by pinned publisher key; artifact signature/hash/size verified before activation; schema checked. | Guard harness, feed client tests; only local test cert exercised. |
| Path traversal/zip abuse | Entry and extracted size limits, path normalization, expected entry point, reject unsafe archive contents. | Guard harness and feed tests. |
| Incompatible native runtime | ABI preflight before switching `current`; mismatch rejects and keeps pointer. | Harness cases; not a fresh incompatible-payload live demo in final version. |
| Replay / duplicate transaction | Per-submission transaction ids/tokens, completed-state checks, one-time health handoff. | Harness replay/lost-ACK cases. |
| Broken update bricks installation | Health success required within timeout; pointer rollback; cleanup failures parked and retried without deleting the active slot. | Harness plus real rolled-back timeout transaction and real committed transaction. |
| Tampered audit/state | Guard-controlled data directory and service identity; structured results tied to ops/transactions. | ACL evidence and audit logs; production log integrity attestation not formally audited. |
| Preference tampering by renderer | Main validates boolean setting; effective mode derived from main state and agent reachability; trusted failure does not fall back to UAC when off. | Manager tests and UI evidence. |

## 5. Non-goals and explicit non-claims

- This is **not** a UAC bypass or generic installer. It cannot be used to
  install external software, change Windows security settings, or grant
  another process the guard identity.
- It does not change global UAC policy. A machine with UAC disabled beforehand
  is not evidence that UAC works either for DSH or for unrelated programs.
- The guard is a high-value local boundary. In the tested build it was
  registered as a `LocalSystem` service. A production design should minimize
  the service account/privileges beyond what Windows requires, protect service
  configuration/ACL against unprivileged modification, and undergo independent
  review and adversarial testing. `LocalSystem` in the prototype is not a
  recommendation for final deployment.
- The current public evidence is a sanitized derivative. Private signing key,
  password and isolated machine data are not published. Production signing,
  revocation/rotation, transparency/rollback protection across channels and
  installer trust still belong to the upstream release organization.
- No formal audit, fuzzing campaign or production hardening has been completed.

## 6. Required review questions for upstream

1. Is the separation between a renderer preference, main-process coordinator
   and independently verifying local guard acceptable for DSH desktop?
2. What upstream service identity/installer mechanism and ACL topology should
   replace the test service registration?
3. How should the publisher signing key, manifest anti-downgrade state,
   certificate rotation/revocation and update feed be integrated into the
   existing upstream release pipeline?
4. Which Windows editions, account types, managed enterprise UAC settings and
   native-module ABI transitions must be in the clean-host acceptance matrix?
5. Can the upstream CI provide a disposable elevated Windows VM that alone
   holds test signing keys and performs the manual-prompt cases?
