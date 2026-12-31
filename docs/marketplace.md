# 插件目录投稿草稿

AskDodo Models 的仓库是 [askdodo-ai/dsh-askdodo](https://github.com/askdodo-ai/dsh-askdodo)，当前为私有仓库与本地 `.tgz` 预览，尚未收录。操作演示见 [demo.md](demo.md)，本地包交付见 [packaging.md](packaging.md)。

## 待满足的条件

对照 [awesome-dsh-plugin 当前贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)，在实际投稿当天重新核对：

- 仓库经授权公开、可匿名访问，创建已满一天，代码可用且持续维护，并有 `dsh-plugin` topic。
- `package.json` 的 `dsh.bundle.patch` 指向有效 patch；只有 `dsh.client` 不足以安装。
- 说明与代码一致，分类使用 `model`，不承诺未经验证的模型、平台或安全效果。
- 本地包、安装说明和实际兼容版本一致；若无法从源码安装，先取得分发授权并准备符合目录规则的 GitHub Release `.tgz`。

公开与分发授权明确后再安排投稿。当前 `private: true`、`UNLICENSED` 仍需在公开交付前由维护者确认。

## 待提交的单一条目

条目文件路径：

```text
data/plugins/askdodo-ai__dsh-askdodo.yml
```

候选 YAML：

```yaml
url: https://github.com/askdodo-ai/dsh-askdodo
name: askdodo-ai/dsh-askdodo
category: model
description:
  en: 'Adds AskDodo chat models to the native DeepSeek Harness model picker.'
  zh: '将 AskDodo 聊天模型接入 DeepSeek Harness 原生模型选择器。'
```

只维护自己的 YAML 条目，目录 README 由其生成流程维护。可选 `icon` 使用 GitHub 托管的位图；可选 `tarball` 使用实际可下载的 GitHub Release HTTPS `.tgz`。带版本文件名固定到对应 tag。以上字段与路径规则依据同一份[贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)，核对日期为 2026-12-31。

## 截图与演示材料

当前条目格式没有必填截图字段；本项目已准备经人工检查的真实 Desktop 界面图，完整步骤见[界面演示](demo.md#真实界面)：

| 图 | 应展示 | 不应出现 |
| --- | --- | --- |
| [安装](images/desktop-install.jpg) | 包名、版本、启用后的插件状态 | 个人路径、账号、其他项目 |
| [模型](images/desktop-models.jpg) | AskDodo 分组及原生搜索、选型 | 凭据内容、私人会话 |
| [状态](images/desktop-status.jpg) | `/askdodo status` 的普通诊断界面 | 推理、工具原文、真实用量或内部记录 |

更新图片时仍使用未配置真实 AskDodo API Key 的独立演示实例，人工确认脱敏后再替换 `docs/images/`。图片说明须与实际版本相符，不能用设计稿或模拟界面代替真实运行结果。

## 投稿前最后一遍

核对最终 YAML、公开仓库、实际下载链接和演示材料，并检查目录是否已有同一插件条目。通过当前条目校验后交由目录维护者评审；收录不等于安全审查。
