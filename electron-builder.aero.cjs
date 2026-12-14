// Aero Studio, 2026-12-14. Native x64 builds based on Cherry Studio 1.7.0.
const fs = require('node:fs')
const path = require('node:path')
const yaml = require('js-yaml')

const upstream = yaml.load(fs.readFileSync(path.join(__dirname, 'electron-builder.yml'), 'utf8'))
const isLinux = process.platform === 'linux'

// Keep the upstream asset layout and the Claude plugins. A native x64 install
// already has the correct local binaries. Use its N-API prebuilds unchanged.
const files = upstream.files.filter((rule) => !rule.includes('selection-hook/prebuilds') && !rule.includes('NOTICE.txt'))
files.push(
  '!electron-builder.aero.cjs',
  isLinux ? '!node_modules/selection-hook/**' : '!node_modules/selection-hook/prebuilds/!(win32-x64)/**',
  '!node_modules/@strongtz/win32-arm64-msvc/**',
  `!node_modules/@anthropic-ai/claude-agent-sdk/vendor/ripgrep/!(${isLinux ? 'x64-linux' : 'x64-win32'})/**`,
  '!node_modules/@anthropic-ai/claude-agent-sdk/vendor/claude-code-jetbrains-plugin/**'
)
if (isLinux) files.push('!node_modules/@libsql/win32-x64-msvc/**', '!node_modules/@libsql/linux-x64-musl/**')

module.exports = {
  appId: 'local.aerostudio.desktop',
  productName: 'Aero Studio',
  copyright: 'Copyright © Cherry Studio contributors and Aero Studio contributors',
  extraMetadata: {
    ...(isLinux ? { name: 'aero-studio', desktopName: 'aero-studio.desktop' } : {}),
    productName: 'Aero Studio',
    homepage: 'https://github.com/uettypi/Aero-Studio',
    author: { name: 'Aero Studio contributors' },
    description: 'Aero Studio · Community fork of Cherry Studio 1.7.0'
  },
  electronDist: 'node_modules/electron/dist',
  electronLanguages: upstream.electronLanguages,
  directories: upstream.directories,
  npmRebuild: false,
  files,
  asarUnpack: [...upstream.asarUnpack, '**/*.{node,dll,exe}', 'node_modules/@anthropic-ai/claude-agent-sdk/**'],
  extraResources: upstream.extraResources,
  extraFiles: [
    { from: 'LICENSE', to: 'LICENSE-AGPL-3.0.txt' },
    { from: 'AERO.md', to: 'AERO.md' }
  ],
  win: { executableName: 'Aero Studio', icon: 'build/aero.ico', target: ['dir'] },
  linux: {
    executableName: 'aero-studio',
    artifactName: 'Aero-Studio-${version}-linux-${arch}.${ext}',
    target: ['deb', 'tar.gz'],
    icon: 'build/aero.png',
    category: 'Utility',
    synopsis: 'Aero Studio AI desktop client',
    maintainer: 'Aero Studio contributors <186441686+uettypi@users.noreply.github.com>',
    desktop: { entry: { StartupWMClass: 'Aero Studio', 'Comment[zh_CN]': '采用 Frutiger Aero 界面的 AI 聊天客户端' } }
  },
  deb: {
    packageCategory: 'utils',
    recommends: ['libayatana-appindicator3-1 | libappindicator3-1'],
    depends: [
      'libgtk-3-0',
      'libnotify4',
      'libnss3',
      'libxss1',
      'libxtst6',
      'xdg-utils',
      'libatspi2.0-0',
      'libuuid1',
      'libsecret-1-0',
      'libasound2t64 | libasound2',
      'libgbm1',
      'libx11-xcb1'
    ]
  },
  publish: null
}
