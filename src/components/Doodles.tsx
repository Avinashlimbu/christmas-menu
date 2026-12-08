// Pencil doodles: plain strokes, round caps, slightly uneven on purpose.
import type { CourseData } from '../types'

const INK = '#3a2a1f'
const RED = '#d6452f'
const PINE = '#2e6a4e'
const MUSTARD = '#e3a82b'

export function Sprig() {
  return (
    <svg className="sprig" viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 56 C24 40 36 26 54 8" stroke={INK} strokeWidth="2" />
      <path d="M20 44 l-9 -4 M20 44 l3 -9 M30 33 l-9 -5 M30 33 l3 -10 M40 22 l-8 -5 M40 22 l4 -9" stroke={PINE} strokeWidth="3" />
      <circle cx="50" cy="16" r="4" fill={RED} />
      <circle cx="44" cy="12" r="3.4" fill={RED} />
    </svg>
  )
}

export function Star() {
  return (
    <svg className="star" viewBox="0 0 40 40" fill="none" stroke={MUSTARD} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 4 L24 16 L37 16 L26 24 L30 36 L20 28 L9 36 L13 24 L3 15 L16 16 Z" />
    </svg>
  )
}

export function Divider({ fancy = false }: { fancy?: boolean }) {
  return (
    <svg className="divider" viewBox="0 0 400 22" preserveAspectRatio="none" fill="none" strokeLinecap="round" aria-hidden="true">
      {fancy ? (
        <>
          <path d="M4 12 C40 4 70 18 104 10 S170 4 206 12 S280 18 318 9 S376 8 396 13" stroke={INK} strokeWidth="2" />
          <path d="M190 6 l10 6 l-10 6 M210 6 l-10 6 l10 6" stroke={RED} strokeWidth="2" />
        </>
      ) : (
        <path d="M4 10 C60 16 110 4 170 11 S300 18 396 9" stroke={INK} strokeWidth="2" />
      )}
    </svg>
  )
}

export function CourseIcon({ name }: { name: NonNullable<CourseData['icon']> }) {
  return (
    <svg viewBox="0 0 46 46" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === 'momo' && (
        <>
          <path d="M6 32 C6 20 16 12 23 12 C30 12 40 20 40 32 C34 36 12 36 6 32 Z" fill="#fffaf0" />
          <path d="M23 12 C21 18 22 24 23 34 M17 14 C17 20 19 26 19 34 M29 14 C29 20 27 26 27 34" />
          <path d="M20 9 Q23 5 26 9" stroke={RED} />
        </>
      )}
      {name === 'roast' && (
        <>
          <ellipse cx="23" cy="30" rx="19" ry="8" />
          <path d="M10 28 C10 18 18 13 24 14 C31 15 36 20 35 27" fill={MUSTARD} />
          <path d="M33 16 l6 -7 M37 9 l3 1 M37 9 l-1 -3" />
          <circle cx="14" cy="31" r="2" fill={PINE} stroke="none" />
          <circle cx="31" cy="32" r="2" fill={RED} stroke="none" />
        </>
      )}
      {name === 'cake' && (
        <>
          <path d="M6 34 L40 34 L40 22 L6 26 Z" fill="#fffaf0" />
          <path d="M6 26 L32 12 L40 22" />
          <path d="M6 30 L40 28" stroke={RED} strokeWidth="3" />
          <circle cx="31" cy="9" r="3" fill={RED} stroke="none" />
          <path d="M31 6 q2 -3 5 -2" stroke={PINE} />
        </>
      )}
    </svg>
  )
}

// Wobbly pencil heart for favorites. Fill and color come from CSS (.heart).
export function Heart() {
  return (
    <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.2 27.4C14.6 25.8 5 19.9 4.4 12.9 4 8.7 6.9 5.5 10.5 5.7c2.7.2 4.5 2.1 5.5 4.3 1.1-2.4 3.3-4.4 6.2-4.2 3.6.3 5.8 3.6 5.3 7.3-.9 6.6-9.8 12.5-11.3 14.3z" />
      <path className="heart-shine" d="M8.6 11.2c.3-1.5 1.3-2.4 2.6-2.6" />
    </svg>
  )
}
