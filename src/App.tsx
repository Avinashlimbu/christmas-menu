import { useState } from 'react'
import menuJson from './data/menu.json'
import type { Menu } from './types'
import Header from './components/Header'
import Location from './components/Location'
import WifiCard from './components/WifiCard'
import Course from './components/Course'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'
import Envelope from './components/Envelope'
import Note from './components/Note'
import Choose from './components/Choose'
import Gallery from './components/Gallery'
import { Divider, Sprig, Star } from './components/Doodles'
import { useHearts } from './hearts'

const menu = menuJson as Menu

type Screen = 'envelope' | 'note' | 'choose' | 'menu' | 'gallery'

// Dish numbers run 1, 2, 3… across the whole menu, so each course starts where the last ended.
const firstNumbers = menu.courses.reduce<number[]>(
  (starts, _course, i) => [...starts, i === 0 ? 1 : starts[i - 1] + menu.courses[i - 1].dishes.length],
  [],
)

const dishIds = new Set(menu.courses.flatMap((c) => c.dishes.map((d) => d.id)))

export default function App() {
  // Which screen is showing. Guests go envelope → note → choose, then menu or gallery.
  const [screen, setScreen] = useState<Screen>('envelope')
  const { hearted, toggle } = useHearts()
  // Count only dishes still on the menu (an old id from a removed dish doesn't count).
  const favorites = [...hearted].filter((id) => dishIds.has(id)).length

  if (screen === 'envelope') {
    return <Envelope {...menu.envelope} title={menu.header.title} countdown={menu.countdown} onOpen={() => setScreen('note')} />
  }
  if (screen === 'note') return <Note {...menu.note} onNext={() => setScreen('choose')} />
  if (screen === 'choose') return <Choose {...menu.choose} onPick={setScreen} />

  const back = (
    <button className="back" type="button" onClick={() => setScreen('choose')}>
      ← back
    </button>
  )

  if (screen === 'gallery') return <><Gallery title={menu.choose.gallery.label} jp={menu.choose.gallery.jp} />{back}</>

  return (
    <main className="card">
      <div className="tape red t1" />
      <div className="tape mustard t2" />
      <Sprig />
      <Star />

      <Header {...menu.header}>
        <Location {...menu.location} />
        <WifiCard {...menu.wifi} />
      </Header>
      <Divider fancy />

      {menu.courses.map((course, i) => (
        <Course
          key={course.name}
          course={course}
          index={i}
          firstNumber={firstNumbers[i]}
          hearted={hearted}
          onHeart={toggle}
          heartLabel={menu.hearts.label}
        />
      ))}

      {favorites > 0 && (
        <p className="fav-count">
          {menu.hearts.count.replace('{n}', String(favorites))}
          <small lang="ja">{menu.hearts.jpCount.replace('{n}', String(favorites))}</small>
        </p>
      )}

      <Divider />
      <Footer {...menu.footer} />
      <MusicToggle />
      {back}
    </main>
  )
}
