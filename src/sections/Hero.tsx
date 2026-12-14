import { hero } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-titulo">
      <h1 id="hero-titulo">{hero.headline}</h1>
      <p>{hero.subheadline}</p>
      <ul aria-label={hero.selosLabel}>
        {hero.selos.map((selo) => (
          <li key={selo}>{selo}</li>
        ))}
      </ul>
      <p>
        <CtaLink cta={hero.ctaPrincipal} /> <CtaLink cta={hero.ctaSecundario} />
      </p>
      <Img slot="hero-1" priority sizes="100vw" />
    </section>
  )
}
