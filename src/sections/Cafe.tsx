import { useRef } from 'react'
import { cafe } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { StrokeIcon } from '../components/StrokeIcon'
import type { IconName } from '../components/StrokeIcon'
import { useDrawOnView } from '../hooks/motion'
import s from './Cafe.module.css'

const ICONES: IconName[] = ['grao', 'chama', 'relogio', 'filtro']

export function Cafe() {
  const ref = useRef<HTMLElement>(null)
  useDrawOnView(ref)

  return (
    <section ref={ref} id="cafe" aria-labelledby="cafe-titulo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{cafe.eyebrow}</p>
          <h2 id="cafe-titulo">{cafe.headline}</h2>
          <p className="lead">{cafe.subheadline}</p>
        </div>
        <div className={s.layout}>
          <div>
            <ol className={s.steps}>
              {cafe.passos.map((p, i) => (
                <li key={p.titulo}>
                  <StrokeIcon name={ICONES[i] ?? 'grao'} draw />
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <p className={s.note}>
              <StrokeIcon name="folha" draw />
              <span>
                <strong>{cafe.notaTitulo}</strong> {cafe.nota}
              </span>
            </p>
            <div className={`btn-row ${s.cta}`}>
              <CtaLink cta={cafe.cta} variant="primary" />
            </div>
          </div>
          <div className={s.photos}>
            <ShapedImg slot="cafe-1" shape="arch" className={s.arch} />
            <ShapedImg slot="cafe-2" shape="round" className={s.round} />
          </div>
        </div>
      </div>
    </section>
  )
}
