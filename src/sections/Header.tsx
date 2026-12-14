import { useRef } from 'react'
import { header, marca } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { StrokeIcon } from '../components/StrokeIcon'
import { useDrawOnView } from '../hooks/motion'
import s from './Header.module.css'

export function Header() {
  const ref = useRef<HTMLElement>(null)
  useDrawOnView(ref, { immediate: true })

  return (
    <header ref={ref} className={s.header}>
      <div className={`container ${s.inner}`}>
        <a className={s.brand} href="#hero">
          <StrokeIcon name="xicara" draw className={s.brandIco} />
          <span>
            {marca.nome}
            <small>{marca.tagline}</small>
          </span>
        </a>
        <nav className={s.nav} aria-label={header.navLabel}>
          <ul>
            {header.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <CtaLink cta={header.cta} variant="primary" className={s.cta} />
      </div>
    </header>
  )
}
