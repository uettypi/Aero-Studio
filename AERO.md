# Aero Studio 1.7.0 · Windows / Linux x64

这是基于 [Cherry Studio 社区版 v1.7.0](https://github.com/CherryHQ/cherry-studio/tree/v1.7.0) 的非官方修改版。上游提交为 `4620b71aee8031ea6a8813c4fcf5b26376289c70`，原项目及其贡献者保留各自的版权。修改日期为 2026-12-13 至 2026-12-14。

## 使用

本地构建未签名，不会从 Cherry Studio 更新渠道下载安装包。两版均不自动读取或迁移原版聊天、密钥和设置。保留旧版时，请将两个应用放在不同的目录。

### Windows x64

将整个 Windows 压缩包解压到独立目录，运行 `Aero Studio.exe`。请保留同目录的 DLL、资源和语言包。默认用户目录为 `%APPDATA%\Aero Studio`。辅助工具和数据位置配置使用 `%USERPROFILE%\.aerostudio`。

### Linux x64

在 Ubuntu 24.04 上推荐使用 Debian 安装包。在下载目录运行以下命令，安装后从应用菜单或终端启动。

```bash
sudo apt install ./Aero-Studio-1.7.0-linux-amd64.deb
aero-studio
```

已有 GTK 3、NSS、ALSA、GBM 等桌面库的 Linux x64 系统也可以将压缩包解压到用户目录。以普通用户运行程序，保留原有文件权限和目录结构。

```bash
tar -xzf Aero-Studio-1.7.0-linux-x64.tar.gz -C "$HOME"
"$HOME/Aero-Studio-1.7.0-linux-x64/aero-studio"
```

- 默认用户数据位于 `~/.config/Aero Studio`。自定义 `XDG_CONFIG_HOME` 时使用该目录下的 `Aero Studio`。辅助工具和数据位置配置使用 `~/.aerostudio`。
- WSL 需要可用的 WSLg 和 Linux 桌面运行库。建议在 Linux 文件系统中解压、构建和启动。中文字体缺失时可安装 `fonts-noto-cjk`。系统限制用户命名空间时，优先使用带 AppArmor 配置的安装包。
- 默认点击关闭按钮退出。桌面环境支持系统托盘时，可在设置中开启关闭后最小化至托盘。Linux 暂不提供系统级划词助手及 Windows/macOS 系统 OCR。

### 界面与服务

- 标题栏下方可以切换模型、新建话题。欢迎页的快捷按钮将提示语插入当前草稿，发送前可以修改。
- 左下角可切换浅色、深色和跟随系统。设置中可以将导航栏移到顶部。
- 真实模型、智能体、MCP、绘图、代码工具等功能仍需用户自行选择服务、配置权限或安装对应运行时。使用旧版备份前请先另留副本。
- 安装包没有捆绑第三方模型、用户密钥或示例聊天记录。

## 修改内容

- 重新接入 1.7.0 的 React 19 聊天组件、输入工具、话题与智能体会话、标签栏和启动台。新增玻璃标题栏、立体按钮、风景欢迎页、聊天气泡和深色主题。欢迎页支持 10 种语言。
- 调整助手库、绘图、翻译、小程序、知识库、文件、笔记、代码工具、模型服务、MCP、记忆和其他设置页。适配快速助手、划词和调用链窗口。
- 使用独立的 Windows 应用标识、数据目录和托盘图标，禁用上游自动更新和协议注册。使用 Electron 的 `query-session-end` 通知原有保存逻辑，无需单独编译关机钩子。
- Linux 版复用玻璃标题栏、侧栏、顶部标签页和快速助手，另配桌面启动项、图标、字体回退和独立数据目录。保留系统原有的 `cherrystudio://` 协议处理程序。
- 源码中的 `src/renderer/src/aero/` 包含界面样式、图标和壁纸。`docs/aero/` 保存风景原图与生成提示。未复制 Windows 系统图标或壁纸。

## 从对应源码构建

在目标平台使用 Node.js 22 或更高版本。在源码根目录执行命令，首次安装需要联网下载依赖、Electron 和打包工具。两个平台各自安装依赖，不要共用 `node_modules`。

### Windows 构建

```powershell
node .yarn/releases/yarn-4.9.1.cjs install --immutable --mode=skip-build
node node_modules/electron/install.js
Push-Location node_modules/registry-js
node ../prebuild-install/bin.js -r napi -t 3
Pop-Location
npm run build:aero
```

生成目录为 `dist/win-unpacked`。

### Linux 构建

在 Ubuntu 24.04 x86_64 下使用 Linux 版 Node.js 和 npm，在用户可写目录运行以下命令。

```bash
node .yarn/releases/yarn-4.9.1.cjs install --immutable --mode=skip-build
node node_modules/electron/install.js
node .yarn/releases/yarn-4.9.1.cjs build:aero:linux
```

在 `dist/` 下生成 `.deb`、`.tar.gz` 和可直接运行的 `linux-unpacked/aero-studio`。两个平台的构建均使用 `electron-builder.aero.cjs`。运行 `node .yarn/releases/yarn-4.9.1.cjs build:check` 执行静态检查和单元测试。

## 许可和再分发

本修改版沿用 GNU Affero General Public License v3.0。完整文本见源码的 [LICENSE](./LICENSE) 或程序目录的 `LICENSE-AGPL-3.0.txt`。软件按许可证提供，不附带担保。第三方组件、标识和商标的权利归各自权利人所有。

分发构建时，请在同一下载位置免费提供该构建对应的完整源码，保留版权、许可、修改说明与构建文件。最初的 Windows 发布标签不含后续 Linux 修改。如果继续修改并提供远程交互服务，请按 AGPL 第 13 条向远程用户显著提供相应源码获取方式。上游仓库只包含原版代码。
