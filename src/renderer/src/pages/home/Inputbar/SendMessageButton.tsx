import { isAero } from '@renderer/config/constant'
import type { FC } from 'react'
import { useTranslation } from 'react-i18next'

interface Props {
  disabled: boolean
  sendMessage: () => void
}

const SendMessageButton: FC<Props> = ({ disabled, sendMessage }) => {
  const { t } = useTranslation()
  if (isAero) {
    return (
      <button
        className="aero-button aero-send"
        type="button"
        onClick={sendMessage}
        disabled={disabled}
        aria-label={t('chat.input.send')}>
        <i className="iconfont icon-ic_send" aria-hidden="true" />
        <span>{t('chat.input.send')}</span>
      </button>
    )
  }
  return (
    <i
      className="iconfont icon-ic_send"
      onClick={sendMessage}
      style={{
        cursor: disabled ? 'not-allowed' : 'pointer',
        color: disabled ? 'var(--color-text-3)' : 'var(--color-primary)',
        fontSize: 22,
        transition: 'all 0.2s',
        marginTop: 1,
        marginRight: 2
      }}
    />
  )
}

export default SendMessageButton
