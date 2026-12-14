import { header, marca } from '../content/copy'
import { CtaLink } from '../components/CtaLink'

export function Header() {
  return (
    <header>
      <a href="#hero">{marca.nome}</a>
      <nav aria-label={header.navLabel}>
        <ul>
          {header.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <CtaLink cta={header.cta} />
    </header>
  )
}
