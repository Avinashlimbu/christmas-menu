import type { HeaderData } from '../types'

export default function Header({ date, title, subtitle, jpTitle, hello }: HeaderData) {
  return (
    <header className="header">
      <p className="date">{date}</p>
      <h1>
        {title}
        <span>{subtitle}</span>
      </h1>
      <p className="jp-title">{jpTitle}</p>
      <p className="hello">{hello}</p>
    </header>
  )
}
