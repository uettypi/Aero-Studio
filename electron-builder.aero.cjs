// Aero Studio, 2026-12-13. Windows x64 community build based on Cherry Studio 1.7.0.
const fs = require('node:fs')
const path = require('node:path')
const yaml = require('js-yaml')

const upstream = yaml.load(fs.readFileSync(path.join(__dirname, 'electron-builder.yml'), 'utf8'))

// Keep the upstream asset layout and the Claude plugins. A native x64 install
// already has the correct local binaries. Use its N-API prebuilds unchanged.
const files = upstream.files.filter((rule) => !rule.includes('selection-hook/prebuilds') && !rule.includes('NOTICE.txt'))
files.push(
  '!electron-builder.aero.cjs',
  '!node_modules/selection-hook/prebuilds/!(win32-x64)/**',
  '!node_modules/@strongtz/win32-arm64-msvc/**',
  '!node_modules/@anthropic-ai/claude-agent-sdk/vendor/ripgrep/!(*x64-win32)/**',
  '!node_modules/@anthropic-ai/claude-agent-sdk/vendor/claude-code-jetbrains-plugin/**'
)

module.exports = {
  appId: 'local.aerostudio.desktop',
  productName: 'Aero Studio',
  copyright: 'Copyright © Cherry Studio contributors and Aero Studio contributors',
  extraMetadata: {
    productName: 'Aero Studio',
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
  publish: null
}
