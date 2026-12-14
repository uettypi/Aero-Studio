# Aero Studio 1.7.0 · Windows x64

这是基于 [Cherry Studio 社区版 v1.7.0](https://github.com/CherryHQ/cherry-studio/tree/v1.7.0) 的非官方修改版。上游提交为 `4620b71aee8031ea6a8813c4fcf5b26376289c70`，原项目及其贡献者保留各自的版权。修改日期为 2026-12-13 至 2026-12-14。

## 使用

将整个 Windows 压缩包解压到独立目录，运行 `Aero Studio.exe`。请保留同目录的 DLL、资源和语言包。此本地构建没有数字签名，也不会从 Cherry Studio 更新渠道下载安装包。保留旧版时，请将两个应用放在不同的目录。

- 默认用户目录为 `%APPDATA%\Aero Studio`。辅助工具和数据位置配置使用 `%USERPROFILE%\.aerostudio`。不自动读取或迁移旧版聊天、密钥和设置。
- 标题栏下方可以切换模型、新建话题。欢迎页的快捷按钮将提示语插入当前草稿，发送前可以修改。
- 左下角可切换浅色、深色和跟随系统。设置中可以将导航栏移到顶部。
- 真实模型、智能体、MCP、绘图、代码工具等功能仍需用户自行选择服务、配置权限或安装对应运行时。使用旧版备份前请先另留副本。
- 仅面向 Windows x64。安装包没有捆绑第三方模型、用户密钥或示例聊天记录。

## 修改内容

- 重新接入 1.7.0 的 React 19 聊天组件、输入工具、话题与智能体会话、标签栏和启动台。新增玻璃标题栏、立体按钮、风景欢迎页、聊天气泡和深色主题。欢迎页支持 10 种语言。
- 调整助手库、绘图、翻译、小程序、知识库、文件、笔记、代码工具、模型服务、MCP、记忆和其他设置页。适配快速助手、划词和调用链窗口。
- 使用独立的 Windows 应用标识、数据目录和托盘图标，禁用上游自动更新和协议注册。使用 Electron 的 `query-session-end` 通知原有保存逻辑，无需单独编译关机钩子。
- 源码中的 `src/renderer/src/aero/` 包含界面样式、图标和壁纸。`docs/aero/` 保存风景原图与生成提示。未复制 Windows 系统图标或壁纸。

## 从对应源码构建

使用 Windows x64 和 Node.js 22 或更高版本。在已解压的源码根目录打开 PowerShell，执行下列命令。首次安装需要联网下载依赖、Electron 和打包工具。

```powershell
node .yarn/releases/yarn-4.9.1.cjs install --immutable --mode=skip-build
node node_modules/electron/install.js
Push-Location node_modules/registry-js
node ../prebuild-install/bin.js -r napi -t 3
Pop-Location
npm run build:aero
```

生成目录为 `dist/win-unpacked`。构建入口使用 `electron-builder.aero.cjs`，沿用上游资源目录，并指定独立的程序名称和图标。运行 `node .yarn/releases/yarn-4.9.1.cjs test` 可执行原项目测试套件。

## 许可和再分发

本修改版沿用 GNU Affero General Public License v3.0。完整文本见源码的 [LICENSE](./LICENSE) 或 Windows 包的 `LICENSE-AGPL-3.0.txt`。软件按许可证提供，不附带担保。第三方组件、标识和商标的权利归各自权利人所有。

分发本次 Windows 构建时，请在同一下载位置免费提供对应的 `Aero-Studio-1.7.0-source.zip` 或等效完整源码，保留版权、许可、修改说明与构建文件。如果继续修改并提供远程交互服务，请按 AGPL 第 13 条向远程用户显著提供相应源码获取方式。上游仓库只包含原版代码。
