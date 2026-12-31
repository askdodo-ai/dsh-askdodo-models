# AskDodo Models：目录介绍与投稿材料

在 DeepSeek Harness 原生模型选择器中选 Abliterated（破甲）模型，改代码、运行命令和写文案。安装并启用后，到「设置 → 模型 → AskDodo」填写 [AskDodo API Key](https://askdodo.com/askdodo-api/keys/)，无需安装 AskDodo CLI。

当前版本为 **0.3.0，MIT**。分发文件为固定的 [v0.3.0 Release tgz](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)，源码可从 [GitHub 仓库](https://github.com/askdodo-ai/dsh-askdodo-models)获取。本页是投稿材料，不声称市场已收录。提交前需分别确认 Release 附件、tag 图标和 npm 精确版本的实际可用性。安装步骤见 [README](../README.zh.md)，操作与实测边界见 [demo.md](demo.md) 和 [compatibility.md](compatibility.md)。

活跃仓库与包均为 `dsh-askdodo-models`。旧 `dsh-askdodo` 保留私有归档，不使用其 URL 或包名作为新投稿入口，也不建议两包并装。

## 卡片短句

标题保持 **AskDodo Models**，包名保持 `dsh-askdodo-models`。DSH 卡片描述是纯文本，不依赖 Markdown 排版。

**中文**：在 DSH 原生选择器中选 Abliterated（破甲）模型，改代码、跑命令、写文案。到「设置 → 模型 → AskDodo」填写 API Key，无需 AskDodo CLI。

**English**: Choose Abliterated models in DSH's native picker to edit code, run commands and write copy. Add your API key in Settings → Models → AskDodo. No AskDodo CLI required.

具体型号和版本由 README 维护。Abliterated、Full 和 Limited 不保证任何请求都会被接受，也不构成零留存或安全承诺。

## 社区目录条目草稿

候选文件为 `data/plugins/askdodo-ai__dsh-askdodo-models.yml`：

```yaml
url: https://github.com/askdodo-ai/dsh-askdodo-models
name: askdodo-ai/dsh-askdodo-models
category: model
icon: https://raw.githubusercontent.com/askdodo-ai/dsh-askdodo-models/v0.3.0/docs/images/askdodo-models.png
tarball: https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz
description:
  en: 'Choose AskDodo Abliterated models in the native DeepSeek Harness picker to edit code, run commands and write copy.'
  zh: '在 DeepSeek Harness 原生模型选择器中选 AskDodo Abliterated（破甲）模型，改代码、运行命令和写文案。'
```

上述 `icon` 与 `tarball` 已按目录字段规则准备，固定到 v0.3.0，不使用会漂移的 latest 链接。只有 tag 图标和实际附件都可匿名读取时才提交。再核对当日 [Awesome DSH Plugin 贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md) 的仓库可审核性、存续时间、topic、schema 和可安装实现要求。只提交目录要求的条目文件，不手改生成 README。投稿、合并与索引可见性分别记录，不能由此草稿推断已收录。

## 图标、截图与社交素材

| 素材 | 用途与状态 |
| --- | --- |
| [askdodo-models.png](images/askdodo-models.png) | 插件品牌图标。通过 package.json 的正式根字段 `icon` 使用，并纳入包。目录条目使用上方固定 tag 的 raw PNG。 |
| [desktop-models.jpg](images/desktop-models.jpg) | README 首图，展示原生搜索与选型，来自 0.2.1。随包交付。 |
| [desktop-install.jpg](images/desktop-install.jpg) | 仓库演示中的历史安装界面，不代表当前版本已经发布。 |
| [desktop-status.jpg](images/desktop-status.jpg) | 可选本地诊断示意，不证明 Key 有效或付费推理成功。 |
| [social-preview.png](images/social-preview.png) | GitHub 社交预览素材。应在 GitHub 实际设置与未登录分享视角核对，不从文件已提交推断配置已完成。 |

品牌图不替代原生界面截图。截图使用独立实例，标注实际版本并人工排除凭据、账号、私人会话、路径、推理与工具原文。GitHub 社交预览需要单独设置，见 [packaging.md 的发布清单](packaging.md#发布前清单)。

仓库根的 `screenshots.json` 仅列原生模型选择器和本地状态两张截图，不包含显示旧技术包名的安装截图。它不进入运行包。两张图的实际界面版本仍为 0.2.1，不改称 0.3.0 新截图。

## 分发与索引

npm 是可选分发渠道。registry 中的精确版本可用后，使用 `dsh-askdodo-models@0.3.0`，不省略版本。宿主 pnpm 可能暂缓安装刚发布的版本，按其等待策略或选用已核对摘要的 Release 文件，不关闭安全检查。Release 附件、源码、版本与摘要应一致。

DSH 参考索引与社区目录需分别核对。0.3.0 分发清单已移除 `private: true`，显式指向官方公共 registry，未增加发布生命周期。该清单状态不是目录已接收的证明。按[参考索引规则](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md#用参考生成器生成索引)和社区流程分别核对实际结果。

收录不代表安全背书。准备流程见 [packaging.md](packaging.md)，贡献方式见 [CONTRIBUTING.md](../CONTRIBUTING.md)。
