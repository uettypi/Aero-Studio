import fs from 'node:fs'
import type path from 'node:path'

import { app } from 'electron'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { initAppDataDir } from '../../utils/init'
import appService from '../AppService'
import { ConfigManager } from '../ConfigManager'

vi.mock('@main/constant', () => ({
  isAero: true,
  isLinux: true,
  isWin: false,
  isMac: false,
  isPortable: false,
  isDev: false
}))
vi.mock('electron', () => ({
  app: {
    isPackaged: true,
    getName: () => 'Aero Studio',
    getPath: (name: string) => (name === 'exe' ? '/opt/Aero Studio/aero-studio' : '/xdg/config'),
    setPath: vi.fn(),
    commandLine: { getSwitchValue: vi.fn(() => '') }
  }
}))
vi.mock('electron-store', () => ({
  default: class {
    private preferences = new Map<string, unknown>()
    get(key: string, fallback: unknown) {
      return this.preferences.get(key) ?? fallback
    }
    set(key: string, value: unknown) {
      this.preferences.set(key, value)
    }
  }
}))
vi.mock('node:os', () => ({ default: { homedir: () => '/home/test' } }))
vi.mock('node:path', async () => {
  const paths = await vi.importActual<typeof path>('node:path')
  return { ...paths.posix, default: paths.posix }
})
vi.mock('node:fs', () => ({
  default: { promises: { mkdir: vi.fn(), writeFile: vi.fn(), rm: vi.fn() } },
  mkdirSync: vi.fn(),
  existsSync: () => false
}))

describe('Aero Studio on Linux', () => {
  afterEach(() => {
    vi.clearAllMocks()
    vi.unstubAllEnvs()
  })

  it('keeps application and browser data together, including explicit profiles', () => {
    for (const override of ['', '/tmp/linux-test']) {
      vi.mocked(app.commandLine.getSwitchValue).mockReturnValueOnce(override)
      initAppDataDir()
      const profile = override || '/xdg/config/Aero Studio'
      expect(app.setPath).toHaveBeenCalledWith('userData', profile)
      expect(app.setPath).toHaveBeenCalledWith('sessionData', profile)
    }
  })

  it('writes and removes only the Aero autostart entry with a quoted executable', async () => {
    vi.stubEnv('APPIMAGE', undefined)
    const filename = '/xdg/config/autostart/aero-studio.desktop'
    await appService.setAppLaunchOnBoot(true)
    expect(fs.promises.writeFile).toHaveBeenCalledWith(
      filename,
      expect.stringContaining('Exec="/opt/Aero Studio/aero-studio"')
    )
    expect(fs.promises.writeFile).toHaveBeenCalledWith(filename, expect.stringContaining('StartupWMClass=Aero Studio'))
    await appService.setAppLaunchOnBoot(false)
    expect(fs.promises.rm).toHaveBeenCalledWith(filename, { force: true })
  })

  it('keeps the window accessible when the tray cannot be created', () => {
    const config = new ConfigManager()
    expect(config.getTrayOnClose()).toBe(false)
    config.setLaunchToTray(true)
    expect(config.getLaunchToTray()).toBe(true)
    config.markTrayUnavailable()
    expect(config.getTray()).toBe(false)
    expect(config.getLaunchToTray()).toBe(false)
    config.setTray(true)
    expect(config.getLaunchToTray()).toBe(true)
  })
})
