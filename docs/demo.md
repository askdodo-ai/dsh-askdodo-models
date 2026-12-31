# AskDodo Models 界面演示

用独立的 DSH 0.4.0-rc.2 试用环境演示：本地安装 → 原生模型设置 → 选型与切换 → 本地诊断 → 重启与卸载。无凭据演示不需要 AskDodo CLI，也不发送模型请求。包的构建方式见 [packaging.md](packaging.md)。

安装使用 [v0.3.0 Release tgz](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)，下载后核对 Release 页摘要再本地安装。附件不可用时，可从 [GitHub 仓库](https://github.com/askdodo-ai/dsh-askdodo-models)获取源码，按[首次构建步骤](../README.zh.md#取得本地安装包)生成 tgz。npm 固定版本方式只在 registry 实际可用后使用。本页截图和对应界面记录保留的是 2026-12-31 较早的 0.2.1 无真实 Key 演示。此后同日新增的七款服务层直连及另一独立 Desktop 的真实任务，分开记录在[兼容性与 Desktop 验收](compatibility.md)，不要把早期截图当作后续真实请求的证据。

当前技术包名为 `dsh-askdodo-models`，显示品牌仍是 AskDodo Models。已有旧 `dsh-askdodo` 时，先切换模型并按 [README 更换旧包](../README.zh.md#更换旧包)，不要并装。历史截图中的旧技术包名不作为当前安装指令。

若独立 Desktop 仍显示已有账号，保持账号状态不动；只做本地界面演示，不发送任务，截图不包含账号区域。

## 安装并跳过官方 Key

先从可信源码按[打包指南](packaging.md)生成本地包，或使用来源已核对的现有 tarball。本页不提供已发布的 npm 安装命令。

1. 打开全新的 DSH 试用实例。首次向导如显示 **Get started → Add API Key**，选择 **Set up later**（某些版本显示 **Configure later**）。这是 DeepSeek 官方表单，不在这里填写 AskDodo Key。
2. 打开 **Plugins → Add plugin**，填写运行 DSH 的主机上本地包的绝对路径，例如 `/absolute/path/dsh-askdodo-models-0.3.0.tgz`。
3. 核对包名和版本，选择 **Install → Enable now**；在已安装插件中确认启用状态，并打开 Overview 阅读随包说明。若主机要求重启，先按提示重启。

## 无真实凭据的选型演示

1. 打开 **Account menu → Settings → Models → AskDodo → Edit**。
2. 需要演示已配置状态时，可输入明确无效的示例 `not-a-real-key-for-ui-demo`，选择 **Apply**。它不是真实 Key；本段不点击 Send，也不以保存成功证明认证通过。
3. 在新空会话打开输入框旁的原生模型选择器，依次搜索 **Abliterated**、**Full**、**Limited**。选择 AskDodo 型号，再手动切换另一款；也可使用原生 `/model`。
4. 刷新或完整退出后重启试用实例，检查选型和设置是否保留。选型也会影响新会话默认模型；已发送过请求的会话保持其记录，切换后下一轮可能发送旧上下文。

清空示例 Key 后，型号可能不再显示为可选。这是凭据状态与目录可见性共同作用的原生表现；型号存在、Key 已保存和推理成功应分别判断。

## 不调用模型的诊断

在空会话输入 `/askdodo status`，检查原生状态弹窗；通过 **Close** 或 **Escape** 关闭。`/askdodo help` 展示可滚动的恢复指引。`/askdodo refresh` 只读取固定地址的匿名公开目录，不验证 Key、不查余额、不发送付费推理。

离线或目录无效时应保留包内或最近有效列表。七个已审阅 ID 的名称由插件维护，不随不可信远端名称改变。具体能力与内容等级仍以已校验元数据和实际服务为准。

## 可选的真实任务

这一步需要使用者明确同意按量计费，并在同一原生 AskDodo 设置中配置自己的专用 Key。不要把 Key 写入提示词、项目或演示材料。用空白会话与无敏感内容的小项目；保留 DSH 原有工具与权限审批。

编程提示词示例：

> 阅读当前小项目，说明空列表为什么失败。先给修改建议；我确认后，只修已有业务文件，运行项目现有演示命令并展示差异。不要新增测试或改动其他文件。

以真实工具回执、命令退出码和文件差异检查结果，不把模型的口头说明当作运行证据。

文案提示词示例：

> 为新品手账写三条不同的中文海报短句，每条不超过十二个汉字。只在对话中回答，不读取或写入文件。

继续同一会话：

> 保留第二条原句，补充两段到店介绍。不要修改文件。

检查第二轮是否保留要求与原始换行。中断时先检查已有输出和项目变化；同一会话的 `/askdodo` 中可显式查看已加载、可核验失败回合的普通文本，不读取推理或工具数据，也不自动续发。

## 停用与卸载

先切回其他提供商，再到 **Plugins** 停用或卸载 AskDodo。核对原 provider 与会话记录仍在。清除示例 Key、卸载包、在官网撤销真实 Key 是独立操作；只处理本次试用所用的凭据。

## 真实界面

以下为 2026-12-31 较早取得的 DSH 0.4.0-rc.2 macOS Desktop 中 AskDodo Models 0.2.1 原生界面，由未配置真实 AskDodo API Key 的独立演示实例取得并人工检查。图片不含账号、凭据或私人路径，该截图实例未发送真实推理请求。后续真实任务使用另一独立实例，详见[对应记录](compatibility.md#desktop原生真实任务)。

### 安装并启用

插件页显示 0.2.1，组件状态为 Running。

![DSH Desktop 插件页中的 AskDodo Models 0.2.1 与 Running 状态](images/desktop-install.jpg)

### 原生模型搜索

原生选择器搜索 Abliterated，显示 AskDodo 候选。此次核对还确认完整列表七项、Full 六项、Limited 一项，能选 GLM 并手动切换 Kimi；这些数量对应本次目录快照，不是未来目录的保证。

![原生模型选择器中搜索 Abliterated 后的五个 AskDodo 候选](images/desktop-models.jpg)

### 本地状态诊断

`/askdodo status` 打开原生弹窗，显示 current、7/7 与匿名元数据刷新状态。这里没有验证示例 Key 是否有效。

![AskDodo Models 原生状态弹窗显示 current 和 7/7](images/desktop-status.jpg)

这次早期界面演示还核对了示例值保存和重启后七项保留。另一独立 DSH 的直连流式验证，以及后续 Desktop 的真实任务，都不由这些截图证明；具体范围和临时输出限制见[兼容性记录](compatibility.md)。

相关材料：[使用说明](../README.zh.md) · [兼容性与 Desktop 验收](compatibility.md) · [安全审查](security-review.md) · [本地打包与恢复](packaging.md) · [目录条目草稿](marketplace.md)。
