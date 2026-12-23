# DSH NEXT · Per-Update UAC Toggle (experimental)

[中文](#中文) · [English](#english) · [Security](SECURITY.md) · [Acceptance report](docs/acceptance-report.zh-CN.md) · [Upstream proposal](docs/upstream-proposal.md)

**Published / 已发布：** [GitHub repository `cong-0033/dsh-next-uac`](https://github.com/cong-0033/dsh-next-uac) · [prerelease `v2.0.31-next`](https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next) · [upstream architecture issue #1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974) · [Actions](https://github.com/cong-0033/dsh-next-uac/actions)

> [!CAUTION]
> **This is a local-test-signed security-architecture preview, not an official DSH or DSH Desktop release, not a production installer, and not a marketplace plugin.**
>
> The host used for the recorded end-to-end test had Windows UAC disabled before the work began. We did **not** change global UAC settings. A clean, UAC-enabled Windows host still needs to verify the first-registration prompt, the ordinary-UAC update path, and OS enforcement against unrelated programs. Do not deploy the test binaries as production trust roots.

---

## 中文

### 这是什么

DSH NEXT 设置 → 桌面设置 → 应用更新中的“更新时弹出 UAC 提示”实验性补丁。它让用户自行选择 **DSH 自身已签名更新** 的提权方式：

| 选项 | DSH 自身更新的路径 |
|---|---|
| **开启 · 普通 UAC**（默认） | 保留上游普通提权/安装流程，由 Windows 弹 UAC。 |
| **关闭 · 受信任静默更新** | 只把已签名的更新清单交给本机预授权的受限更新代理；代理重新校验后，以双槽目录 + staging + 原子 `current` 切换完成更新。DSH 更新流程不调用普通提权安装器。 |

适用范围文案随开关显示：“仅控制 DSH 自更新；不关闭系统 UAC；外部程序写入仍受系统检查。” 如果选择了静默模式但代理不可用，界面会 fail-closed 并报告原因，**不会悄悄回退去弹 UAC**。

### 安全边界

- 不修改 `EnableLUA`、UAC 通知策略、全局令牌策略，也不替其他程序提权。
- 静默模式不是免检安装通道。调用方需通过 SID、客户端路径／可执行文件 SHA256、当前受信任槽的校验；更新需通过发布者签名清单、发行者证书指纹、更新包 SHA256／大小和运行时／原生模块 ABI 预检。
- 更新只能落在 DSH 的 `current`、`slots`、`staging` 中；代理不接受任意命令或任意目标路径。非法调用、错签名／哈希／ABI、重放及状态异常会被拒绝并写入本地审计日志。
- 新版本必须用一次性健康票据确认启动；健康失败或超时会把 `current` 恢复到上一稳定槽。失败槽清理失败会记录待清理状态，而不是误删活动版本。
- 首次启用静默模式需要一次管理员确认来安装服务；这一步是用户主动选择。服务以 `LocalSystem` 运行是本机测试配置，正式设计应优先采用更小权限账户／窗口与上游评审后的服务身份。

### 已验证与未验证

已完成的隔离实测：在 `2.0.30-next` 的隔离修补实例里，从本地测试签名源发现 `2.0.31-next`，下载校验后提交代理，代理通过签名／SHA256／ABI 预检并完成槽 A 切换；新进程报告健康，事务为 `committed`，重启后设置页显示 `2.0.31-next` 且静默模式保持；切回普通 UAC 后状态持久化为 `promptForUac=true`。早前一轮超时实测触发了健康超时自动回滚。详见[中文验收报告](docs/acceptance-report.zh-CN.md)与[证据索引](evidence/README.md)。

**尚未完成／不能由本仓库证明的事项**

1. 所有签名材料都是本地测试证书，私钥和密码文件不在仓库／发布包内。正式发布必须由上游 DSH Desktop 项目维护者在其受保护的发布流水线中签名。
2. 测试宿主的全局 UAC 原本关闭；没有在此宿主机上实际看到普通更新触发 UAC 安全桌面，也没有在开启 UAC 的干净机器上完成首次授权或外部程序被 UAC/NTFS 拦截的演示。
3. 原装运行中的 DSH 没有被替换。仓库提供的是补丁源码、保真打包工具、独立代理／启动器和验证证据，不是可直接双击安装的官方更新包。
4. 上游接受与生产集成尚未发生。本补丁修改了 Electron 主进程、渲染层、更新器并新增本机高权限代理，**不是标准 DSH 插件格式**；已作为安全架构提案提交给实际发布该客户端的社区项目 [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop) 的 [Issue #1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974)（包内旧仓库地址 `anywhere-labs/deepseek-harness-desktop` 会重定向到它；该项目自述并非 DeepSeek 官方产品），等待维护者评审，而不会伪装成 `awesome-dsh-plugin` 列表中的普通插件。提交稿在 [docs/upstream-proposal.md](docs/upstream-proposal.md)。

### 公开发布与验证入口

- GitHub 仓库（公开）：<https://github.com/cong-0033/dsh-next-uac>
- 实验性预发布 `v2.0.31-next`（包含公开 ZIP、同名 `.sha256` 与 `STATUS.md`）：<https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next>
- 上游安全架构 Issue #1974（OPEN）：<https://github.com/anywhere-labs/dsh-desktop/issues/1974>
- GitHub Actions 工作流 `public-verification`：<https://github.com/cong-0033/dsh-next-uac/actions>。Windows runner 上的验证包含完整性清单、安全扫描、JS 语法检查、C# 源码重建及 PE 检查；远端状态以 Actions 页面为准。

### 仓库结构

| 路径 | 内容 |
|---|---|
| `source/lib/` | 修补后的 `main.js`、`client.js` 与新增 `update-uac.cjs`（从 DSH NEXT 2.0.29-next 安装包解出后修改）。 |
| `source/package.json`、`source/desktop-runtime.json` | 隔离验证版本 `2.0.31-next` 的版本元数据。 |
| `source/tools/build-asar.cjs` | 保真重建 asar 的脚本；保留原 data ordering，仅替换白名单条目。 |
| `guard/` | 受限更新代理和测试签名工具的 C# 源码与已构建二进制。 |
| `launcher/` | 固定槽启动器的 C# 源码与二进制。 |
| `tests/` | 原有测试驱动源码与脱敏结果摘要；测试私钥不在仓库中，部分测试是历史驱动，运行前需自备测试证书与夹具。 |
| `evidence/` | 审计日志、状态快照、签名清单的**脱敏派生件**及 6 张 UI 截图。 |
| `scripts/` | 可运行的公开仓库完整性／安全检查、构建代理与打包脚本。 |
| `docs/` | 验收报告、威胁模型、已提交的上游安全架构 Proposal、发布清单。 |

### 本地验证

在仓库根目录用 Windows PowerShell 5.1 或 PowerShell 7（Linux/macOS 只能执行第二条 Node 检查；原生代理仅支持 Windows）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify.ps1
node scripts/check-public-safety.mjs
```

第一条验证文件清单、`SHA256SUMS.txt`、证据 JSON、截图 PNG 头、PE 头及审计关键记录；第二条扫描私钥标记、可见令牌、未脱敏的本机用户路径和真实账户 SID。`scripts/build-guard.ps1` 使用 Windows 自带 .NET Framework `csc.exe` 将 C# 源码重新编译到被忽略的 `dist/bin`，不覆盖已记录二进制（由于编译器时间戳/MVID，重建 PE 的哈希不保证逐字节一致）。`scripts/package-release.ps1` 生成公开脱敏 zip 及 sha256。`node scripts/make-integrity.mjs` 在修改任何受检文件后更新 `SHA256SUMS.txt`。`node source/tools/build-asar.cjs --help` 查看 asar 重建参数（需要 `npm ci` 和测试对应版本的原始 `app.asar`）。

### 许可

本仓库新增补丁与文档按 [MIT License](LICENSE) 提供。`source/lib/main.js`、`client.js` 等是 DSH NEXT 上游代码的修改版，DSH／DeepSeek 名称和上游代码属于其各自权利人；本项目不声称官方背书。详见 [NOTICE.md](NOTICE.md)。

---

## English

### What this is

An experimental patch that adds **“Prompt for UAC during updates”** under DSH NEXT → Settings → Desktop → Application updates. It only lets the user choose how **DSH’s own signed updates** elevate:

- **On · ordinary UAC (default):** keep the upstream elevated updater path and normal Windows UAC prompt.
- **Off · trusted silent update:** accept only a signed manifest through a pre-authorized, restricted local update agent. The agent re-verifies signature, SHA256, size and ABI, stages into a second slot, atomically switches `current`, and waits for the new version to report health. If the agent is unavailable, the trusted path fails closed; it never silently falls back to showing a UAC prompt when the user chose silent mode.

The UI states the scope explicitly: it controls DSH self-updates only, does not turn off Windows UAC, and unrelated programs remain subject to OS checks.

### Security properties and non-goals

This is **not** a way to install arbitrary software without UAC and not a UAC bypass. The repository does not modify global UAC or token policy. Caller SID/path/hash/current-slot pinning, a publisher-signed manifest, artifact signature and SHA256 verification, ABI preflight, constrained staging directories, one-time health handoff and rollback are designed to confine the agent to DSH self-updates. Invalid callers or artifacts are rejected and audited. See [SECURITY.md](SECURITY.md) and [docs/threat-model.md](docs/threat-model.md).

### Verification status and honest limitations

An isolated reconstructed DSH instance completed a real `2.0.30-next → 2.0.31-next` trusted update: signature/SHA256/ABI checks, slot A switch, new-process health report and `committed` audit record all succeeded; the new version still showed silent mode after restart, and the UI then returned to ordinary UAC with the preference persisted. An earlier real attempt timeout exercised automatic rollback to the stable slot. Automated suites include 42 guard checks, 15 launcher checks, 22 settings-manager checks, 2 delayed-ack timeout checks, 9 signed-feed client checks and 7 ACL checks. Start with the [English acceptance summary](docs/acceptance-report.en.md) and [evidence index](evidence/README.md).

However:

- All signatures are from a **local test certificate**. No production private key, password, token, or signing secret is included. Production signing must be done by the upstream DSH Desktop release pipeline under maintainer control, not by asking maintainers to sign this test zip.
- The test host had UAC disabled before the work started. The real Windows prompt, first-time agent registration on a UAC-enabled clean host, and OS blocking of unrelated programs have **not** been demonstrated here. Global UAC was not changed.
- The live original DSH installation was left untouched. This repository is a reviewable prototype and reproducible evidence bundle, not an official installer or marketplace plugin.
- It modifies the Electron main process, renderer and updater and adds a privileged Windows service and launcher. That is outside the normal DSH plugin API. It was submitted as a security-architecture issue, [#1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974), to the community-maintained DSH Desktop project at [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop), asking its maintainers to review and, if accepted, integrate the design under their own production signing and release process. This repository is not affiliated with or endorsed by DeepSeek or that project.

### Public release and verification links

- Public repository: <https://github.com/cong-0033/dsh-next-uac>
- Experimental prerelease `v2.0.31-next` (public ZIP, `.sha256` sidecar and `STATUS.md`): <https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next>
- Submitted upstream architecture issue #1974 (OPEN): <https://github.com/anywhere-labs/dsh-desktop/issues/1974>
- The `public-verification` GitHub Actions workflow runs manifest verification, the public-safety scan, JavaScript syntax checks, a C# source rebuild and PE checks on a Windows runner: <https://github.com/cong-0033/dsh-next-uac/actions>. The Actions page is authoritative for live status.

### Repository layout and tools

See the table in the Chinese section above. `scripts/verify.ps1` and `scripts/check-public-safety.mjs` are read-only checks; `scripts/build-guard.ps1` recompiles the C# sources into `dist/bin` using the Windows .NET Framework compiler; `scripts/package-release.ps1` creates a sanitized public archive plus a `.sha256` sidecar.

### License

New patches, documentation and scripts are MIT-licensed. The modified DSH NEXT source files remain upstream-derived work; see [NOTICE.md](NOTICE.md). This community prototype is not affiliated with or endorsed by the DSH NEXT maintainers.
