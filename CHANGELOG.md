# Changelog

## 2.0.31-next — 2026-12-24

### Added

- User-selectable **“Prompt for UAC during updates”** preference in DSH NEXT
  desktop settings, persisted as `dsh-update-uac-preference/v1` (`promptForUac`).
- Explicit current-mode and scope labels for ordinary-UAC vs trusted-silent mode.
- Restricted Windows update guard with caller SID/path/hash/slot verification,
  signed manifest and artifact verification, SHA256 and size checks, ABI
  preflight, two-slot staging, atomic `current` pointer, one-time health
  handoff and timeout-triggered rollback.
- Fixed-slot `DshUpdateLauncher.exe` that starts the committed slot only after
  the old process exits and forwards the health handoff environment.
- Audit records for update mode, caller, signature/hash/preflight, switch,
  health and rollback; guard harness, launcher harness, settings-manager,
  signed-feed, delayed-ack and ACL regression evidence.
- Public repository documentation, a threat model, a submitted upstream security
  proposal, verification scripts and a sanitized release bundle.
- Public GitHub repository `cong-0033/dsh-next-uac`, experimental prerelease
  `v2.0.31-next`, and upstream architecture issue
  [#1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974).
- Windows GitHub Actions verification rebuilds the native components from C#
  source and checks the archive, evidence, syntax, PE outputs and public
  hygiene.

### Fixed during isolated E2E

- Separated the short handshake timeout from the long update-submission reply
  timeout; a roughly 71 second staging ACK no longer causes a false
  `guard_timeout`.
- Allowed concurrent guard pipe sessions so the newly started slot can send
  its health report while the submitting client session is still alive.
- Added startup health-handoff diagnostics.
- Pinned successful app packaging to the metadata version `2.0.31-next` and
  updated the `desktop-runtime.json` release marker so startup recovery checks
  do not see a payload/application version mismatch.

### Verified in an isolated environment

- Trusted silent update `2.0.30-next → 2.0.31-next`, healthy restart and
  persisted preference; switch back to ordinary-UAC mode succeeded.
- Earlier real run exposed and exercised automatic rollback on health timeout.
- 42 guard checks, 15 launcher checks, 22 settings-manager checks, 2 timeout
  checks, 9 signed-feed checks and 7 ACL checks passed.

### Known limitations / not shipped as production

- Local test signature only; no production publisher key.
- Host UAC was already disabled before testing; clean UAC-enabled host
  validation of the first admin prompt, ordinary update prompt and OS
  enforcement of unrelated programs remains required.
- No upstream acceptance or official production signing yet.
- The live original DSH installation is not replaced by this repository.

## 2.0.30-next — earlier isolated prototype

- Initial settings toggle, trusted feed client, guard service proof, fixed
  slot launcher, rollback experiments and first end-to-end packaging.
  Superseded by 2.0.31-next after the timeout, concurrency, signed-feed
  metadata and startup-version fixes above.
