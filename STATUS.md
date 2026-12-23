# Release status — DSH NEXT per-update UAC toggle `2.0.31-next`

**状态：实验性安全架构预览，仅本地测试签名。不是 DSH／DSH Desktop 官方发布物，不是生产安装器，也不是标准 DSH 插件。已作为公开架构提案提交给社区维护的 [anywhere-labs/dsh-desktop issue #1974](https://github.com/anywhere-labs/dsh-desktop/issues/1974)，等待维护者评审；该上游项目并非 DeepSeek 官方项目。**

本文件随 GitHub Release 一起发布。它将 [中文验收报告](docs/acceptance-report.zh-CN.md)、[English acceptance report](docs/acceptance-report.en.md)、[证据索引](evidence/README.md)、[威胁模型](docs/threat-model.md) 和 [上游 Proposal](docs/upstream-proposal.md) 汇总为一份可审阅状态说明。

## 已得到的结论

- 隔离重建的 DSH NEXT 从 `2.0.30-next` 静默更新到 `2.0.31-next`。流程包括：发现本地测试签名源的已签名更新清单，下载并核对清单 SHA256，受限代理再次验证签名／SHA256／大小，执行运行时和原生模块 ABI 预检，完成 staging、双槽原子切换、启动新槽、提交健康票据。最终事务 `5ef22707aff310f1e34b425c5bb06089` 为 `committed`。
- 重启后界面显示 `2.0.31-next` 且仍处于“关闭 · 受信任静默更新”；随后点击“开启 · 普通 UAC”，界面和持久化偏好恢复为 `promptForUac=true`，守卫状态为 `Enabled=false`。
- 早前一次真实提交因短握手超时被误判成 `guard_timeout`，守卫在健康票据超时后自动回滚到旧稳定槽。之后修复了客户端长提交超时与守卫并发管道，再进行上述成功实测。回滚交易及结果保留在审计证据中。
- 历史自动化结果：guard harness 42/42，launcher harness 15/15，设置与偏好 manager 22/22，延迟 ACK／总体超时 2/2，已签名更新源客户端 9/9，ACL 写权限范围 7/7。详细分层和结果文件见验收报告及 `tests/results/`。

## 必须同时阅读的限制

1. **只有本地测试签名。** 清单签名与更新包签名使用本地测试证书，测试私钥、PFX、密码文件和完整大包不在公开仓库/发布资产内。任何生产使用都必须由上游 DSH Desktop 项目在其受保护发布流水线中重新签发；请不要给本仓库的本地测试 ZIP 做生产签名。
2. **宿主测试环境原本关闭 UAC。** 检查时 `EnableLUA=0`、`ConsentPromptBehaviorAdmin=0`、`PromptOnSecureDesktop=0`。本项目没有修改任何全局 UAC 注册表值。尚未在干净、启用 UAC 的 Windows 上亲眼验证：首次注册受限代理时的 UAC 提示、开启模式下 DSH 自更新弹出普通 UAC、以及其他程序写受保护目录被系统实际拦截。自动化测试不能替代该验收。
3. **仅限 DSH 自身已签名更新。** 静默通道不接收任意命令、任意目标路径或外部程序；调用方 SID、客户端路径/哈希、活动槽绑定、签名和 SHA256、ABI 均有校验，失败会拒绝并记日志。它不是免检安装工具，也不得用于外部软件绕过 UAC。
4. **原装运行中的 DSH 没有被替换。** 本仓库是补丁、代理/启动器、测试驱动和证据的可审阅交付；不是官方安装器或自动部署器。原装归档的哈希保持未变。
5. **这不是普通 DSH 插件。** 改动覆盖 Electron 主进程、渲染层、更新器和本机高权限代理，因此正确上游路径是 DSH Desktop 客户端安全架构 Issue/Proposal/PR，由项目维护者复核并决定是否纳入正式发布与签名流水线，而不是 `awesome-dsh-plugin` 的普通插件 YAML。
6. **公开证据是脱敏派生件。** `evidence/final/` 的文本已将本机路径、测试运行目录与账户 SID 替换为占位符；截图未编辑。`manifest-v2.0.31.redacted.json` 替换了 `installRoot`，其字节不再匹配原始测试签名，所以原 `.sig` 不随公开版发布，也不能把清单称为已验签发布物。原始私有校验包保留在维护者的非公开工作区。

## 公开版完整性

- 本仓库 `SHA256SUMS.txt` 列出除自身外纳入公共快照的每个文件。`scripts/verify.ps1` 核对文件清单、摘要、JSON、PNG 头、PE 头和审计关键记录。
- `scripts/check-public-safety.mjs` 扫描私钥标记、常见明文令牌、本机绝对路径和真实账户 SID。它只做静态发布卫生检查，不能证明不存在未知凭据。
- GitHub Release 同时上传 `dsh-next-uac-2.0.31-next-public.zip`、同名 `.sha256` 和本 `STATUS.md`。请以发布侧 SHA256 与 `SHA256SUMS.txt` 为准，不把旧私有原包的 `662f…` 当公开发布哈希。
- GitHub Actions 的 `public-verification` 工作流在 Windows runner 上验证公共包完整性、静态安全扫描、JavaScript 语法和 C# 源码重建。CI 不上传私钥、不运行需测试证书/管理员令牌的完整 E2E，也不代替上游发布签名。

## 公开发布入口（2026-12-24）

- 公开仓库（PUBLIC，默认分支 `main`）：<https://github.com/cong-0033/dsh-next-uac>
- 实验性预发布 `v2.0.31-next`（标记为 prerelease）：<https://github.com/cong-0033/dsh-next-uac/releases/tag/v2.0.31-next>
- 上游安全架构提案 Issue #1974（OPEN，等待维护者）：<https://github.com/anywhere-labs/dsh-desktop/issues/1974>
- CI 运行记录：<https://github.com/cong-0033/dsh-next-uac/actions>。公开后的 Windows 工作流已通过；后续文档提交的运行和审批状态以该页面为准。

发布账户与签名是两件事：仓库由贡献者账户公开发布；本产物的更新清单和 ZIP 仍只使用**本地测试证书**，未请上游维护者为其签名，也未进入任何官方发布渠道。

## 仍需人工或上游维护者处理

- 维护者在启用 UAC 的干净 Windows 上手动确认首次代理注册并完成普通弹窗、后续静默更新、关闭恢复，以及无关程序仍被 UAC/NTFS 拦截的真实验收。
- DSH Desktop 维护者复核威胁模型、服务最低权限（本地原型为 LocalSystem）、安装器/更新根绑定、密钥轮换与回滚保护，并决定是否吸收。
- 上游在自己的发布流水线中实现生产签名、证书固定/轮换、安装卸载及兼容性策略。请求的是复核与正式集成，不是请维护者给该实验 ZIP 签名。
- 上游 Issue 的维护者回复、标签、是否接受或转为 PR，以及后续 CI 结果，以对应的 GitHub 页面实时状态为准。
