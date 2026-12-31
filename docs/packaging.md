# 构建、本地安装与发布准备

分发版本为 **0.3.0**，采用 [MIT 许可](../LICENSE)。兼容目标为 **DSH 0.4.0-rc.2**，Node.js 要求 `^24.22.3 || >=26.13.1`，SDK peer 固定为 `0.4.0-rc.2`。首选固定的 [v0.3.0 Release tgz](https://github.com/askdodo-ai/dsh-askdodo-models/releases/download/v0.3.0/dsh-askdodo-models-0.3.0.tgz)，核对 Release 页摘要后本地安装。附件暂不可用时可从源码构建。市场接收状态另行核对。

官方 registry 确认版本可用后，可在原生 Add plugin 或 DSH CLI 使用 `dsh-askdodo-models@0.3.0`。宿主 pnpm 可能实施最短发布时间策略，固定版本仍受该策略约束。等待主机提示的时间，或选用已核对摘要的本地 Release 文件，不降低全局安全设置。

## 构建与检查

首次获取源码可匿名运行：

```sh
git clone https://github.com/askdodo-ai/dsh-askdodo-models.git
cd dsh-askdodo-models
```

已有源码时跳过克隆，进入仓库根目录运行：

```sh
npm run build
npm run check
npm pack --dry-run --ignore-scripts
mkdir -p dist
npm pack --ignore-scripts --pack-destination dist
printf '%s/dist/dsh-askdodo-models-0.3.0.tgz\n' "$PWD"
```

构建使用 Node 内置能力，无需先安装依赖。只有开发宿主集成时，才单独使用 `npm install --ignore-scripts` 解析 SDK 开发 peer。`build` 生成 provider patch 和原生诊断客户端，`check` 核对生成物与源码。`pack` 只生成本地文件，不发布。

候选包为 `dist/dsh-askdodo-models-0.3.0.tgz`。核对实际清单与摘要：

```sh
tar -tzf dist/dsh-askdodo-models-0.3.0.tgz
tar -xOzf dist/dsh-askdodo-models-0.3.0.tgz package/package.json
shasum -a 256 dist/dsh-askdodo-models-0.3.0.tgz
```

确认包含 manifest、provider patch、目录快照、源码、预构建客户端、locale、两版 README、LICENSE、CONTRIBUTING.md、SECURITY.md、CHANGELOG.md、原生选择器截图与包图标。不得包含 Key、凭据文件、环境变量文件、个人路径、日志或开发缓存。文件数和摘要以该次实际输出为准，不根据旧包数量推断。

插件图标通过正式根字段 `icon: ./docs/images/askdodo-models.png` 注册，必须留在包内，PNG 原始体积不得超过 DSH 的 256 KiB 限制。`docs/images/desktop-models.jpg` 用于两版 README 的相对图片。`docs/images/social-preview.png` 是仓库社交预览素材，不进入运行包，也不会因提交文件而自动成为 GitHub 设置。

## 安装到正确的 profile

首选 [GUI 安装步骤](demo.md)。本地路径必须属于运行 DSH 的那台主机，且应安装到实际启动的 profile。Desktop 与 Web 的 profile 不可混为一份。

独立 Web 试用的 CLI 备选如下。第一条只用于尚不存在的同名 profile，已有时跳过：

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-models-0.3.0.tgz
dsh --profile askdodo-lab
```

Desktop 使用同一官方应用自带的命令。先完整退出目标实例，macOS 的常见入口为：

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add /absolute/path/dsh-askdodo-models-0.3.0.tgz
```

替换示例路径后，重启同一 Desktop，检查实际版本、Running、原生模型列表、图标与本地诊断。不要通过放宽 engine/peer 约束替代兼容性验证。官方说明见 [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/README.md) 和 [Desktop 内置命令](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md#bundled-command-runtime)。

包内已带运行文件，SDK 和共享浏览器模块由兼容宿主提供。离线安装仍需要主机的包管理器可用。其首次下载或其他插件的依赖问题应另行排查，不为此改用户全局 store 或放开整个文件系统。

## 旧包首次更名替换：不可并装

旧 `dsh-askdodo` 仓库保留为私有归档。当前仓库、包和候选文件名均为 `dsh-askdodo-models`，不是旧包的同名升级。显示品牌仍是 AskDodo Models，操作前需核对详情中的技术包名。

先选回其他提供商的模型，记录目标 profile、旧包版本和摘要，保留旧 tarball，再退出目标实例。新旧包共用 provider `askdodo-models`、配置项标识 `askdodo-models-provider` 和凭据引用 `ASKDODO_MODELS_API_KEY`，因此必须先卸载旧技术包名，不能并装或同时启用。

以下示意同一个独立 Web profile。Desktop 应改用该 Desktop 自带命令及实际 profile：

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-models-0.3.0.tgz
```

重启同一 profile，重新核对技术包名、Running、Models → AskDodo、Key 配置、型号选择及历史会话。引用保持不变不代表一定自动迁移成功，不自动复制凭据或改其他 profile。

如需回退，先卸载 `dsh-askdodo-models`，再在同一 profile 安装保留的旧 tarball，重新检查设置。不要把旧包与新包同时放入 bundle 层，也不要为迁移把 Key 写进项目文件。凭据备份由拥有者在本地管理，不进入仓库或包。

## 更名之后：新包同名升级与恢复

已经使用 `dsh-askdodo-models` 时，后续同名版本替换才使用下面的移除命令。先切回其他模型、记录包摘要并退出目标实例：

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo-models
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-models-0.3.0.tgz
```

Desktop 同样使用其自带命令。启动后比较已安装内容与实际 tarball，不能只信文件名、同一版本号或缓存命中。对外交付使用清晰的版本与摘要。

安装失败时保留脱敏错误，核对 profile manifest、lockfile、原提供商和凭据未被意外改写。修正文件、权限或兼容问题后再试，必要时安装已核对的旧包。不要为了恢复反复发送模型任务。卸载前先选回其他模型；卸载、清除本地 Key 和远端撤销是不同动作。

## 历史证据

真实七款矩阵和 Desktop 任务属于历史旧包 `dsh-askdodo@0.2.1`。旧包 0.2.2 有本地 503 分类复核和全新 profile 无 Key 安装记录，随后文档包还核对了双语正文与相对截图。它们不等于新包 `dsh-askdodo-models@0.3.0` 已重做真实请求。完整版本边界见 [compatibility.md](compatibility.md)，截图与旧包摘要保留实际归属。

## 发布前清单

- [ ] 核对仓库/包 `dsh-askdodo-models`、0.3.0 日期化变更、MIT 许可、正式图标字段与 DSH 精确兼容范围。对 tarball 记录摘要并检查白名单、生成身份和隐私。
- [ ] 在全新 profile 安装候选包，核对中英文详情、图标、截图、Running、原生模型和卸载恢复。付费调用只在另行明确授权后进行，记录其真实版本。
- [ ] 核对仓库、homepage、issues、包名控制权和发布身份。清单已移除 `private: true` 并设置官方公共 `publishConfig.registry`。保持 scripts 只有显式开发命令，不添加 install/publish 生命周期。
- [ ] 在 GitHub 实际页面核对 Social Preview，并从未登录的分享视角检查显示。按[官方说明](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview)及页面条件处理上传，不把提交 `social-preview.png` 文件当成设置已经生效。
- [ ] 按维护者授权的顺序执行发布，将 tag、源码、Release 附件、npm 精确版本和摘要对应起来。每一步回读实际结果后再推进，不因本地打包成功推断已经上线。
- [ ] 投稿前按当日社区规则复核目录草稿。合并、索引可见与实际安装分别确认，不把草稿或许可视为收录结果。

本仓库没有自动发布流程。发布由维护者显式执行，本地 build/pack 不发布任何内容。目录文案与固定 tag 图标、tarball 字段见 [marketplace.md](marketplace.md)。
