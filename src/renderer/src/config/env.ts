import aeroLogo from '@renderer/aero/icons/cherry.svg'
import aeroUser from '@renderer/aero/icons/user.svg'
import user from '@renderer/assets/images/avatar.png'
import logo from '@renderer/assets/images/logo.png'

import { isWin } from './constant'

export const AppLogo = isWin ? aeroLogo : logo
export const UserAvatar = isWin ? aeroUser : user
export const APP_NAME = isWin ? 'Aero Studio' : 'Cherry Studio'
export const isLocalAi = false
