import type { LocationData } from '../types'

// A little hand-drawn map card taped under the date.
// It's a plain link: on phones, Google Maps links open the Maps app if it's installed,
// otherwise a new browser tab.
export default function Location({ name, jp, hint, jpHint, mapsUrl }: LocationData) {
  return (
    <a className="location" href={mapsUrl} target="_blank" rel="noopener noreferrer">
      <span className="tape mustard loc-tape" aria-hidden="true" />
      <svg className="loc-map" viewBox="0 0 90 64" aria-hidden="true">
        {/* train line with sleepers */}
        <path d="M2 46 C 30 40, 55 50, 88 42" className="rail" />
        <path d="M12 41 l2 8 M26 40 l1 8 M40 42 l0 8 M54 43 l-1 8 M68 42 l-1 8 M80 40 l-1 8" className="rail" />
        {/* wobbly streets */}
        <path d="M8 6 C 22 20, 20 30, 30 62 M48 2 C 52 22, 60 30, 86 30" className="street" />
        {/* pin */}
        <path d="M50 30 C 40 18, 42 6, 50 6 C 58 6, 60 18, 50 30 Z" className="pin" />
        <circle cx="50" cy="14" r="3" className="pin-dot" />
      </svg>
      <span className="loc-text">
        <b>{name}</b>
        <span className="loc-jp">{jp}</span>
        <small>{hint}<br />{jpHint}</small>
      </span>
    </a>
  )
}
