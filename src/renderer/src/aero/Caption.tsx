import WindowControls from '@renderer/components/WindowControls'

import cherry from './icons/cherry.svg'

export default function Caption() {
  return (
    <header className="aero-caption">
      <img src={cherry} alt="" draggable={false} />
      <span>Aero Studio</span>
      <WindowControls />
    </header>
  )
}
