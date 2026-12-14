import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@renderer/utils', () => ({ uuid: () => 'test-id' }))

describe('Aero desktop defaults', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.resetModules()
  })

  it.each([
    { platform: 'linux', name: 'Aero Studio', trayOnClose: false },
    { platform: 'win32', name: 'Aero Studio', trayOnClose: true },
    { platform: 'darwin', name: 'Cherry Studio', trayOnClose: true }
  ])('sets the appropriate branding and window behavior on $platform', async ({ platform, name, trayOnClose }) => {
    vi.stubGlobal('electron', { process: { platform } })
    const { APP_NAME } = await import('../env')
    const { initialState } = await import('@renderer/store/settings')
    const aero = name === 'Aero Studio'

    expect(APP_NAME).toBe(name)
    expect(initialState).toMatchObject({
      trayOnClose,
      autoCheckUpdate: !aero,
      navbarPosition: aero ? 'left' : 'top',
      messageStyle: aero ? 'bubble' : 'plain'
    })
  })
})
