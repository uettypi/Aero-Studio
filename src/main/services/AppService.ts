import fs from 'node:fs'
import path from 'node:path'

import { loggerService } from '@logger'
import { isDev, isLinux, isMac, isWin } from '@main/constant'
import { app } from 'electron'

const logger = loggerService.withContext('AppService')

// Desktop entries unescape the value before parsing a double-quoted Exec argument.
function desktopExec(executable: string) {
  if (/[\r\n]/.test(executable)) throw new Error('Invalid path for autostart')
  const value = executable
    .replace(/["$`\\]/g, '\\$&')
    .replaceAll('\\', '\\\\')
    .replaceAll('%', '%%')
  return `"${value}"`
}

export class AppService {
  private static instance: AppService

  private constructor() {
    // Private constructor to prevent direct instantiation
  }

  public static getInstance(): AppService {
    if (!AppService.instance) {
      AppService.instance = new AppService()
    }
    return AppService.instance
  }

  public async setAppLaunchOnBoot(isLaunchOnBoot: boolean): Promise<void> {
    if (isWin || isMac) {
      app.setLoginItemSettings({ openAtLogin: isLaunchOnBoot })
    } else if (isLinux) {
      try {
        const autostartDir = path.join(app.getPath('appData'), 'autostart')
        const desktopFile = path.join(autostartDir, isDev ? 'aero-studio-dev.desktop' : 'aero-studio.desktop')

        if (isLaunchOnBoot) {
          await fs.promises.mkdir(autostartDir, { recursive: true })
          const executablePath = process.env.APPIMAGE || app.getPath('exe')
          const desktopContent = `[Desktop Entry]
Type=Application
Name=Aero Studio
Exec=${desktopExec(executablePath)}
Icon=aero-studio
Terminal=false
StartupNotify=false
StartupWMClass=Aero Studio
Categories=Utility;
X-GNOME-Autostart-enabled=true
`

          // Write desktop file
          await fs.promises.writeFile(desktopFile, desktopContent)
          logger.info('Created autostart desktop file for Linux')
        } else {
          await fs.promises.rm(desktopFile, { force: true })
          logger.info('Removed autostart desktop file for Linux')
        }
      } catch (error) {
        logger.error('Failed to set launch on boot for Linux:', error as Error)
      }
    }
  }
}

// Default export as singleton instance
export default AppService.getInstance()
