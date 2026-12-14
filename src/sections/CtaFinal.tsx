import { ctaFinal } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function CtaFinal() {
  return (
    <section id="cta-final" aria-labelledby="cta-final-titulo">
      <h2 id="cta-final-titulo">{ctaFinal.headline}</h2>
      <p>{ctaFinal.subheadline}</p>
      <p>
        <CtaLink cta={ctaFinal.ctaPrincipal} /> <CtaLink cta={ctaFinal.ctaSecundario} />
      </p>
      <Img slot="cta-final-1" />
    </section>
  )
}
