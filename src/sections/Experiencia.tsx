import { useRef } from 'react'
import { experiencia } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { StrokeIcon } from '../components/StrokeIcon'
import type { IconName } from '../components/StrokeIcon'
import { useDrawOnView } from '../hooks/motion'
import s from './Experiencia.module.css'

const ICONES: IconName[] = ['prato', 'coracao', 'grupo', 'notebook']

export function Experiencia() {
  const ref = useRef<HTMLElement>(null)
  useDrawOnView(ref)

  return (
    <section ref={ref} id="experiencia" className="bg-paper" aria-labelledby="experiencia-titulo">
      <div className={`container ${s.grid}`}>
        <div className={s.photos}>
          <ShapedImg slot="experiencia-2" shape="arch" className={s.arch} />
          <ShapedImg slot="experiencia-1" shape="round" className={s.round} />
        </div>
        <div>
          <div className="section-head">
            <p className="eyebrow">{experiencia.eyebrow}</p>
            <h2 id="experiencia-titulo">{experiencia.headline}</h2>
            <p className="lead">{experiencia.subheadline}</p>
          </div>
          <ul className={s.cards}>
            {experiencia.ocasioes.map((o, i) => (
              <li key={o.titulo} className={s.card}>
                <span className="ico-badge">
                  <StrokeIcon name={ICONES[i] ?? 'xicara'} draw />
                </span>
                <h3>{o.titulo}</h3>
                <p>{o.texto}</p>
              </li>
            ))}
          </ul>
          <div className={s.cta}>
            <CtaLink cta={experiencia.cta} variant="primary" />
          </div>
        </div>
      </div>
    </section>
  )
}
