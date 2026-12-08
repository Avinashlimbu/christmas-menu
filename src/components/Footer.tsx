import type { FooterData } from '../types'

export default function Footer({ signature, thanks }: FooterData) {
  return (
    <footer className="footer">
      <p className="signature">{signature}</p>
      <p lang="ja">{thanks}</p>
    </footer>
  )
}
