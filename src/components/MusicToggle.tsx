import { useRef, useState } from 'react'

// Off by default. Browsers only allow audio after a tap, which suits us.
const SRC = `${import.meta.env.BASE_URL}christmas-music.mp3`

export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null)
  const [on, setOn] = useState(false)

  function toggle() {
    const el = audio.current
    if (!el) return
    if (on) {
      el.pause()
      setOn(false)
    } else {
      el.play().then(() => setOn(true)).catch(() => setOn(false))
    }
  }

  return (
    <>
      <audio ref={audio} src={SRC} loop preload="none" />
      <button className="music" type="button" onClick={toggle} aria-pressed={on}>
        ♪ music: {on ? 'on' : 'off'}
      </button>
    </>
  )
}
