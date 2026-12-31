# 插件目录投稿草稿

这是 AskDodo Models 的投稿准备材料，尚未投稿，也不表示已收录。当前交付方式是本地 `.tgz`；仓库推送、公开仓库、发布包和向第三方投稿分别需要相应授权。操作演示见 [demo.md](demo.md)，本地包交付见 [packaging.md](packaging.md)。

## 待满足的条件

对照 [awesome-dsh-plugin 当前贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)，在实际投稿当天重新核对：

- 仓库经授权公开、可匿名访问，创建已满一天，代码可用且持续维护，并有 `dsh-plugin` topic。
- `package.json` 的 `dsh.bundle.patch` 指向有效 patch；只有 `dsh.client` 不足以安装。
- 说明与代码一致，分类使用 `model`，不承诺未经验证的模型、平台或安全效果。
- 本地包、安装说明和实际兼容版本一致；若无法从源码安装，先取得分发授权并准备符合目录规则的 GitHub Release `.tgz`。

当前 `private: true`、`UNLICENSED` 不是公开分发许可。公开范围、使用与分发授权、维护者身份以及实际仓库地址都确认后，才决定是否公开或投稿。此文档不触发这些动作。

## 待提交的单一条目

确认仓库身份确为 `askdodo-ai/dsh-askdodo` 后，候选文件路径是：

```text
data/plugins/askdodo-ai__dsh-askdodo.yml
```

以下仅为草稿，不要把本文件或注释当作条目提交：

```yaml
url: https://github.com/askdodo-ai/dsh-askdodo
name: askdodo-ai/dsh-askdodo
category: model
description:
  en: 'Adds AskDodo chat models to the native DeepSeek Harness model picker.'
  zh: '将 AskDodo 聊天模型接入 DeepSeek Harness 原生模型选择器。'
```

投稿只改自己的 YAML 条目，不手改目录生成的 README。`icon` 可省略；如以后添加，须为 GitHub 托管的位图。`tarball` 仅在已获批准并确有 GitHub Release 附件时填写实际 HTTPS `.tgz` 链接。带版本文件名应固定到对应 tag，不能把未来或尚不存在的地址写成可下载来源。以上字段与路径规则依据同一份[贡献指南](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin/blob/main/contributing.md)，核对日期为 2026-12-31。

## 截图与演示材料

当前条目格式没有必填截图字段；本项目可用真实界面图帮助读者理解安装、选型与诊断。建议准备三张图：

| 图 | 应展示 | 不应出现 |
| --- | --- | --- |
| 安装 | 包名、版本、启用后的插件状态 | 个人路径、账号、其他项目 |
| 模型 | AskDodo 分组及原生搜索、选型 | 凭据内容、私人会话 |
| 状态 | `/askdodo status` 的普通诊断界面 | 推理、工具原文、真实用量或内部记录 |

只使用无真实凭据的独立演示实例。先人工查看完整画面并确认脱敏，再加入 `docs/images/`；不能安全取得时保留文字演示，不制作假截图。不把模型图片、设计稿或模拟界面标成真实运行结果。

## 投稿前最后一遍

由拥有公开与投稿权限的人确认最终 YAML、仓库和下载链接、演示材料与授权范围。核查该目录是否已有同一插件条目；完成其当前校验后再决定是否提出 PR。本地校验通过也不代表维护者已接受或完成安全审查。本文不创建 PR、提交评论或执行发布。
