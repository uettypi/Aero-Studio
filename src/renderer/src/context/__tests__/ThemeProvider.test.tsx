import { ThemeMode } from '@renderer/types'
import { render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'

import { ThemeProvider } from '../ThemeProvider'

const settings = vi.hoisted(() => ({ theme: 'dark', setTheme: vi.fn(), language: 'en-US' }))

vi.mock('@renderer/hooks/useSettings', () => ({
  useSettings: () => settings,
  useNavbarPosition: () => ({ navbarPosition: 'left' })
}))
vi.mock('@renderer/hooks/useUserTheme', () => ({ default: () => ({ initUserTheme: vi.fn() }) }))

afterEach(() => {
  vi.unstubAllGlobals()
})

it.each([
  [ThemeMode.dark, false, ThemeMode.dark],
  [ThemeMode.light, true, ThemeMode.light],
  [ThemeMode.system, true, ThemeMode.dark],
  [ThemeMode.system, false, ThemeMode.light]
] as const)('restores %s with system dark mode %s before any theme events', (saved, dark, expected) => {
  settings.theme = saved
  vi.stubGlobal('matchMedia', () => ({ matches: dark }))
  vi.stubGlobal('electron', { ipcRenderer: { on: vi.fn() } })
  vi.stubGlobal('api', { setTheme: vi.fn() })

  const view = render(<ThemeProvider />)
  expect(document.body.getAttribute('theme-mode')).toBe(expected)
  expect(document.documentElement.classList.contains(expected)).toBe(true)
  view.unmount()
})
