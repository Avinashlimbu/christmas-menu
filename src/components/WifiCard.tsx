import type { WifiData } from '../types'

// A small taped note with the Wi-Fi name. No password here on purpose:
// this site is public, so the password only lives on the printed QR card at home.
export default function WifiCard({ network, hint, jpHint }: WifiData) {
  return (
    <div className="wifi">
      <span className="tape green wifi-tape" aria-hidden="true" />
      <svg className="wifi-doodle" viewBox="0 0 40 32" aria-hidden="true">
        {/* three wobbly arcs and a dot, drawn like pencil */}
        <path d="M3 12 C 13 2, 28 2, 37 11" />
        <path d="M9 18 C 16 11, 25 11, 31 17" />
        <path d="M15 24 C 18 21, 22 21, 25 23.5" />
        <circle cx="20" cy="28.5" r="2" />
      </svg>
      <span className="wifi-text">
        <small>Wi-Fi</small>
        <b>{network}</b>
        <span className="wifi-hint">{hint}<br />{jpHint}</span>
      </span>
    </div>
  )
}
