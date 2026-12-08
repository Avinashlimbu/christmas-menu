import type { ChooseData } from '../types'

type Props = ChooseData & { onPick: (screen: 'menu' | 'gallery') => void }

// Two paper tags, tilted opposite ways: one for the menu, one for the photos.
export default function Choose({ title, menu, gallery, onPick }: Props) {
  return (
    <div className="choose-screen pop-in">
      <h2 className="choose-title">{title}</h2>
      <button className="pick pick-menu" onClick={() => onPick('menu')}>
        {menu.label}
        <small>{menu.jp}</small>
      </button>
      <button className="pick pick-gallery" onClick={() => onPick('gallery')}>
        {gallery.label}
        <small>{gallery.jp}</small>
      </button>
    </div>
  )
}
