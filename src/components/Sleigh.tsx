import { useEffect, useRef, useState } from 'react'

// A hand-drawn Santa sleigh pulled by two reindeer that swoops across the sky in waves.
// The sky layer ignores taps (pointer-events: none) so buttons underneath keep working;
// only the small sleigh itself can be tapped, and then Santa drops a present.
// A tap anywhere else sends the sleigh off if it isn't already flying.

const FIRST_FLIGHT_MS = 2500
const BETWEEN_FLIGHTS_MS = 3000 // pause before it comes back
const SPEED = 42         // px per second, so it feels the same on any screen width
const WAVES = 2.5      // how many up-and-down swoops per trip
const MAX_GIFTS = 8
const GIFT_COLORS = ['red', 'pine', 'mustard'] as const

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Mobile first: the sleigh is about half the screen wide on a phone, never bigger than 210px.
const sizeFor = (screenW: number, screenH: number) => {
  const w = Math.min(210, screenW * 0.5)
  return { w, h: w * (66 / 216), swoop: Math.min(55, screenH * 0.07) }
}

type Flight = {
  id: number
  from: number // height in px where the trip starts…
  to: number   // …and where it ends, so it crosses the screen diagonally
  dir: 1 | -1 // 1 = to the right
  w: number; h: number; swoop: number
}
type Gift = { id: number; x: number; y: number; color: (typeof GIFT_COLORS)[number] }
type HoHo = { id: number; x: number; y: number }

export default function Sleigh() {
  const [flight, setFlight] = useState<Flight | null>(null)
  const [gifts, setGifts] = useState<Gift[]>([])
  const [hoho, setHoho] = useState<HoHo | null>(null)
  const hasFlown = useRef(false)
  const sleighEl = useRef<HTMLDivElement>(null)
  const where = useRef({ x: 0, y: 0, dir: 1, w: 0, h: 0 })

  const launch = () => {
    hasFlown.current = true
    setFlight((f) => f ?? {
      id: Date.now(),
      // One end high on the screen, the other low; which is which is random.
      ...(() => {
        const high = window.innerHeight * (0.08 + Math.random() * 0.15)
        const low = window.innerHeight * (0.6 + Math.random() * 0.2)
        return Math.random() < 0.5 ? { from: high, to: low } : { from: low, to: high }
      })(),
      dir: Math.random() < 0.5 ? 1 : -1,
      ...sizeFor(window.innerWidth, window.innerHeight),
    })
  }

  // Schedule the next flight whenever the sky is empty.
  useEffect(() => {
    if (reducedMotion() || flight) return
    const t = setTimeout(launch, hasFlown.current ? BETWEEN_FLIGHTS_MS : FIRST_FLIGHT_MS)
    return () => clearTimeout(t)
  }, [flight])

  useEffect(() => {
    if (reducedMotion()) return
    window.addEventListener('pointerdown', launch)
    return () => window.removeEventListener('pointerdown', launch)
  }, [])

  // Fly along a wave, one frame at a time. We move the element directly (no re-render per frame).
  useEffect(() => {
    if (!flight) return
    const start = performance.now()
    let frame = 0
    const step = (now: number) => {
      const { w, swoop } = flight
      const span = window.innerWidth + w
      const t = (now - start) / ((span / SPEED) * 1000)
      if (t >= 1) return setFlight(null)
      const x = flight.dir === 1 ? -w + t * span : window.innerWidth - t * span
      const wave = t * Math.PI * 2 * WAVES
      const y = flight.from + (flight.to - flight.from) * t + swoop * Math.sin(wave)
      // Tilt the nose along the path: down when diving, up when climbing (softened a bit).
      const slope = (flight.to - flight.from + swoop * Math.PI * 2 * WAVES * Math.cos(wave)) / span
      const tilt = flight.dir * Math.atan(slope) * (180 / Math.PI) * 0.45
      where.current = { x, y, dir: flight.dir, w, h: flight.h }
      if (sleighEl.current) {
        sleighEl.current.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg) scaleX(${flight.dir})`
      }
      frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [flight])

  // Tapping the sleigh: "Ho ho ho!" and a present tumbles out of the sack.
  const dropGift = () => {
    const { x, y, dir, w, h } = where.current
    const sackX = dir === 1 ? x + w * 0.1 : x + w * 0.9
    const id = Date.now() + Math.random()
    const color = GIFT_COLORS[Math.floor(Math.random() * GIFT_COLORS.length)]
    setGifts((all) => [...all, { id, x: sackX, y: y + h * 0.5, color }].slice(-MAX_GIFTS))
    setHoho({ id, x: Math.min(Math.max(x + w * 0.3, 8), window.innerWidth - 100), y: y - 18 })
  }

  if (!flight && gifts.length === 0) return null

  return (
    <div className="sky" aria-hidden="true">
      {flight && (
        <div key={flight.id} ref={sleighEl} className="sleigh" onPointerDown={dropGift}>
          <SleighDrawing w={flight.w} h={flight.h} />
        </div>
      )}
      {hoho && (
        <span key={hoho.id} className="hoho" style={{ left: hoho.x, top: hoho.y }}
          onAnimationEnd={() => setHoho(null)}>Ho ho ho!</span>
      )}
      {gifts.map((g) => (
        <svg key={g.id} className={`gift ${g.color}`} style={{ left: g.x, top: g.y }}
          width="22" height="22" viewBox="0 0 22 22"
          onAnimationEnd={() => setGifts((all) => all.filter((o) => o.id !== g.id))}>
          <rect className="box" x="2" y="7" width="18" height="13" />
          <path className="ribbon" d="M11 7 V20 M2 12 H20 M11 7 Q5 1 7 6 M11 7 Q17 1 15 6" />
        </svg>
      ))}
    </div>
  )
}

function Reindeer({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* legs mid-gallop */}
      <path className="pencil" d="M9 5 l6 6 l3 -1 M6 5 l2 9 M-9 5 l-7 5 l-3 -1 M-12 4 l-3 9" />
      <path className="pencil" d="M-16 -2 l-4 -3" />
      <ellipse className="deer" rx="16" ry="7" />
      <path className="deer" d="M10 -4 L17 -13 L21 -11 L15 -1 Z" />
      <ellipse className="deer" cx="21" cy="-14" rx="5.5" ry="3.2" transform="rotate(15 21 -14)" />
      {/* antlers */}
      <path className="antler" d="M18 -17 l-3 -7 m1.4 3.2 l-4 -1 M21 -17 l1 -8 m-.5 4 l3.6 -2" />
      <circle className="ink-dot" cx="23" cy="-15" r=".9" />
    </g>
  )
}

function SleighDrawing({ w, h }: { w: number; h: number }) {
  return (
    <svg viewBox="-2 0 214 66" width={w} height={h}>
      {/* reins and harness */}
      <path className="pencil thin" d="M62 25 Q96 34 126 25 Q156 18 190 19 M70 44 L96 42 M122 40 L160 34" />

      <Reindeer x={110} y={40} />
      <Reindeer x={176} y={33} />

      {/* sack of presents */}
      <path className="mustard" d="M12 36 Q8 18 21 15 Q31 18 30 36 Z" />
      <path className="pencil thin" d="M17 18 l4 3 l4 -3" />

      {/* Santa */}
      <circle className="red" cx="46" cy="31" r="10" />
      <path className="pencil thin" d="M38 33 h16" />
      <circle className="paper" cx="48" cy="17" r="6" />
      <path className="paper" d="M42.5 18 Q48 29 53.5 18 Z" />
      <path className="red" d="M42 14 Q47 3 57 9 L60 14 Q52 10 42 14 Z" />
      <circle className="paper" cx="60" cy="14" r="2.2" />
      <path className="pencil" d="M51 28 L62 25" />

      {/* sleigh */}
      <path className="red" d="M5 34 Q3 52 20 52 L62 52 Q72 52 74 38 L74 34 Z" />
      <path className="pencil" d="M5 34 Q1 25 9 22" />
      <path className="trim" d="M14 44 h48" strokeDasharray="3 4" />
      <path className="pencil" d="M18 52 V60 M58 52 V60 M2 60 H66 Q78 60 80 51" />
    </svg>
  )
}
