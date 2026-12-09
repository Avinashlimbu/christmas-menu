import { useState } from 'react'
import type { DishData } from '../types'
import { Heart } from './Doodles'

type Props = DishData & {
  number: number
  hearted: boolean
  onHeart: (id: string) => void
  heartLabel: string // screen-reader label, e.g. "favorite"
}

export default function Dish({ id, number, name, jp, description, tag, highlight, hearted, onHeart, heartLabel }: Props) {
  // Pop only right after a tap, not for hearts loaded from storage.
  const [pop, setPop] = useState(false)

  return (
    <article className="dish">
      <span className="num">{number}</span>
      <div>
        <h3>
          {highlight ? <span className="mark">{name}</span> : name}
          {tag && <span className="tag">{tag}</span>}
        </h3>
        {jp && <p className="jp-name" lang="ja">{jp}</p>}
        {description && <p lang="ja">{description}</p>}
      </div>
      <button
        type="button"
        className={`heart${pop ? ' pop' : ''}`}
        aria-pressed={hearted}
        aria-label={`${heartLabel}: ${name}`}
        onClick={() => {
          if (!hearted) setPop(true)
          onHeart(id)
        }}
        onAnimationEnd={() => setPop(false)}
      >
        <Heart />
      </button>
    </article>
  )
}
