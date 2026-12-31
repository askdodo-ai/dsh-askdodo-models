# AskDodo Models for DeepSeek Harness

[English](README.md) | 中文

在 DSH 原有模型选择器中选择 AskDodo 聊天模型，继续编程和写文案。插件新增独立的 AskDodo 提供商，预置地址、协议和模型列表，沿用原输入框、会话、工具与权限控制。

**0.2.2 是面向 DSH 0.4.0-rc.2 的私有修订版**，尚未发布到 npm，也未上架 DSH 插件目录。本次修正上游繁忙错误的本地指引；验证范围与此前版本的实测见文末[验收记录](#验收记录)。

**无需安装 AskDodo CLI。** 安装此包，在 DSH 配置 Key、选择模型后，直接使用原输入框即可。

## 安装本地包

在 DSH 中打开「插件 → 添加插件」，输入收到的 `.tgz` 文件在 **DSH 宿主上的本机绝对路径**，核对来源、版本和兼容性后安装，按需启用。平台兼容性和重启按宿主提示处理。远程 Web 宿主需要将包放在宿主上，你自己电脑的路径不会自动传到远端。管理员可能限制安装插件。

初次体验建议使用独立 profile；Desktop 与 Web 可能使用不同 profile，应安装到实际启动的那一份。

CLI 是备选方式。使用该版 DSH 要求的 Node.js `^24.22.3 || >=26.13.1`，并先安装 DSH CLI。

如果尚无同名的 `askdodo-lab` profile，将下面的示例绝对路径替换为 tarball 在 DSH 宿主上的实际路径，再执行命令。第一条用于初始化 Web profile；已有同名 profile 时跳过，避免重置：

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.2.2.tgz
dsh --profile askdodo-lab
```

按需在「插件」中启用，只有 DSH 提示时才重启。

如果从可信的本仓库源码打包，使用要求的 Node.js 版本，在源码目录执行：

```sh
npm run build
npm run check
npm pack --ignore-scripts
```

构建只用 Node 内置能力，无需先安装依赖。开发宿主集成时才单独运行 `npm install --ignore-scripts` 解析固定版本 SDK 开发 peer。然后执行上面的本地安装命令。此预览版暂不能直接按包名从注册表安装。

## 配置并选择模型

1. 首次启动时，「Get started → Add API Key」可能弹出 DeepSeek 官方密钥表单。请选择 **Configure later**，**绝不能在该表单填写 AskDodo Key**。
2. 登录 [AskDodo API Keys](https://askdodo.com/askdodo-api/keys/)，创建专用 Key，或使用已有 Key。
3. 打开左下角「Account menu → Settings → Models → AskDodo → Edit」，在 **API key** 中填写密钥，再点 **Apply**。无需填写地址、协议或模型 ID。以后在同一处更换或清除密钥。
4. 初次体验先新建空白会话，打开输入框旁的模型选择器，搜索 **Abliterated、Full 或 Limited**，选择 AskDodo 模型后发送任务。也可使用 DSH 原生 **`/model`** 命令。标有 **Abliterated** 的模型可以作为编程和写作的主模型。

尚未配置 Key 时，选择器可能显示 **No models available**。请先按上述路径完成 AskDodo 配置，再选择模型。

编程任务和文案直接写进 DSH 原输入框，不需要 AskDodo 专用提示词语法，也不用另开聊天窗口。发送与换行沿用宿主操作。若完成后的多行文案在视觉上并成一段，可在当前宿主提供该选项时使用 DSH 原生“保留单换行”，或要求模型用空行分段；插件不改写输入和 Markdown。

独立提供商 ID 为 `askdodo-models`，也支持 DSH 原生环境变量后备 `ASKDODO_MODELS_API_KEY`。

不要把 Key 发进对话、写进项目文件或贴到问题反馈中。DSH 通过自身凭据服务保存密钥，依宿主后端可能使用 `.credentials.yaml` 等明文文件。不要把 DSH 配置目录加入版本库，不分享凭据文件，也不展示真实密钥；只使用可信主机和浏览器来源。「已保存」或「能看到模型」不等于推理成功，真实请求返回有效答案才算调用成功。安装和保存不会自动发起付费试聊或查询余额。

**选择模型也会改变 DSH 新会话的默认模型。** 已发送过请求的其他会话会保留自身记录的模型。如果在已有会话中切换模型，下一次请求可能把历史消息、已纳入的文件和工具结果发送给 AskDodo。只想试用时，用完请切回原模型。标题、翻译、子任务和自动审查遵循 DSH 自身设置，可能使用其他提供商。

## 看懂模型列表

预览版限定七个目录声明支持工具的聊天型号 ID。能力声明不能证明真实工具回合成功，也不保证可用性；界面名称与真实请求 ID 分开保留。

| 型号 | 精确请求 ID | 包内等级 / 图片输入 |
| --- | --- | --- |
| GLM 5.3 Flash Abliterated | `glm-5-3-flash-abliterated-u` | Full / 支持 |
| Kimi K3.1 Pro Abliterated | `kimi-k3-1-pro-abliterated-u` | Full / 支持 |
| Abliterated Large V2 | `abliterated-large-v2-u` | Full / 不支持 |
| GLM 5.3 Abliterated | `glm-5-3-abliterated-u` | Full / 不支持 |
| Hy4 Abliterated | `hy4-abliterated-u` | Full / 支持 |
| DeepSeek V4.1 Flash 1214 Uncensored | `deepseek-v4-1-flash-1214-u` | Full / 支持 |
| DeepSeek V4 Pro | `deepseek-v4-pro-u` | Limited / 不支持 |

- **Abliterated（破甲）**：仅在目录模型名称明确包含该词时展示，不根据 ID 后缀推断。
- **Full、Limited、Unspecified**：独立的内容等级。Full 和 Limited 对应目录明确声明的等级；Unspecified 表示目录未给出可识别等级。不根据名称或布尔值补全等级。
- 内容等级不保证任何请求都能通过，也不代表零留存或更多文件权限。工具仍受 DSH 权限控制。发送图片前，先核对该模型是否支持图片输入。

## 自动更新目录

插件在启动时及每 30 分钟刷新公开元数据，不携带 Key，不查询账户，也不发起付费请求。只有七个已审阅的精确 ID 可以进入列表。显示名固定为本地已审阅的型号身份，不将远端名称或任意字段直接作为界面内容。有效的 Full/Limited 等级、视觉能力和容量可在已审阅的容量上限内更新；更大容量或新的思考参数契约需维护者复核，不会自动加入新发现的 ID。

离线、格式错误、空响应或不安全的部分响应会保留内存中最近有效的列表；宿主重启后先使用包内列表。疑似下线时先保留当前选项，只有至少五分钟后的第二份一致新修订目录仍缺少相同 ID，才确认目录缺失。下线检查还要求目录条目数不少于包内全目录总数的 80%；服务大幅调整目录时，这项保守规则可能推迟下线确认。全空替换会被拒绝。确认缺失后，本次运行不再提供该 ID；草稿和历史名称仍由 DSH 保留，请手动选择其他型号。插件不会替换成另一个 ID。

原生模型编辑器继续显示你的配置声明。自定义型号列表、协议或地址后，该路由的自动更新会暂停，插件不覆盖修改。需要恢复自动元数据时，再主动恢复包内声明；更换 Key 不需要改型号列表。刷新不会写入 profile patch、凭据或项目文件。

需要排查时，可选用本地命令：

- **`/askdodo`** 或 **`/askdodo status`**：查看刷新状态、最近有效时间，以及本次运行中当前会话最近一次 AskDodo 故障分类的恢复指引。
- **`/askdodo refresh`**：单次请求相同匿名公开目录，不验证 Key，不发起推理；取消时中止获取。
- **`/askdodo help`**：查看完整恢复说明。不要在命令中粘贴 Key。

在 Web 和 Desktop 中，命令结果显示在原生状态弹窗，空白 New Session 也可使用。结果保留到你主动关闭，可点 **Close / 关闭** 或按 **Escape**。`/askdodo help` 在同一可滚动弹窗展示完整恢复说明，不会开始模型对话。其他命令界面沿用 DSH 自身的结果展示。

如果中断正文从普通聊天界面消失，可在同一会话打开 `/askdodo`，点 **查看中断正文**。这时才从该会话已加载的原生日志窗口读取最近可核验的 AskDodo 失败请求，只显示普通正文及轮次、步骤和时间，排除思考内容和工具数据。内容未完成，最多显示 65,536 个字符，关闭或切换会话即清空；不发给模型、不写入副本，也不加入命令结果日志。若失败请求或对应提供商 header 不在已加载的连续窗口内，会说明无法核验，不打开更早历史或其他会话。

命令不是使用前提，也无需额外配置。自动诊断只在内存中按当前 Agent 保留有限故障分类和时间，不捕获响应流或 Key；显式查看的中断正文只留在当前弹窗中。DSH 自身已有会话日志和正常命令结果事件仍由宿主管理。若命令名已被其他插件占用，可直接按本文排查，模型使用不依赖诊断命令。

从 0.1.0 或 0.2.0 升级保留提供商 `askdodo-models`、行 `askdodo-models-provider` 和凭据引用 `ASKDODO_MODELS_API_KEY`。在同一 profile 安装新本地包即可，已有明确的型号、地址或协议覆盖继续生效。目录刷新通知只让原生选择器重新读取列表，不清理你的覆盖配置，也不替你选择型号。

实时可用性和价格请查 [AskDodo 文本模型目录](https://gateway.askdodo.com/v1/api-models?type=text)。此预览版不展示价格或余额。实际使用按 AskDodo Credits 计费，输入、输出和缓存费用以所选模型当前条款为准。一次工具循环可能触发多次推理，停止回复仍可能产生费用。需要时查看[用量](https://askdodo.com/askdodo-api/usage/)。插件没有额外的付费确认层，发送任务沿用 DSH 原生请求与权限流程。

## 试一个实际任务

选择支持工具的 Abliterated 模型，保留当前项目和 DSH 权限：

> 阅读导出逻辑和现有检查，解释为什么空列表会失败。先等我同意再修改，然后运行相关现有检查并展示差异。

只写文案时，可以先发：

> 为深夜咖啡店写三条风格不同的中文海报标题，每条不超过 12 个汉字。只返回标题，不访问文件。

再在同一会话继续：

> 保留第二条的语气，在这里写两段开业文案。不要修改文件。

准备保存时再明确要求，例如「另存为 campaign-v2.md；如果文件已存在，先问我再覆盖」。审阅实际差异和检查结果。工具访问被拒绝后，不代表可以换一种方式重试。

## 在 DSH 内阅读说明

打开「插件 → 已安装 → AskDodo → 概述」，阅读安装包自带的说明，有对应语言时按当前界面语言显示。它读取本地包文档，不读取仓库最新 README。加载失败时点「重试」，或阅读 tarball 附带的 README。

## 恢复与卸载

| 情况 | 下一步 |
| --- | --- |
| 找不到 AskDodo | 确认在实际启动的 profile 中启用了插件，且 DSH 版本匹配；其他提供商仍可继续使用。 |
| Key 缺少、被拒绝、撤销或过期 | 左下角 Account menu → Settings → Models → AskDodo → Edit → API key → Apply；分别检查账户/型号权限和 DSH 工具权限。 |
| Credits 或 Key 额度 | 分别核对[用量](https://askdodo.com/askdodo-api/usage/)和 [API Keys](https://askdodo.com/askdodo-api/keys/)。通用 quota 错误码不能区分二者；调整对应余额或限额后手动继续。 |
| 上游繁忙或不可用（结构化 503 / `upstream_busy`） | 先等待并检查已有输出和文件，之后仅手动继续；勿重放工具，也不要直接认定是个人限流。 |
| 请求受限（结构化 429） | 按宿主提示等待，检查已有输出和文件后再手动继续，勿重放工具。 |
| 只有泛化 `RATE_LIMIT`，没有具体状态或代码 | 可能是请求受限，也可能是上游暂忙；插件不擅自下结论。先等待、检查先前动作，再手动继续。 |
| 模型下线或输入不兼容 | 保留草稿，移除附件、缩短输入，或手动选择其他模型。 |
| 流式停止、超时或中断，工具结果不确定 | 先检查部分输出、文件、差异与用量，再决定是否继续；不要直接重放写入或工具，请求可能已经收费。 |

原生报错后，可在同一运行中的会话使用 `/askdodo` 查看本地分类指引。结构化信息不足以区分账户 Credits 和 Key 限额时，会同时提供两处排查入口。插件不解析错误原文、不查询余额、不隐藏原生错误、不重发提示词、不回放工具，也不切换提供商；DSH 自身的重试策略仍然生效。已有手动 AskDodo 配置可以保留，插件使用独立提供商标识 `askdodo-models`。不要复用已被占用的标识，也不要自动复制密钥。

卸载前先选回其他模型，再在「插件」中停用或卸载 AskDodo。关闭体验实例后，也可用 CLI 移除：

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
```

清除本地密钥、卸载插件和在 AskDodo 撤销 Key 是三个独立动作。只处理准备停用的凭据，其他功能可能共用它。其他提供商和历史会话仍由 DSH 管理。

## 验收记录

0.2.2 于 2026-12-31 完成本地验证：核对官方 DSH 结构化错误传递代码，只查看既有失败的 `code=RATE_LIMIT`、`status=503`，并人工查看生产分类函数的返回值；运行构建、生成内容一致性、语法和本地打包检查。本次修订未发送新的推理请求，也未执行端到端 503 回放。插件不解析、保存或展示原始错误 message、头或正文。

0.2.1 的直连兼容性验收覆盖**七款模型、共 14 次流式请求**：各型号先请求 `read_note`，收到实际文件结果后返回中文文案和对应验证 code。这证明所采样的协议与工具往返，不代表优惠承诺已获验证，也不代表七款都完成了真实项目写入。

隔离 macOS Desktop 的 DSH 0.4.0-rc.2 还使用 **DeepSeek V4.1 Flash 1214 Uncensored** 完成真实任务。Key 由官方宿主环境后备提供，未在界面输入真实 Key。模型自主读取小型发票项目、修复求和初值并运行原有演示；独立复跑确认成功，源文件仅一行变化。文案及手动简化后的续写也已完成。编程总结遭遇上游 503 后，使用者手动继续并成功收到总结。这些实测采用仅用于验收的临时请求数与输出限制，不表示 0.2.2 已重复相同真实调用；具体范围、截断经过和 code 文案风险见[兼容性与 Desktop 记录](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/compatibility.md)。

## 仓库资料

私有仓库另有[兼容性与 Desktop 记录](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/compatibility.md)、[演示步骤](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/demo.md)、[安全审查](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/security-review.md)、[本地打包说明](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/packaging.md)和[市场投稿草案](https://github.com/askdodo-ai/dsh-askdodo/blob/main/docs/marketplace.md)。访问可能需要仓库权限；它们不是安装包的使用前提，草案也不代表已经发布或收录。凭据边界、依赖审查范围和私下反馈方式见 [SECURITY.md](SECURITY.md)。
