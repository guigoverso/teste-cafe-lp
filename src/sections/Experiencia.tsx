import { experiencia } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function Experiencia() {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo">
      <h2 id="experiencia-titulo">{experiencia.headline}</h2>
      <p>{experiencia.subheadline}</p>
      <ul>
        {experiencia.ocasioes.map((o) => (
          <li key={o.titulo}>
            <h3>{o.titulo}</h3>
            <p>{o.texto}</p>
          </li>
        ))}
      </ul>
      <Img slot="experiencia-1" />
      <Img slot="experiencia-2" />
      <Img slot="experiencia-3" />
      <p>
        <CtaLink cta={experiencia.cta} />
      </p>
    </section>
  )
}
