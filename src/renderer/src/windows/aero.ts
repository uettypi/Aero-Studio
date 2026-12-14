import '@renderer/aero/windows.css'

import { isWin } from '@renderer/config/constant'

export function applyWindowTheme(kind: 'quick' | 'selection' | 'action' | 'trace') {
  if (!isWin) return

  document.body.classList.add('aero', `aero-${kind}`)
  if (document.title.includes('Cherry Studio')) {
    document.title = document.title.replace('Cherry Studio', 'Aero Studio')
  }

  // The trace viewer follows the system scheme and runs without ThemeProvider.
  if (kind === 'trace') {
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = () => document.body.setAttribute('theme-mode', scheme.matches ? 'dark' : 'light')
    syncTheme()
    scheme.addEventListener('change', syncTheme)
  }
}
