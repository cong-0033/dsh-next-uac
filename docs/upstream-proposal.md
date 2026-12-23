# Upstream proposal — DSH NEXT per-update UAC preference with restricted trusted-update agent

> **Target:** [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop) (default branch `master`; the repository name is a community-maintained, non-DeepSeek-official desktop client for DSH). GitHub redirects the package metadata's former `anywhere-labs/deepseek-harness-desktop` name here. At preparation time the project exposed public Issues with bug-report and feature-request forms, and no separate repository `SECURITY.md`; this proposal is therefore prepared as an architecture/security feature proposal and must not include exploit details or any credential. If maintainers provide a private channel, use it for sensitive follow-up.
>
> **Status:** submitted by an independent contributor as [anywhere-labs/dsh-desktop issue #1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974) on 2026-12-24 (Asia/Shanghai); open and awaiting maintainer triage. No acceptance or production integration is implied.
>
> **Public prototype:** [cong-0033/dsh-next-uac](https://github.com/cong-0033/dsh-next-uac) · [experimental prerelease v2.0.31-next](https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next).
> **Request to maintainers:** security-architecture review and, only if the design is accepted, integration through the upstream production signing and release pipeline. Please do **not** sign the experimental local-test bundle with a production key.

## Summary

We built and tested an opt-in toggle for the DSH NEXT desktop client:

- **On (default):** keep the existing ordinary elevated updater and Windows UAC prompt.
- **Off:** route only the signed DSH self-update through a pre-authorized restricted local Windows service. The service independently verifies caller binding, publisher signature, artifact hash/size and ABI, performs two-slot staging and an atomic `current` switch, then requires a health report from the newly started version or automatically rolls back.

The setting is persisted and the UI states: “Controls DSH self-updates only; does not disable system UAC; external programs remain subject to system checks.”

## Why this is not a normal DSH plugin submission

The change is not loadable through the standard DSH plugin interface. It modifies Electron main-process update orchestration and the renderer settings UI, and introduces:

- a native restricted update service (`DshUpdateGuard.exe`, C#/.NET Framework), with SID/path/hash checks, signed-manifest and artifact verification, ABI preflight, transactional two-slot updates and rollback;
- a fixed-slot launcher (`DshUpdateLauncher.exe`);
- a health handoff between old and new DSH processes and signed-feed integration.

This is a client trust-boundary change and therefore belongs in the DSH Desktop project's security/architecture review path. It was **not** submitted to `awesome-dsh-plugin` as an ordinary installable plugin. If maintainers decide a separate distribution mechanism is appropriate, we are happy to adapt.

## Proposed integration

1. Official maintainers review the trust model and code in this repository (see [threat-model.md](threat-model.md)).
2. The upstream release pipeline owns signing keys, signed manifests, feed hosting, revocation/rotation and anti-downgrade policy. The pinned test publisher certificate in this prototype must be replaced.
3. Upstream engineering hardens the service identity/privileges and installer binding; LocalSystem registration was only used to exercise the isolated prototype.
4. The upstream updater UI gains the preference; default remains ordinary UAC. With silent mode selected, guard-unavailable must fail closed rather than silently invoking UAC.
5. Disposable Windows test VMs with UAC enabled validate real prompts and system enforcement. Production artifacts are produced only by the upstream signing workflow; no request is made to sign this local test zip.

## What the evidence establishes

- Isolated reconstructed DSH NEXT `2.0.30-next → 2.0.31-next`: trusted update submitted through the signed test feed; guard re-verified signature/SHA256/size/ABI; slot A switch; new version started from slot A, reported health; transaction committed. Silent preference survived restart. Switching back to ordinary UAC persisted `promptForUac=true`.
- Earlier real run reproduced a timeout-induced failure and guard automatically rolled back to the stable slot. The client long-reply timeout and concurrent health pipe sessions were fixed before the committed run.
- Guard harness 42/42, launcher 15/15, settings manager 22/22, delayed-ACK timeout 2/2, signed-feed client 9/9, ACL scope 7/7.
- Artifacts and sanitized audit logs are in this repository; the full Chinese acceptance report is [acceptance-report.zh-CN.md](acceptance-report.zh-CN.md), English summary [acceptance-report.en.md](acceptance-report.en.md).

## Unresolved: required clean-host and upstream work

The test host was observed with UAC disabled before work began. Global UAC policy was not modified. Consequently this prototype does **not** claim to have demonstrated:

- the ordinary-update Windows UAC prompt on a UAC-enabled host;
- the first manual confirmation/registration prompt when enabling silent mode on a clean UAC-enabled installation;
- actual UAC/NTFS denial of unrelated external program writes in that environment;
- production service hardening, certificate lifecycle and installer integrity under upstream control.

Requested maintainer outcome: review the architecture and, if accepted, take ownership of production signing, service hardening and clean-host acceptance. Do not distribute the test-signed binaries as production trust anchors.

## Source map for review

- Settings/preload/update integration: `source/lib/main.js`, `source/lib/client.js`, `source/lib/update-uac.cjs`.
- Guard service: `guard/Common.cs`, `guard/GuardCore.cs`, `guard/Program.cs`.
- Fixed-slot launcher: `launcher/Launcher.cs`.
- Packaging helper: `source/tools/build-asar.cjs`.
- Tests and sanitized results: `tests/`, `tests/results/`, `evidence/final/`.
- Reproduction notes and limits: `README.md`, `SECURITY.md`, `STATUS.md`, `docs/acceptance-report.en.md`.

## Suggested issue title

**Security/architecture proposal: per-update UAC preference for DSH self-updates via a restricted, upstream-signed update agent**

## Suggested issue metadata

- Repository: `anywhere-labs/dsh-desktop`
- Template: Feature request / 功能建议 (affected area: Updates / 更新; Windows only)
- Labels: the template applies `enhancement`; maintainers may add security/architecture labels after triage.

## Suggested issue labels (if available)

`security`, `architecture`, `desktop`, `updates`, `needs-maintainer-review`

## Disclosure

This is a defensive prototype prepared in an isolated test environment. No production signing key, account token or private credential is included. Please review before any public deployment.
