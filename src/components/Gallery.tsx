import { useEffect, useRef, useState } from 'react'
import photosJson from '../data/photos.json'
import type { PhotoData } from '../types'

const photos = photosJson as PhotoData[]
const years = [...new Set(photos.map((p) => p.year))].sort()
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const src = (file: string) => import.meta.env.BASE_URL + file

type Props = { title: string; jp: string }

// Polaroids taped in a row: swipe sideways (CSS scroll-snap, no library), tap one to see it bigger.
export default function Gallery({ title, jp }: Props) {
  const [year, setYear] = useState(years[years.length - 1])
  const [current, setCurrent] = useState(0)
  const [open, setOpen] = useState<number | null>(null) // index of the enlarged photo
  const touchX = useRef(0)
  const strip = useRef<HTMLDivElement>(null)
  const shown = photos.filter((p) => p.year === year)

  // New year tab: jump back to the first photo.
  useEffect(() => {
    strip.current?.scrollTo({ left: 0 })
    setCurrent(0)
  }, [year])

  // Work out which polaroid is centred, for the "3 / 19" counter.
  const onScroll = () => {
    const el = strip.current
    if (el) setCurrent(Math.round(el.scrollLeft / el.clientWidth))
  }

  // Arrow buttons, for a mouse or anyone who doesn't swipe.
  const go = (step: number) => {
    const el = strip.current
    if (el) el.scrollTo({ left: (current + step) * el.clientWidth, behavior: calm ? 'auto' : 'smooth' })
  }

  // Enlarged view: step through without closing. Closing leaves the strip on the same photo.
  const step = (by: number) =>
    setOpen((i) => (i === null ? i : Math.min(shown.length - 1, Math.max(0, i + by))))
  const close = () => {
    const el = strip.current
    if (el && open !== null) el.scrollTo({ left: open * el.clientWidth })
    setOpen(null)
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) {
      e.preventDefault() // a swipe, not a tap: don't close
      step(dx < 0 ? 1 : -1)
    }
  }

  // Keyboard: ← → to flip, Esc to close.
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const big = open === null ? null : shown[open]

  return (
    <main className="card gallery">
      <div className="tape red t1" />
      <h2 className="choose-title">{title}</h2>
      <p className="gallery-jp">{jp}</p>

      <div className="year-tabs" role="tablist">
        {years.map((y) => (
          <button key={y} role="tab" aria-selected={y === year}
            className={y === year ? 'on' : ''} onClick={() => setYear(y)}>
            {y}
          </button>
        ))}
      </div>

      <div className="strip" ref={strip} onScroll={onScroll}>
        {shown.map((p, i) => (
          <figure key={p.file} className={`polaroid tilt${i % 3}`}>
            <span className={`tape ${i % 2 ? 'mustard' : 'green'}`} />
            <button type="button" onClick={() => setOpen(i)} aria-label="See it bigger">
              <img src={src(p.file)} alt="" loading="lazy" />
              <span className="caption">{p.caption || `Christmas ${p.year}`}</span>
            </button>
          </figure>
        ))}
      </div>
      <p className="count">
        <button type="button" onClick={() => go(-1)} disabled={current === 0} aria-label="Previous photo">←</button>
        {current + 1} / {shown.length}
        <button type="button" onClick={() => go(1)} disabled={current === shown.length - 1} aria-label="Next photo">→</button>
      </p>

      {big && open !== null && (
        <div className="lightbox" role="dialog" aria-label="Photo" onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)} onTouchEnd={onTouchEnd}>
          <figure className="polaroid big" key={big.file}>
            <img src={src(big.file)} alt="" />
            <span className="caption">{big.caption || `Christmas ${big.year}`}</span>
          </figure>
          <p className="count" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} disabled={open === 0} aria-label="Previous photo">←</button>
            {open + 1} / {shown.length}
            <button type="button" onClick={() => step(1)} disabled={open === shown.length - 1} aria-label="Next photo">→</button>
          </p>
          <span className="lightbox-hint">tap to close · タップで閉じる</span>
        </div>
      )}
    </main>
  )
}
