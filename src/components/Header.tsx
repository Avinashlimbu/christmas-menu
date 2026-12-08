import type { ReactNode } from 'react'
import type { HeaderData } from '../types'

export default function Header({ date, title, subtitle, jpTitle, hello, children }: HeaderData & { children?: ReactNode }) {
  return (
    <header className="header">
      <p className="date">{date}</p>
      {children}
      <h1>
        {title}
        <span>{subtitle}</span>
      </h1>
      <p className="jp-title">{jpTitle}</p>
      <p className="hello">{hello}</p>
    </header>
  )
}
