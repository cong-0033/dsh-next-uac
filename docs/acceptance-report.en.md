# Acceptance report — per-update UAC toggle for DSH NEXT

Version `2.0.31-next` (experimental prototype). Original isolated validation: 2026-12-20. Public-repository curation: 2026-12-24.

## Outcome

An isolated, reconstructed DSH NEXT installation completed a real trusted update from `2.0.30-next` to `2.0.31-next`. While **“Off · trusted silent update”** was selected, the client downloaded an update signed by the local test publisher. The restricted guard independently verified the publisher signature, SHA256 and size, performed runtime/native ABI preflight, staged the payload, atomically switched `current` to slot A, and accepted the new process's one-time health report. The transaction committed. After restart the settings page displayed `2.0.31-next` with silent mode still selected; switching back to **“On · ordinary UAC”** updated both UI preference and guard state.

An earlier real attempt exposed a bug: the client reused a six-second handshake timeout while the guard needed about 71 seconds to stage the first large package. The resulting `guard_timeout` led to a real automatic rollback to the stable slot. The response timeout was separated from the connection timeout, concurrent named-pipe health sessions were allowed, and the repaired build passed the successful run above.

## What was not established

- **Only local test signing was exercised.** No production private key, token or signing secret is in this repository. The upstream DSH Desktop maintainers must perform production signing.
- **The host had UAC disabled before this work.** `EnableLUA=0`, `ConsentPromptBehaviorAdmin=0`, and `PromptOnSecureDesktop=0` were observed at the start. This project did not change them. Therefore the actual ordinary-update Windows UAC prompt, first-time agent registration prompt on a clean UAC-enabled host, and real OS blocking of unrelated programs remain unverified here. No automated guard test is presented as a substitute.
- **The original live DSH installation was not patched or restarted.** Its app-as-archive SHA256 remained `0B347E3FCDF0D9D8CBF9A00192872596B74041FB52F80FFDE8FC19116AB3FA64`. This repository is a reviewable patch/evidence prototype, not an official installer or marketplace plugin.
- Upstream review and production integration have not occurred. Because the change touches Electron main/renderer/updater code and adds native privileged components, it is outside the ordinary DSH plugin API. The proposed path is a security-architecture issue/PR for the maintainers of the community-maintained [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop) project (not a DeepSeek official product).

## Evidence map

All paths below are relative to `evidence/final/`. The text files are sanitized derivatives: local user paths and account identifiers were replaced by placeholders. Screenshots were not edited.

| Evidence | Shows |
|---|---|
| `00-before-update-2.0.30-silent-mode-enabled.png` | Baseline 2.0.30-next, silent mode, explicit scope notice. |
| `01-v2.0.31-update-found.png` | Signed feed discovery of 2.0.31-next. |
| `02-downloaded-signature-sha-verified.png` | Download SHA256 checked; guard pre-install signature/hash/ABI check still required. |
| `03-installing-submitting-guard.png` | Installation progress submitting to the restricted guard; controls disabled. |
| `04-after-restart-v2.0.31-silent-mode-persisted.png` | Restarted slot A reports 2.0.31-next; silent preference persisted. |
| `08-after-update-back-to-ordinary-uac.png` | Switched back to ordinary UAC flow after update. |
| `guard-audit-full.jsonl` | Guard audit from registration/update attempts through final commit and mode change. Main transaction `5ef22707aff310f1e34b425c5bb06089`. |
| `current-after-commit-snapshot.json`, `committed-transaction-5ef22707.json` | Pointer at slot A/version 2.0.31-next and committed state. |
| `manifest-v2.0.31.redacted.json` | Redacted view of the test-publisher manifest for the 508 MB local fixture. `installRoot` is replaced by a placeholder. The original test signature was over the original bytes and is therefore not published with the modified copy; the large fixture itself is not republished. |
| `guard-state-after-test-toggle.json`, `pref-after-test-toggle.json` | After UI toggle: guard `Enabled=false`; preference `promptForUac=true`. |
| `host-uac-policy-observed.json` | Observed host policy before/without modification: UAC was disabled. |
| `cleanup-test-guard.log` | Local test process/service cleanup record, paths redacted. |
| `dsh-runtime5-desktop-next.log` | Diagnostic log excerpt including health-handoff success and final mode change. |

The raw private workshop bundle, test PFX/password, isolated installations and runtime user data are deliberately not in the public repository.

## Automated checks recorded for the final build

| Suite | Passed | Focus |
|---|---:|---|
| Guard harness | 42/42 | Signed switch/commit, concurrent health connection, lost-ACK recovery, health failure/timeout rollback, replay, wrong signer/hash/size/ABI, unauthorized caller, log integrity. |
| Launcher harness | 15/15 | Launch active slot, real pipe health report, old slot after rollback, copied exe and changed active-slot hash rejected. |
| Settings manager | 22/22 | Ordinary/trusted states, preference persistence, fail-closed agent unavailable behavior. |
| Delayed ACK timeout | 2/2 | Long staging ACK no longer misclassified as handshake timeout; bounded overall timeout retained. |
| Trusted feed client | 9/9 | Signature/schema checks, HTTPS/test-file restriction, size cap, traversal/SHA rejection, no partial artifacts, no fallback to public feed. |
| ACL scope | 7/7 | Only guard service virtual SID gets write access to current/slots/staging; installation root and original files not writable by service. |

The public checkout is sanitized and layout-adjusted. The historical result files are evidence summaries, not a turnkey test run on every machine: the private test key/password and some compiled test fixtures are intentionally excluded, and the original guard harness required a raised test token for named-pipe tests.

## Acceptance matrix

| Requirement | Status |
|---|---|
| On: DSH self-update takes ordinary elevation and shows UAC | Ordinary branch retained and switch-back persisted, but **not verified on a UAC-enabled host**; host UAC was pre-disabled. |
| Off: DSH self-update completes without UAC prompt, update/restart | Isolated real update/restart/health commit verified; path has no ordinary elevation call. Still requires validation on a clean UAC-enabled target. |
| External programs remain subject to OS protection | UAC untouched; ACL regression shows guard-only write scope. Real UAC blocking not demonstrated on the pre-disabled host. |
| Forged package or non-DSH caller rejected and logged | Automated guard corpus plus real rejected-caller audit evidence. |
| Incompatible payload blocked by preflight, rollback preserves old slot | Automated ABI rejection and rollback/timeout tests; real automatic rollback observed for an earlier attempt. |

## Required next steps

1. Manual clean-machine validation with UAC enabled: first admin confirmation to install the restricted agent, ordinary-update UAC prompt, silent subsequent self-update when toggled off, return to ordinary mode, and OS denial of unrelated writes.
2. Official desktop/security review of trust anchors, service least privilege, installer binding, rollback protection and key lifecycle.
3. Official production signing and release-pipeline integration by the DSH maintainers. Do not sign this experimental test bundle with a production key on our behalf.

For the full Chinese report with audit chronology, see [acceptance-report.zh-CN.md](acceptance-report.zh-CN.md). For architecture and attack surface, see [threat-model.md](threat-model.md); for the prepared upstream submission, see [upstream-proposal.md](upstream-proposal.md).
