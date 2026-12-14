import aeroLogo from '@renderer/aero/icons/cherry.svg'
import aeroUser from '@renderer/aero/icons/user.svg'
import user from '@renderer/assets/images/avatar.png'
import logo from '@renderer/assets/images/logo.png'

import { isAero } from './constant'

export const AppLogo = isAero ? aeroLogo : logo
export const UserAvatar = isAero ? aeroUser : user
export const APP_NAME = isAero ? 'Aero Studio' : 'Cherry Studio'
export const isLocalAi = false
