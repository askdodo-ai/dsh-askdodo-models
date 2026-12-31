# AskDodo Models：插件目录介绍草稿

在 DeepSeek Harness 原生模型选择器中选 Abliterated（破甲）模型，改代码、运行命令和写文案。安装并启用后，到「设置 → 模型 → AskDodo」填入 [AskDodo API Key](https://askdodo.com/askdodo-api/keys/)，无需安装 AskDodo CLI。

当前为私有仓库与本地 `.tgz` 预览，尚未公开发布或收录。本页提供未来投稿文案。现在可按 [README 安装](../README.zh.md)，或查看[原生界面演示](demo.md)。模型使用 DSH 原有工具与权限。Abliterated 是目录名称标签，不承诺所有请求都会被接受。

## 卡片短句

标题保持 **AskDodo Models**。卡片用纯文本展示用途与配置入口。

**中文**：在 DSH 原生选择器中选 Abliterated（破甲）模型，改代码、跑命令、写文案。到「设置 → 模型 → AskDodo」填写 API Key，无需 AskDodo CLI。

**English**: Choose Abliterated models in DSH's native picker to edit code, run commands and write copy. Add your API key in Settings → Models → AskDodo. No AskDodo CLI required.

## 社区目录条目草稿

未来向 model 分类提交一个条目：

```text
data/plugins/askdodo-ai__dsh-askdodo.yml
```

```yaml
url: https://github.com/askdodo-ai/dsh-askdodo
name: askdodo-ai/dsh-askdodo
category: model
description:
  en: 'Choose AskDodo Abliterated models in the native DeepSeek Harness picker to edit code, run commands and write copy.'
  zh: '在 DeepSeek Harness 原生模型选择器中选 AskDodo Abliterated（破甲）模型，改代码、运行命令和写文案。'
```

两种语言各用一句话，英文以句点结尾。版本号和模型数量由 README 维护。

## 截图与演示

首图优先展示[原生模型选择器](images/desktop-models.jpg)，让用户先看清在哪里选模型。现有截图来自 0.2.1 独立演示实例。0.2.2 的验证范围另见[兼容性记录](compatibility.md)。

| 图 | 展示内容 | 脱敏要求 |
| --- | --- | --- |
| [模型](images/desktop-models.jpg) | AskDodo 分组与原生搜索、选型 | 不含凭据、私人会话或其他项目 |
| [安装](images/desktop-install.jpg) | 包名、版本和启用状态 | 不含个人路径或账号 |
| [状态](images/desktop-status.jpg) | `/askdodo status` 的可选本地诊断 | 不含推理或工具原文、真实用量和内部记录 |

只有模型选择器截图随包交付，用于 README 的相对图片。其余图保留在仓库演示中。更新截图时使用未配置真实 AskDodo Key 的独立实例，标注界面版本并人工检查脱敏。

## 维护者：投稿与分发条件

投稿当天重读 [Awesome DSH Plugin 贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)。仓库需经授权公开、可匿名审核、创建满一天，并包含真实可用代码与 `dsh-plugin` topic。安装入口需有有效的 `dsh.bundle.patch`，`dsh.client` 本身不构成可安装组合包。提交单一 YAML 条目，目录 README 由其生成流程维护。

**npm 可选。** [Awesome 目录规则](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)说明发布与否不影响收录。没有 npm 包也可采用 GitHub 来源。若仓库不能从源码安装，需提供可下载的 GitHub Release `.tgz`，用可选 `tarball` 字段指向它。带版本的附件名固定到对应 tag，并在投稿时核对下载可用性。

**私有标记与目录规则分开核对。** [DSH 参考索引生成器](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/plugin-market.zh.md#用参考生成器生成索引)会跳过 Git 仓库中声明 `private: true` 的组合包。公开仓库本身不能解除该标记。[npm 也会拒绝发布 `private: true` 的包](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/#private)。这是 DSH 参考生成器的规则。社区目录按各自流程审核，npm 仍是可选渠道。

当前清单保留 `private: true`、`UNLICENSED`、包名和兼容范围。公开分发前由维护者确认许可、仓库可见性、包清单和实际渠道。本地打包说明见 [packaging.md](packaging.md)。可选 `icon` 使用符合规则的 GitHub 位图。收录不代表安全背书。规则核对日期：2026-12-31。
