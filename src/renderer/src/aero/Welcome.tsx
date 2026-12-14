import { useTranslation } from 'react-i18next'

import cherry from './icons/cherry.svg'
import code from './icons/code.svg'
import idea from './icons/idea.svg'
import translate from './icons/translate.svg'
import write from './icons/write.svg'

export default function Welcome({ onDraft }: { onDraft: (draft: string) => void }) {
  const { t } = useTranslation()
  const shortcuts = [
    { src: write, label: t('aero.write.label'), draft: t('aero.write.draft') },
    { src: idea, label: t('aero.idea.label'), draft: t('aero.idea.draft') },
    { src: translate, label: t('aero.translate.label'), draft: t('aero.translate.draft') },
    { src: code, label: t('aero.code.label'), draft: t('aero.code.draft') }
  ]
  return (
    <section className="aero-welcome">
      <div className="aero-orb">
        <img alt="" src={cherry} draggable={false} />
      </div>
      <h1>Aero Studio</h1>
      <p>{t('aero.greeting')}</p>
      <div className="aero-shortcuts">
        {shortcuts.map(({ src, label, draft }) => (
          <button type="button" className="aero-button" key={src} onClick={() => onDraft(draft)}>
            <img alt="" src={src} draggable={false} />
            {label}
          </button>
        ))}
      </div>
    </section>
  )
}
