# 验收报告：DSH 更新时弹出 UAC 提示

版本：`2.0.31-next`（实验原型） · 记录日期：2026-12-20（原验证）／2026-12-24（公开前整理）

## 1. 结论

本仓库交付一个可审查、可复现的 DSH NEXT 自更新安全架构原型：

- 在隔离重建的 DSH NEXT 上完成了真实端到端更新：`2.0.30-next → 2.0.31-next`。在“关闭 · 受信任静默更新”下，客户端下载并校验本地测试签名源的更新包，受限代理重新验证发布者签名、SHA256、大小及 ABI，完成双槽 staging 和原子 `current` 切换；新槽进程启动、交接健康票据，交易最终 `committed`。
- 重启后设置页显示 `2.0.31-next`，仍为静默模式；随后在界面切回“开启 · 普通 UAC”，偏好持久化且守卫服务状态变为未启用。
- 较早一次真实更新尝试暴露了提交回执超时问题并实际触发自动回滚：守卫在健康票据超时后把 `current` 恢复到旧稳定槽并记录 `update.rollback`。修复超时分离和并发管道后进行了上述成功实测。
- **没有部署到用户原装 DSH**，没有生产签名，也没有在开启 UAC 的干净环境完成首次授权/弹窗验收。下面的“未验证”不能由自动化测试替代。

## 2. 测试环境与边界

- 平台 Windows x64；隔离的 DSH NEXT 安装及独立测试用户数据目录。隔离实例最初以原始管理员完整性级别运行（测试记录中以脱敏占位符表示本机路径）。
- 宿主系统在任务开始前即为 `EnableLUA=0`、`ConsentPromptBehaviorAdmin=0`、`PromptOnSecureDesktop=0`。为了保持系统行为，本项目**未修改**任何 UAC 注册表值。因此“开启了 UAC 的 Windows 一定弹窗/一定拦截外部写入”的实验不能在本机成立。
- 更新源、清单签名和测试证书均为本地测试材料。测试私钥/PFX/密码文件被排除在仓库和发布资产之外；证据日志里的发布者指纹只标识这张测试证书。
- 原装安装目录中的 `resources\app.asar` 未被替换，原 SHA256 复核为 `0B347E3FCDF0D9D8CBF9A00192872596B74041FB52F80FFDE8FC19116AB3FA64`。这台机器现有会话仍是旧界面。
- 测试结束后已停止测试进程、删除临时服务和 ProgramData 守卫目录；原装 DSH 会话保留。隔离离线工件不属于公开仓库。

## 3. 实现摘要

### 3.1 界面与偏好

- 位置：桌面设置 → 应用更新 → “更新时弹出 UAC 提示”。按钮为“开启 · 普通 UAC”／“关闭 · 受信任静默更新”。
- 当前模式、适用范围和说明随状态更新。范围原文包括：“仅控制 DSH 自更新；不关闭系统 UAC；外部程序写入仍受系统检查。”
- 偏好持久化为 `update-uac.json`，schema `dsh-update-uac-preference/v1`，默认 `promptForUac=true`。开启保持上游普通更新；关闭仅走受信任分支，代理不可用时 fail-closed。

### 3.2 受限更新代理与启动器

- 更新源由发布者证书签名的清单描述版本、更新包 SHA256/大小、入口及运行时 ABI。客户端与守卫各自验证，守卫是实际授权点。
- 守卫校验调用方 SID、可执行路径/HASH、活动槽绑定及服务安装身份。安装目录对服务只读；仅 `current` 指针、`slots`、`staging` 给服务写权限。
- 更新包进入 staging 后校验签名/SHA256、条目和 ABI；切换前失败不写 `current`。双槽原子切换后通过一次性令牌确认健康；超时/失败回滚并保留可审计事务。
- `DshUpdateLauncher.exe` 等待旧进程退出，按固定 `current` 启动新槽并传递健康交接环境；避免渲染进程/旧版本继续混用。
- 安全日志记录模式、请求方、验签/哈希、预检、切换、健康与回滚结果；拒绝也会留痕。

## 4. 实机端到端证据（隔离实例）

以下路径相对本仓库 `evidence/final/`：

1. `00-before-update-2.0.30-silent-mode-enabled.png`：基线 `2.0.30-next`，UI 显示“关闭 · 受信任静默更新（不弹 UAC，仅限 DSH 自更新）”。
2. `01-v2.0.31-update-found.png`：验证测试签名源后 UI 发现 `2.0.31-next`，等待下载。
3. `02-downloaded-signature-sha-verified.png`：客户端下载并核对清单 SHA256；提示安装前仍需代理验签、哈希和 ABI。
4. `03-installing-submitting-guard.png`：点击“安装并重启”后显示更新模式及“正在把更新包提交给受限代理…”，操作按钮禁用。
5. 关键审计（经脱敏的文本派生件 `guard-audit-full.jsonl` 与 `dsh-runtime5-desktop-next.log`）：
   - `update.signature ok=true`，调用方为基线客户端，`identity=baseline_client`；清单 `2.0.31-next`，artifact SHA256 `168ac93ac2bca84e13e303fb751c1129bb286599ea9aff2b9d6625181ac0a1e3`，大小 508,455,090。
   - `update.preflight ok=true`；`update.submitted ok=true`，事务 `5ef22707aff310f1e34b425c5bb06089`。
   - `update.sha256 ok=true`；`update.switch ok=true`，模式 `silent_trusted`，切换到槽 A、版本 `2.0.31-next`。
   - 新进程记录 `startup health handoff=true`、`run.start version=2.0.31-next`；随后 `update.health ok=true`、`update.committed ok=true`。`current-after-commit-snapshot.json` 显示槽 A/版本 `2.0.31-next`，`committed-transaction-5ef22707.json` 为提交记录。
   - 切换瞬间旧进程退出产生了 `request.rejected internal_error=管道已中断`，是断连重试；不是非法包被接受。判断结果应按事务和 op 区分。
6. `04-after-restart-v2.0.31-silent-mode-persisted.png`：Cua 定位到的运行进程来自 `slots/A/DSH NEXT.exe`，设置页显示 `2.0.31-next`，静默偏好保持。
7. `08-after-update-back-to-ordinary-uac.png`：更新后点击“开启 · 普通 UAC”，显示回到普通 UAC 流程。`guard-state-after-test-toggle.json` 中 `Enabled=false`，`pref-after-test-toggle.json` 中 `promptForUac=true`。
8. 回滚真实证据：早前旧客户端把短握手超时用于整段提交回执，约 71 秒的首次大包提交被误报 `guard_timeout`；守卫随后在健康超时回滚。相关旧事务为 `0e450d9b90078f621038c898646f8d16` 等。最终证据只把修复后的已提交事务作为成功主记录。

隔离测试源中的完整更新包（约 508 MB）、隔离安装、测试私钥、运行时用户数据不在公开仓库。公开版仅保留小型状态/审计日志以及 `manifest-v2.0.31.redacted.json`：其中 `installRoot` 被替换为占位符。原始测试签名针对含本机路径的原始字节生成，脱敏后的清单不再匹配该签名，因此其 `.sig` 不随公开版发布，也不能把脱敏清单当作已验签的发布物。原始证据文本中的本机路径和账户 SID 已替换为占位符，故公开证据是脱敏派生件，不是原位的逐字节取证镜像。

## 5. 自动化测试

| 测试组 | 结果 | 覆盖重点 |
|---|---:|---|
| `guard-harness-v3.log` | **42/42** | 并发健康连接、ACK 丢失恢复、有效签名切换/commit、健康失败/超时回滚、重放、错 ABI、签名/SHA/大小不符、越权调用方、日志完整性。 |
| `launcher-harness.json` | **15/15** | 启动活动槽、真实管道健康上报、回滚后回旧槽、复制 exe 拒绝、活动槽 hash 变更拒绝。 |
| `manager-rerun.out.txt` | **22/22** | 登录/偏好持久化、普通/静默默认、fail-closed、状态与请求。 |
| `submit-timeout.out.txt` | **2/2** | 延迟 ACK 超过旧 6 秒仍成功；无响应仍受总超时限制。 |
| `trusted-update-client.json` | **9/9** | 缺失源不回退公开源、HTTPS/测试 file 限制、签名/schema、路径逃逸、大小、SHA 与不留半成品。 |
| `acl-scope.json` | **7/7** | 仅服务 SID 被授权写 `current`/`slots`/`staging`；安装根和应用文件无服务写权限。 |

注意：超时测试在普通低完整性沙箱直接运行会因命名管道 `EPERM` 失败；本次最终结果是在放宽的测试进程令牌下得到的。仓库公开版对测试驱动路径做了移植、移除了本机身份常量；测试私钥和部分历史编译夹具不在公开包内，历史结果文件不能由陌生机器“无准备重跑”，需自备对应 Windows/.NET/Node 环境和测试证书。

## 6. 验收对照

| 用户验收项 | 本次状态 |
|---|---|
| 开启：DSH 自更新走普通提权并正常出现 UAC | **未在真实 UAC 启用环境验收**。实现保留上游普通更新分支，UI 可切回并持久化 true；宿主原先禁用 UAC，不能声称看到了提示。 |
| 关闭：DSH 自更新不弹 UAC并完成更新/重启 | **隔离实例完成完整静默更新、重启、健康提交**。该路径不调用普通提权安装器；在开启 UAC 的生产设备上不弹提示仍需干净机器实测。 |
| 外部程序写入受保护目录仍触发系统检查/拦截 | UAC 未被修改，未授权其他进程。ACL 测试证明服务写权限被收窄；真实 UAC 拦截依赖系统保持启用，本机原先禁用，未做真实拦截演示。 |
| 伪造包/非 DSH 调用被拒并记录 | guard harness 42 项及真实日志中的非法调用方被拒记录；拒绝原因含签名、SHA、ABI、重放、槽绑定。 |
| 不兼容版本预检拦截并保留/回滚旧版 | 自动化覆盖 ABI 不兼容在切换前拒绝、健康失败/超时回滚；自动回滚有实机记录。未在最终版本另造一个真实不兼容大包做现场演示。 |

## 7. 仍必须由人或上游维护者完成

1. 在**启用 UAC 的干净 Windows** 上，由人工接受首次管理员确认并验证：首次安装受限服务；开启时普通更新弹 UAC；关闭后后续大包静默更新；关闭恢复；未知程序写受保护目录仍被系统拦截。
2. 由实际发布 DSH Desktop 的社区项目 [anywhere-labs/dsh-desktop](https://github.com/anywhere-labs/dsh-desktop)（并非 DeepSeek 官方产品）及其维护者复核安全架构（独立性、服务最小权限、安装根绑定、本地攻击面、更新回滚保护与密钥生命周期），决定是否接受设计。
3. 上游维护者在其签名/发布流水线中签发正式更新清单和发行资产；**不要给本仓库的本地测试 zip 签名**。替换测试发布者 pin 和测试证书。
4. 上游生产集成前补充正式安装器/卸载器、服务身份收窄、证书轮换/吊销、可复现构建和完整端到端 CI 驱动。

## 8. 公开前整理

公开版保留相同的修补逻辑、代理/启动器二进制和截图；移除了原始 `repro/`、测试私钥、本机绝对路径、账户 SID 和临时运行数据。发布 zip 是本仓库的脱敏重建包，具有新的 SHA256，不能把早期内部包 `662f…` 的校验值当作本公开发布的校验值。可运行 `scripts/verify.ps1` 与 `scripts/check-public-safety.mjs` 复核公共包；原始内部证据包不在仓库中。
