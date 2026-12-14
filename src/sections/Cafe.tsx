import { cafe } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function Cafe() {
  return (
    <section id="cafe" aria-labelledby="cafe-titulo">
      <h2 id="cafe-titulo">{cafe.headline}</h2>
      <p>{cafe.subheadline}</p>
      <ol>
        {cafe.passos.map((p) => (
          <li key={p.titulo}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      <p>{cafe.nota}</p>
      <Img slot="cafe-1" />
      <Img slot="cafe-2" />
      <Img slot="cafe-3" />
      <p>
        <CtaLink cta={cafe.cta} />
      </p>
    </section>
  )
}
