import type { CourseData } from '../types'
import { CourseIcon } from './Doodles'
import Dish from './Dish'

// Course tabs cycle through pine, red, mustard.
const TAB_COLORS = ['pine', 'red', 'mustard'] as const

type Props = {
  course: CourseData
  index: number // position in the menu, picks the tab color
  firstNumber: number // dish numbers continue across courses
  hearted: Set<string>
  onHeart: (id: string) => void
  heartLabel: string
}

export default function Course({ course, index, firstNumber, hearted, onHeart, heartLabel }: Props) {
  return (
    <>
      <section className="course">
        <div className="course-head">
          {course.icon && <CourseIcon name={course.icon} />}
          <h2 className={`tab-${TAB_COLORS[index % TAB_COLORS.length]}`}>
            {course.name}
            <small lang="ja">{course.jp}</small>
          </h2>
        </div>
        {course.layout === 'table' ? (
          <ul className="drink-table">
            {course.dishes.map((dish) => (
              <li key={dish.id}>
                {dish.name}
                {dish.jp && <small lang="ja">{dish.jp}</small>}
              </li>
            ))}
          </ul>
        ) : course.dishes.map((dish, i) => (
          <Dish
            key={dish.id}
            number={firstNumber + i}
            {...dish}
            hearted={hearted.has(dish.id)}
            onHeart={onHeart}
            heartLabel={heartLabel}
          />
        ))}
      </section>

      {course.note && (
        <aside className="note" lang="ja">
          <div className="tape green" />
          <b>P.S.</b> {course.note}
        </aside>
      )}
    </>
  )
}
