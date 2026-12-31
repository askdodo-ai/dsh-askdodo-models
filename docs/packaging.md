# 本地包构建与维护

AskDodo Models 当前使用本地 `.tgz` 交付。兼容目标为 **DSH 0.4.0-rc.2**；CLI 构建环境需要 Node.js `^24.22.3 || >=26.13.1`，官方 SDK peer 版本为 `0.4.0-rc.2`。Desktop 使用该应用自带的运行时和插件管理命令。

## 构建和检查包

在可信的源码目录、符合版本要求的 Node.js 环境运行：

```sh
npm install --ignore-scripts
npm run build
npm run check
npm pack --dry-run
mkdir -p dist
npm pack --pack-destination dist
```

`build` 生成 provider patch 和原生诊断客户端；`check` 核对生成物与源码。`pack` 只生成本地包，不发布。以当前 `package.json` 版本决定文件名，例如 `dist/dsh-askdodo-0.2.2.tgz`。不要用文件名代替实际包版本核对。

检查 tarball 清单和摘要：

```sh
tar -tzf dist/dsh-askdodo-0.2.2.tgz
tar -xOzf dist/dsh-askdodo-0.2.2.tgz package/package.json
shasum -a 256 dist/dsh-askdodo-0.2.2.tgz
```

确认包含 manifest、`cordis.patch.yml`、目录快照、`src/`、预构建的 `lib/client.js`、locale 和两版 README，以及 manifest 声明的其他交付文件。包内不得出现密钥、凭据文件、个人路径、日志或开发环境配置。随包 README 应能独立完成安装与恢复；仓库演示和维护文档不能成为包内安装的必需依赖。

## 安装到正确的 profile

首选 [GUI 安装演示](demo.md)。本地路径必须属于运行 DSH 的那台主机。CLI 可在新建的 Web 试用 profile 中安装；第一条仅适用于尚不存在的 profile：

```sh
dsh --profile askdodo-lab --from-default-profile web --dump-config > /dev/null
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.2.2.tgz
dsh --profile askdodo-lab
```

Desktop 的 `desktop` profile 由 Electron 管理。先完整退出试用应用，再用**同一 Desktop 安装自带的**命令管理它。macOS 的通常路径为：

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add /absolute/path/dsh-askdodo-0.2.2.tgz
```

重启同一 Desktop 后核对实际安装版本、插件 Running 状态、原生模型列表和诊断界面。普通 npm CLI 不能代管 Desktop profile；也不能通过放宽 engine 或 peer 限制来替代兼容性验证。官方行为见 [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/README.md) 与 [Desktop 内置命令说明](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/desktop/README.md#bundled-command-runtime)。

0.2.1 已在该版 macOS Desktop 核对本地安装、启用、示例值保存、重启、搜索与切换，以及 `/askdodo status`。已安装包的全部十六个文件与对应 tarball 一致；真实界面见[演示截图](demo.md#真实界面)。示例值与可见列表不代表认证或付费推理成功。

上述截图属于 2026-12-31 较早的无真实 Key 界面阶段。同日后续对 SHA-256 以 `a297238b` 开头的最终包进行了七款服务层直连和另一独立 Desktop 的真实任务；完整摘要、人工引导与临时次数/输出限制见 [compatibility.md](compatibility.md)。这些历史证据对应 0.2.1，不代表 0.2.2 已重复完成真实请求验收。此前的 0.2.2 诊断修复包已通过单独构建检查，并由 DSH 0.4.0-rc.2 Desktop 内置 CLI 在全新空 profile 完成无 Key 安装。当时十六个安装文件与该 tarball 和对应源码逐字一致，未再次发送付费请求。这是该修复包的历史验收记录。

本次文档更新保持版本 0.2.2，另将唯一的 `docs/images/desktop-models.jpg` 加入 `files`，供随包 README 显示原生选择器截图。新清单包含这张图。文件数和摘要以本次 `pack` 输出为准，并与实际安装文件核对。

包已包含运行文件，没有生产依赖下载或构建脚本；SDK 由兼容的 DSH 提供。离线安装仍要求主机的包管理器可用。第一次下载包管理器本身、或主机其他插件的依赖问题，要与此 tarball 分开处理。受限环境下为 pnpm 设置专用可写缓存、store 和绝对 `XDG_RUNTIME_DIR`，不要改用户的全局 store 或放开整个文件系统。pnpm 的独立锁目录行为见[官方记录](https://github.com/pnpm/pnpm/issues/16390)。

## 升级、核对和恢复

升级保留 provider `askdodo-models`、row `askdodo-models-provider` 和凭据引用 `ASKDODO_MODELS_API_KEY`。先记录当前包摘要与 profile，保留可恢复的旧 tarball；凭据备份由其拥有者在本地管理，不能进入仓库或安装包。

需要替换本地版本时，先退出对应试用实例，再卸载旧包并安装明确的本地新包：

```sh
dsh plugin --profile askdodo-lab remove dsh-askdodo
dsh plugin --profile askdodo-lab add /absolute/path/dsh-askdodo-0.2.2.tgz
```

Desktop 同样使用其自带命令。重新启动后核对包版本和文件内容，不能只信同名 `.tgz`、相同版本号或缓存命中提示。开发中若重打同一版本，使用新的本地文件路径，并比较已安装文件与实际 tarball；对外交付应使用清晰的版本与摘要。

安装失败时先保留主机给出的错误与脱敏日志，确认 profile 的 manifest、lockfile、原 provider 和凭据未被意外改写。纠正缺失文件、权限或兼容版本后再试；需要回退时安装原来那份已核对的 tarball。启动失败与包下载成功是不同结果，不要把安装成功等同于运行成功，也不要为恢复重复发送模型任务。

卸载前在原生选择器切回其他模型。卸载、清除本地 Key 和在 AskDodo 撤销 Key 是独立操作；保留其他 provider 与会话记录。完整说明见 [README](../README.zh.md)。

## 未来公开分发

当前 manifest 为 `private: true`、`UNLICENSED`。公开或发布前，由维护者确认分发授权、许可、npm 包名或 scope 的控制权、发布身份和版本；补齐准确的 repository、主页、问题反馈、兼容版本、入口、files 与使用说明，并重新检查最终 tarball。

推送私有 GitHub 仓库不会自动取得 npm、GitHub Release 或第三方目录的公开分发授权。取得明确批准后再另行安排发布；本文只提供本地构建、安装和恢复步骤。目录条目草稿见 [marketplace.md](marketplace.md)。
