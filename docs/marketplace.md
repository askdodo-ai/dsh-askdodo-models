# AskDodo Models：目录介绍与投稿材料

在 DeepSeek Harness 原生模型选择器中选 Abliterated（破甲）模型，改代码、运行命令和写文案。安装并启用后，到「设置 → 模型 → AskDodo」填写 [AskDodo API Key](https://askdodo.com/askdodo-api/keys/)，无需安装 AskDodo CLI。

当前源码为 **0.3.0 — Unreleased，MIT**，可从 [GitHub 仓库](https://github.com/askdodo-ai/dsh-askdodo-models)获取并本地构建。本页是可供维护者审核的投稿材料，不代表已有公开二进制、npm、Release 或市场收录。安装步骤见 [README](../README.zh.md)，操作与实测边界见 [demo.md](demo.md) 和 [compatibility.md](compatibility.md)。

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
description:
  en: 'Choose AskDodo Abliterated models in the native DeepSeek Harness picker to edit code, run commands and write copy.'
  zh: '在 DeepSeek Harness 原生模型选择器中选 AskDodo Abliterated（破甲）模型，改代码、运行命令和写文案。'
```

提交前核对当日 [Awesome DSH Plugin 贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md) 的仓库可审核性、存续时间、topic、schema 和可安装实现要求。只提交目录要求的条目文件，不手改生成 README。当前草稿没有提交。

## 图标、截图与社交素材

| 素材 | 用途与状态 |
| --- | --- |
| [askdodo-models.png](images/askdodo-models.png) | 插件品牌图标。通过 package.json 的正式根字段 `icon` 使用，并纳入本地包。未来社区条目如支持图标，应按其 schema 使用实际可访问的图片 URL。 |
| [desktop-models.jpg](images/desktop-models.jpg) | README 首图，展示原生搜索与选型，来自 0.2.1。随包交付。 |
| [desktop-install.jpg](images/desktop-install.jpg) | 仓库演示中的历史安装界面，不代表当前版本已经发布。 |
| [desktop-status.jpg](images/desktop-status.jpg) | 可选本地诊断示意，不证明 Key 有效或付费推理成功。 |
| [social-preview.png](images/social-preview.png) | GitHub 社交预览素材。应在 GitHub 实际设置与未登录分享视角核对，不从文件已提交推断配置已完成。 |

品牌图不替代原生界面截图。截图使用独立实例，标注实际版本并人工排除凭据、账号、私人会话、路径、推理与工具原文。GitHub 社交预览需要单独设置，见 [packaging.md 的发布清单](packaging.md#发布前清单)。

## 分发与索引

npm 是可选分发渠道，不能在尚无已发布包时提供按名称安装命令。未来如采用 GitHub Release，应先有真实可下载的附件，再考虑目录支持的 `tarball` 字段，且版本、源码和摘要应一致。

DSH 参考索引与社区目录需分别核对。[参考索引生成器](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md#用参考生成器生成索引)会跳过声明 `private: true` 的组合包，[npm 也会阻止发布这种包](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#private)。当前保留该开关防误发，并不改变 MIT 许可或 GitHub 源码的可访问性。维护者另行批准后再调整发布标记与分发动作，不通过索引草稿绕过它。

收录不代表安全背书。准备流程见 [packaging.md](packaging.md)，贡献方式见 [CONTRIBUTING.md](../CONTRIBUTING.md)。
