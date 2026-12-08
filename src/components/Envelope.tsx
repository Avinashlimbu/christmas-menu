import { useState } from 'react'
import type { CountdownData, EnvelopeData } from '../types'
import Postmark from './Postmark'

type Props = EnvelopeData & {
  title: string // shown on the little card peeking out
  countdown: CountdownData
  onOpen: () => void // called once the opening animation has finished
}

// Closed envelope with a wax seal. One tap: seal lifts, flap opens, card slides up, screen fades.
export default function Envelope({ to, hint, jpHint, seal, title, countdown, onOpen }: Props) {
  const [opening, setOpening] = useState(false)

  function open() {
    if (opening) return
    // Guests who asked their phone for less motion skip the animation entirely.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return onOpen()
    setOpening(true)
  }

  return (
    <div
      className={opening ? 'env-screen is-opening' : 'env-screen'}
      // The screen's fade is the last transition. Children's transitions bubble up here too, so check the target.
      onTransitionEnd={(e) => e.target === e.currentTarget && e.propertyName === 'opacity' && onOpen()}
    >
      <p className="env-to">{to}</p>

      <button className="envelope" onClick={open} aria-label="Open the menu">
        <svg className="env-back" viewBox="0 0 300 200" aria-hidden="true">
          <rect x="2" y="2" width="296" height="196" rx="4" />
        </svg>

        <span className="env-letter">{title}</span>

        <svg className="env-front" viewBox="0 0 300 200" aria-hidden="true">
          <path d="M3 4 Q80 62 150 112 Q222 60 297 3 L298 197 Q150 199 2 196 Z" />
          <path className="env-fold" d="M4 195 Q70 150 122 118 M296 196 Q232 152 178 118" />
        </svg>

        <svg className="env-flap" viewBox="0 0 300 112" aria-hidden="true">
          <path d="M2 2 Q150 3 298 2 Q224 60 150 110 Q76 58 2 2 Z" />
        </svg>

        <span className="env-seal">{seal}</span>

        <Postmark {...countdown} />
      </button>

      <p className="env-hint">
        {hint}
        <small>{jpHint}</small>
      </p>
    </div>
  )
}
