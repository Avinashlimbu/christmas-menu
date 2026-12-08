import menuJson from './data/menu.json'
import type { Menu } from './types'
import Header from './components/Header'
import Course from './components/Course'
import Footer from './components/Footer'
import MusicToggle from './components/MusicToggle'
import { Divider, Sprig, Star } from './components/Doodles'

const menu = menuJson as Menu

// Dish numbers run 1, 2, 3… across the whole menu, so each course starts where the last ended.
const firstNumbers = menu.courses.reduce<number[]>(
  (starts, _course, i) => [...starts, i === 0 ? 1 : starts[i - 1] + menu.courses[i - 1].dishes.length],
  [],
)

export default function App() {
  return (
    <main className="card">
      <div className="tape red t1" />
      <div className="tape mustard t2" />
      <Sprig />
      <Star />

      <Header {...menu.header} />
      <Divider fancy />

      {menu.courses.map((course, i) => (
        <Course key={course.name} course={course} index={i} firstNumber={firstNumbers[i]} />
      ))}

      <Divider />
      <Footer {...menu.footer} />
      <MusicToggle />
    </main>
  )
}
