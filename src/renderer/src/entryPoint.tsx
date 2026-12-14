import './assets/styles/index.css'
import './assets/styles/tailwind.css'
import '@ant-design/v5-patch-for-react-19'
import './aero/controls.css'
import './aero/index.css'
import './aero/home.css'
import './aero/pages.css'
import './aero/settings.css'

import { createRoot } from 'react-dom/client'

import App from './App'
import { isAero } from './config/constant'

if (isAero) {
  document.documentElement.classList.add('aero')
  document.body.classList.add('aero')
  document.title = 'Aero Studio'
}

const root = createRoot(document.getElementById('root') as HTMLElement)
root.render(<App />)
