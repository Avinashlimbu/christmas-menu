import type { DishData } from '../types'

type Props = DishData & { number: number }

export default function Dish({ number, name, description, tag, highlight }: Props) {
  return (
    <article className="dish">
      <span className="num">{number}</span>
      <div>
        <h3>
          {highlight ? <span className="mark">{name}</span> : name}
          {tag && <span className="tag">{tag}</span>}
        </h3>
        <p lang="ja">{description}</p>
      </div>
    </article>
  )
}
