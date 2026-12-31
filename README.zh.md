# AskDodo Models for DeepSeek Harness

[English](README.md) | 中文

在 DSH 原有模型选择器中选择 AskDodo 聊天模型，继续编程和写文案。插件新增独立的 AskDodo 提供商，预置地址、协议和模型列表，沿用原输入框、会话、工具与权限控制。

以面向 **DSH 0.4.0-rc.2** 的本地预览包交付，尚未发布到 npm，也未上架 DSH 插件目录。已在 Web 检查安装、保存示例凭据和原生选择器切换。各型号实际表现取决于模型服务、账户权限和具体任务；Desktop 和高风险自动化尚未实测。

## 安装本地包

在 DSH 中打开「插件 → 添加插件」，输入收到的 `.tgz` 文件在 **DSH 宿主上的本机绝对路径**，核对来源、版本和兼容性后安装，按需启用。平台兼容性和重启按宿主提示处理。远程 Web 宿主需要将包放在宿主上，你自己电脑的路径不会自动传到远端。管理员可能限制安装插件。

初次体验建议使用独立 profile；Desktop 与 Web 可能使用不同 profile，应安装到实际启动的那一份。

CLI 是备选方式。使用该版 DSH 要求的 Node.js `^24.22.3 || >=26.13.1`，并先安装 DSH CLI。

如果尚无同名的 `askdodo-lab` profile，将下面的示例绝对路径替换为 tarball 在 DSH 宿主上的实际路径，再执行命令。第一条用于初始化 Web profile；已有同名 profile 时跳过，避免重置：

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.1.0.tgz
dsh --profile askdodo-lab
```

按需在「插件」中启用，只有 DSH 提示时才重启。

如果从可信的本仓库源码打包，在源码目录执行：

```sh
npm run build
npm pack
```

然后执行上面的本地安装命令。此预览版暂不能直接按包名从注册表安装。

## 配置并选择模型

1. 首次启动时，「Get started → Add API Key」可能弹出 DeepSeek 官方密钥表单。请选择 **Configure later**，**绝不能在该表单填写 AskDodo Key**。
2. 登录 [AskDodo API Keys](https://askdodo.com/askdodo-api/keys/)，创建专用 Key，或使用已有 Key。
3. 打开左下角「Account menu → Settings → Models → AskDodo → Edit」，在 **API key** 中填写密钥，再点 **Apply**。无需填写地址、协议或模型 ID。以后在同一处更换或清除密钥。
4. 初次体验先新建空白会话，打开输入框旁的模型选择器，搜索 **Abliterated、Full 或 Limited**，选择 AskDodo 模型后发送任务。也可使用 DSH 原生 **`/model`** 命令。标有 **Abliterated** 的模型可以作为编程和写作的主模型。

尚未配置 Key 时，选择器可能显示 **No models available**。请先按上述路径完成 AskDodo 配置，再选择模型。

独立提供商 ID 为 `askdodo-models`，也支持 DSH 原生环境变量后备 `ASKDODO_MODELS_API_KEY`。

不要把 Key 发进对话、写进项目文件或贴到问题反馈中。DSH 通过自身凭据服务保存密钥；只在可信的 Web 宿主中输入。「已保存」或「能看到模型」不等于推理成功，真实请求返回有效答案才算调用成功。安装和保存不会自动发起付费试聊或查询余额。

**选择模型也会改变 DSH 新会话的默认模型。** 已发送过请求的其他会话会保留自身记录的模型。如果在已有会话中切换模型，下一次请求可能把历史消息、已纳入的文件和工具结果发送给 AskDodo。只想试用时，用完请切回原模型。标题、翻译、子任务和自动审查遵循 DSH 自身设置，可能使用其他提供商。

## 看懂模型列表

预览版收录目录声明支持工具的七款聊天模型。能力声明不能证明真实工具回合已经验收通过。列表随版本交付，不代表实时可用性；界面名称与真实请求 ID 分开保留。

- **Abliterated（破甲）**：仅在目录模型名称明确包含该词时展示，不根据 ID 后缀推断。
- **Full、Limited、Unspecified**：独立的内容等级。Full 和 Limited 对应目录明确声明的等级；Unspecified 表示目录未给出可识别等级。不根据名称或布尔值补全等级。
- 内容等级不保证任何请求都能通过，也不代表零留存或更多文件权限。工具仍受 DSH 权限控制。发送图片前，先核对该模型是否支持图片输入。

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
| 缺少、拒绝或过期的 Key | 在模型设置中更换；分别检查账户权限和 DSH 工具权限。 |
| Credits、Key 额度或限流 | 查看用量与 Key 限额，或按提示等待，再手动继续。 |
| 模型下线或输入不兼容 | 保留草稿，移除附件、缩短输入，或手动选择其他模型。 |
| 流式中断或工具结果不确定 | 先检查部分输出、文件与用量，再决定是否继续，不要直接重复写入。 |

插件不会在失败时自动切换提供商，DSH 自身的重试策略仍然生效。已有手动 AskDodo 配置可以保留，插件使用独立提供商标识 `askdodo-models`。不要复用已被占用的标识，也不要自动复制密钥。

卸载前先选回其他模型，再在「插件」中停用或卸载 AskDodo。关闭体验实例后，也可用 CLI 移除：

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
```

清除本地密钥、卸载插件和在 AskDodo 撤销 Key 是三个独立动作。只处理准备停用的凭据，其他功能可能共用它。其他提供商和历史会话仍由 DSH 管理。
