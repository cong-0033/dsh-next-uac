# Evidence index / 证据索引

This directory contains **sanitized derivative evidence**, not a byte-for-byte forensic image. Machine-specific test roots, user profile paths and real account SIDs were replaced with placeholders such as `<TEST_INSTALL_ROOT>`, `<USER_HOME>`, `<USER_SID>` and `<SERVICE_SID>`. Six UI screenshots were not edited. The full private experimental archive, runtime user data, large test update fixture, PFX/key material and password files are intentionally not published.

本目录是**脱敏派生证据**，不是原位的逐字节取证镜像。原始测试目录、用户目录和真实账户 SID 已替换为占位符；六张 UI 截图未编辑。完整实验工作区、运行时用户数据、大包夹具、PFX/私钥和密码文件不公开。

## Final isolated transaction / 最终隔离实测

| File | Purpose |
|---|---|
| `final/00-before-update-2.0.30-silent-mode-enabled.png` | Baseline `2.0.30-next`, silent mode on, explicit scope notice. / 基线版本、静默模式及范围文案。 |
| `final/01-v2.0.31-update-found.png` | Signed feed verified; `2.0.31-next` offered. / 验签后发现新版。 |
| `final/02-downloaded-signature-sha-verified.png` | Download SHA256 matched; guard still required before install. / 下载已校验，尚待代理预检。 |
| `final/03-installing-submitting-guard.png` | Update progress: submitting to restricted guard; controls disabled. / 安装、重启进度与受限代理预检提示。 |
| `final/04-after-restart-v2.0.31-silent-mode-persisted.png` | New version running after restart; silent preference persisted. / 重启后显示新版本且偏好保持。 |
| `final/08-after-update-back-to-ordinary-uac.png` | UI switched back to ordinary-UAC mode. / 更新后切回普通 UAC。 |
| `final/guard-audit-full.jsonl` | Sanitized guard audit. Final transaction `5ef22707aff310f1e34b425c5bb06089` contains `update.health ok=true` and `update.committed ok=true`; earlier rollbacks and rejection records remain. |
| `final/current-after-commit-snapshot.json` | Pointer snapshot naming slot A / `2.0.31-next`. |
| `final/committed-transaction-5ef22707.json` | Committed transaction record. |
| `final/guard-state-after-test-toggle.json` | After switching back: guard `Enabled=false`. |
| `final/pref-after-test-toggle.json` | After switching back: `promptForUac=true` persisted. |
| `final/dsh-runtime5-desktop-next.log` | Sanitized DSH log with `startup health handoff=true`, `run.start` version `2.0.31-next`, accepted health report and final mode change. |
| `final/host-uac-policy-observed.json` | Host UAC policy was already disabled: `EnableLUA=0` etc. No UAC setting was changed. |
| `final/cleanup-test-guard.log` | Local test service/process cleanup record, local paths redacted. |
| `final/manifest-v2.0.31.redacted.json` | Redacted view of the locally test-signed manifest (artifact SHA256/size/version preserved; local `installRoot` replaced). This redacted copy is not the originally signed byte sequence; its test signature is deliberately not published. |

Artifact SHA256 asserted by the original test manifest (also present in the audit): `168ac93ac2bca84e13e303fb751c1129bb286599ea9aff2b9d6625181ac0a1e3`, size 508,455,090 bytes. The 508 MB local fixture is not redistributed.

## Automated test summaries / 自动测试结果

These are sanitized historical records under `tests/results/`: `guard-harness-v3.log` (42/42; converted from UTF-16 to UTF-8 for GitHub display), `launcher-harness.json` (15/15), `manager-rerun.out.txt` (22/22), `submit-timeout.out.txt` (2/2), `trusted-update-client.json` (9/9), `acl-scope.json` (7/7), plus intermediate logs retained for transparency. `guard-harness.json` is an earlier 39-check run; use `guard-harness-v3.log` for the final claim. Historical results are evidence of the recorded runs, not a promise that the sanitized public checkout can rerun privileged suites without a test certificate/password, compiled fixtures or a raised test token.

The public CI job verifies integrity, static release hygiene, JavaScript syntax and C# source rebuild only. It does not claim to rerun the privileged end-to-end flow.
