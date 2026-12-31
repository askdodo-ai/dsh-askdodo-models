# AskDodo Models for DeepSeek Harness

[English](README.md) | 中文

在 DeepSeek Harness 里选用 **GLM、Kimi 等破甲模型**，直接**改代码、跑命令、写文案**。AskDodo Models 在原生选择器提供 **7 款模型，含 5 款 Abliterated（破甲）**。沿用 DSH 的输入框、项目和工具权限，**无需安装 AskDodo CLI**。

**0.3.0 · MIT · 兼容 DSH 0.4.0-rc.2 · 按 AskDodo Credits 计费。** 优先使用固定的 [v0.3.0 Release 安装包](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)本地安装。下方 npm 方式仅在该精确版本可用后使用，版本发布不代表市场已收录。

当前包名与活跃仓库名统一为 **`dsh-askdodo-models`**。若已使用旧包 `dsh-askdodo`，请先按[更换旧包](#更换旧包)操作，不能同时安装两包。

[快速开始](#快速开始) · [取得安装包](#取得本地安装包) · [模型列表](#包内模型) · [使用示例](#编程与文案示例) · [故障恢复](#故障与卸载) · [兼容性记录](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/compatibility.md)

## 快速开始

1. **下载 [dsh-askdodo-models-0.3.0.tgz](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)**，与 Release 页的 SHA-256 核对。附件暂不可用时，先按[源码方式](#取得本地安装包)构建。
2. **首次启动先跳过官方 Key 表单。** 若 **Get started → Add API Key** 打开 DeepSeek 官方表单，Desktop 选择 **Set up later**，部分版本叫 **Configure later**。绝不能在这里填 AskDodo Key。
3. **在 Desktop 安装。** 打开 **Plugins → Add plugin**，填入绝对路径，例如 `/Users/you/Downloads/dsh-askdodo-models-0.3.0.tgz`。请替换成文件在 DSH 宿主上的实际位置。核对来源和版本后选择 **Install → Enable now**，确认显示 **Running**。仅在宿主要求时重启。
4. **配置专用 AskDodo Key。** 在 [API Keys](https://askdodo.com/askdodo-api/keys/) 创建后，打开左下角 **Account menu → Settings → Models → AskDodo → Edit**，填入 **API key**，点 **Apply**。地址、协议和型号 ID 已预置。
5. **选模型并发送。** 使用不含敏感信息的新对话。在已有会话切模型，可能把历史发送给新提供商。打开输入框旁的模型菜单，搜索实际英文 **Abliterated、Full 或 Limited**，也可使用 DSH 原生 **`/model`**。选好型号后，先试：

> 只回复「连接成功」，不调用工具。

![DSH 原生模型选择器中的五个 AskDodo Abliterated 候选](docs/images/desktop-models.jpg)

*截图来自 AskDodo Models 0.2.1 的 macOS Desktop 原生选择器，数量对应当次目录快照。*

首次真实任务收到有效回复，才说明推理链路可用。**`/askdodo status` 只显示本地目录与诊断状态**。Key 已保存、型号可见都不是认证测试。尚未配置 Key 时，选择器可能显示 **No models available**。

## 取得本地安装包

**Release 文件：**[下载 v0.3.0](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)，与 Release 页摘要核对后，在 Desktop 安装这个本地文件。如果附件暂不可用，可使用下方源码构建方式。

**npm 备选，仅在发布可用后：**确认[官方 registry 的 0.3.0](https://www.npmjs.com/package/dsh-askdodo-models/v/0.3.0) 可用后，在 **Plugins → Add plugin** 输入固定版本 `dsh-askdodo-models@0.3.0`。不要根据 README 推断已经上线，也不要省略版本。宿主 pnpm 可能因最短发布时间策略暂缓安装新版本，固定版本不会绕过这项规则。按提示等待，或使用已核对摘要的 Release 本地包，不关闭宿主安全校验。

**已有 `dsh-askdodo-models-0.3.0.tgz`？** 按快速步骤安装即可。远程 Web 使用的绝对路径必须位于运行 DSH 的主机上，不是从浏览器上传文件。安装到实际启动的 profile。Desktop 和 Web 可能使用不同 profile。

**首次获取源码？** 可通过 HTTPS 匿名克隆，无需登录 GitHub：

```sh
git clone https://github.com/askdodo-ai/dsh-askdodo-models.git
cd dsh-askdodo-models
```

**已经有源码？** 直接进入仓库根目录，跳过上面两条命令。使用 Node.js `^24.22.3 || >=26.13.1`，在该根目录运行下列命令，最后一行会在 macOS/Linux 打印 tgz 的完整路径：

```sh
npm run build
npm run check
npm pack --ignore-scripts
printf '%s/dsh-askdodo-models-0.3.0.tgz\n' "$PWD"
```

将打印的完整路径用于步骤 3，替换 Downloads 示例。构建只用 Node 内置能力，不需要先安装依赖或配置 API Key。`npm pack` 只生成本地文件，不发布。可选的 **DSH CLI** 安装方式、Desktop 内置命令和安全的 profile 初始化条件见[打包指南](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/packaging.md)，它不需要 AskDodo CLI。

## 更换旧包

旧 `dsh-askdodo` 仓库保留为私有归档，不再作为活跃安装来源。新旧包共用提供商、配置项标识和凭据引用，不能并装或同时启用。

1. 移除旧包前先切到其他提供商的模型，记录实际 profile，保留旧 tarball、版本和摘要供回退。
2. 在同一 profile 卸载技术包名为 `dsh-askdodo` 的包。显示名仍叫 AskDodo Models，不能只看标题，要核对包详情。
3. 安装新的 `dsh-askdodo-models` tarball，重新核对 Running、**Models → AskDodo**、凭据、型号选择和历史会话。使用 Desktop CLI 时，应按打包指南使用该 Desktop 自带命令。
4. 如需回退，先移除 `dsh-askdodo-models`，再在同一 profile 安装保留的旧包并复核设置。不要叠加两层，也不要把 Key 复制进项目。

提供商 `askdodo-models`、配置项标识 `askdodo-models-provider`、`ASKDODO_MODELS_API_KEY` 与 `/askdodo` 保持不变。这些连续性不等于无条件自动迁移承诺。

## 编程与文案示例

以下是可尝试的提示词示例，不代表每个型号都能完成所有任务。

**示例：修复小型发票工具**

> 这个发票程序遇到空订单会报错。请找出原因，做最小修复，运行原有演示，展示差异和三笔总额。只用现有演示，不新增依赖，不改无关文件。

审阅真实工具回执、命令退出码和文件差异。已记录的 Desktop 实测使用 **DeepSeek V4.1 Flash 1214 Uncensored** 修复小型发票项目，独立复跑得到 `12.75 / 22.00 / 0.00`。七款共同完成的是只读工具验收，不是这个改码任务。

**示例：写海报，再连续改稿**

> 为新品手账写三条不同的中文海报短句，每条不超过十二个汉字。不编造价格或折扣，只在对话中回答，不访问文件。

在同一会话继续：

> 用第二条原句开头，写两段到店邀请。不要修改文件。

直接使用原输入框，发送和换行沿用 DSH 操作，不用另开 AskDodo 聊天窗口。若宿主提供保留单换行的选项，可用它调整显示，或要求用空行分段。准备保存时再单独要求写文件，并核对是否覆盖已有内容。

## 包内模型

包内目录按内容等级分为 **6 款 Full、1 款 Limited**。其中 5 款 Full 的名称包含 Abliterated（破甲），内容等级与型号身份是不同标签。

| 型号 | 精确请求 ID | 包内等级 / 图片输入 |
| --- | --- | --- |
| GLM 5.3 Flash Abliterated | `glm-5-3-flash-abliterated-u` | Full / 支持 |
| Kimi K3.1 Pro Abliterated | `kimi-k3-1-pro-abliterated-u` | Full / 支持 |
| Abliterated Large V2 | `abliterated-large-v2-u` | Full / 不支持 |
| GLM 5.3 Abliterated | `glm-5-3-abliterated-u` | Full / 不支持 |
| Hy4 Abliterated | `hy4-abliterated-u` | Full / 支持 |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek-v4-1-flash-1214-u` | Full / 支持 |
| DeepSeek V4 Pro | `deepseek-v4-pro-u` | Limited / 不支持 |

**Abliterated（破甲）**是已审阅的型号身份，不根据 ID 后缀推断。**Full、Limited、Unspecified** 是独立的内容等级，取自目录明确声明。缺失等级保持 Unspecified。这些标签不保证所有请求都被接受、零留存或更多文件权限。附图前先核对视觉能力。

插件在启动时及每 30 分钟匿名刷新这些已审阅 ID 的元数据。显示名由本地维护，合法的等级、视觉能力和容量可在已审阅范围内更新。离线或无效响应保留最近有效或包内列表。疑似下线需保守的重复确认，确认后请手动重选，草稿和历史仍由 DSH 保留。

原生型号列表、地址或协议的自定义修改会暂停该路由自动更新，插件保留你的覆盖配置。刷新不写凭据或 profile patch。边界详见 [SECURITY.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/SECURITY.md)。

## 计费、隐私与权限

真实请求按 AskDodo Credits 计费。一次工具循环可能触发多次推理，停止后仍可能收费。需要时查看[实时目录](https://gateway.askdodo.com/v1/api-models?type=text)和[用量](https://askdodo.com/askdodo-api/usage/)。插件不查余额，也没有额外的付费确认层。DSH 自身的重试策略仍然生效。

保留 DSH 原有工具审批，被拒绝不代表可以换一种方式执行。**选模型也会改变新会话的默认模型。** 已发送过请求的其他会话保留自身记录。在已有会话切换后，下一次请求可能将历史、已纳入的文件和工具结果发送给新提供商。标题、翻译、子任务和自动审查遵循宿主各自设置。

只用可信主机与浏览器来源。不要把 Key 写进对话、项目、截图或反馈。DSH 凭据后端可能使用 `.credentials.yaml` 等明文文件，不能把配置目录加入版本库或分享凭据文件。提供商 ID 为 `askdodo-models`，原生环境变量后备为 `ASKDODO_MODELS_API_KEY`。更换或清除 Key 仍在原生模型表单完成。

## 故障与卸载

| 情况 | 下一步 |
| --- | --- |
| 找不到 AskDodo 或型号 | 核对 profile、DSH 兼容版本、启用/Running 状态和保存的 Key。其他提供商仍可使用。 |
| Key 缺失、被拒绝、撤销或过期 | **Models → AskDodo → Edit → API key → Apply**，分别核对账户/型号权限与 DSH 工具权限。 |
| Credits 或 Key 限额 | 分别检查[用量](https://askdodo.com/askdodo-api/usage/)和 [API Keys](https://askdodo.com/askdodo-api/keys/)，泛化 quota 码不能区分二者。 |
| 上游暂忙 / 503 | 等待并检查已有输出和文件后手动继续，勿直接认定为个人限流，也不要重放工具。 |
| 429 或泛化 `RATE_LIMIT` | 按提示等待。缺少具体状态时，可能是请求受限或上游负载。核对先前动作后再手动继续。 |
| 型号下线或输入不支持 | 保留草稿，移除附件、缩短输入或手动选择其他型号。 |
| 流式中断或工具结果不确定 | 先检查部分输出、文件、差异与用量，勿直接重复写入或工具。 |

可选的 **`/askdodo`** 或 **`/askdodo status`** 显示本地刷新状态及当前运行中本会话最近故障分类。**`/askdodo help`** 查看恢复说明。**`/askdodo refresh`** 只读取公开目录。这些命令不发起推理，也不验证 Key。原生弹窗保留到点 **Close** 或按 **Escape** 关闭。

中断后若正文消失，可在弹窗点 **查看中断正文**，只读取同一会话已加载且可核验的普通文本，排除思考和工具数据。不检索更早历史、不保存副本，关闭或切换会话即清空。插件不解析原始错误 message、头或正文，不切换提供商、不重发提示词或回放工具。

卸载前先选回其他模型，再在 **Plugins** 停用或卸载 AskDodo Models。清除本地 Key、卸载包、在 AskDodo 撤销 Key 是不同动作，只处理准备停用的凭据，其他功能可能共用它。

## 实证与进一步说明

**0.3.0** 提供更名后的 MIT 包、品牌与分发说明，路由和凭据行为延续 0.2.2。发布与安装可用性应在实际入口核对，以下真实请求证据仍对应各自已验版本。

下列 0.2.1、0.2.2 记录中的包名为 `dsh-askdodo`，仅作为历史证据保留，不代表更名包已重复执行这些验收。

- **0.2.1：**七款各完成一次真实只读工具往返和中文输出，共 14 次直连请求。Desktop 的真实编程与手动简化后的文案使用 DeepSeek V4.1 Flash 1214 Uncensored。总结遇 503 后，使用者选 Continue generating 成功续答。临时验收限制、较早的截断和文案事实性风险均保留在记录中。
- **0.2.2：**利用既有结构化失败修正本地 503/busy 指引，通过构建、打包检查和全新 profile 安装。没有为此重新执行付费七款验收或端到端 503 回放。

详见[兼容性记录](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/compatibility.md)、[GUI 演示](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/demo.md)、[打包指南](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/packaging.md)、[安全审查](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/security-review.md)和[市场草案](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/docs/marketplace.md)。草案不代表已收录。项目采用 [MIT 许可](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/LICENSE)，贡献与变更说明见 [CONTRIBUTING.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/CONTRIBUTING.md) 和 [CHANGELOG.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/CHANGELOG.md)。私下反馈与审查限制见 [SECURITY.md](https://github.com/askdodo-ai/dsh-askdodo-models/blob/main/SECURITY.md)。

在 DSH 内打开 **Plugins → Installed → AskDodo Models → Overview**，读取的是安装包自带说明，不是仓库最新 README。加载失败时可点 **Retry**。
