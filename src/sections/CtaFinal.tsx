import { ctaFinal } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import s from './CtaFinal.module.css'

export function CtaFinal() {
  return (
    <section id="cta-final" className={`on-dark ${s.cta}`} aria-labelledby="cta-final-titulo">
      <div className={`container ${s.grid}`}>
        <ShapedImg slot="cta-final-1" shape="round" className={s.round} />
        <div className={s.copy}>
          <h2 id="cta-final-titulo">{ctaFinal.headline}</h2>
          <p>{ctaFinal.subheadline}</p>
          <div className={`btn-row btn-row--stack ${s.row}`}>
            <CtaLink cta={ctaFinal.ctaPrincipal} variant="light" />
            <CtaLink cta={ctaFinal.ctaSecundario} variant="secondary" />
          </div>
        </div>
      </div>
    </section>
  )
}
