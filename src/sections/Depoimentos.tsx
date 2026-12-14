import { depoimentos } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

// Só é renderizada quando depoimentos.publicar === true (ver App.tsx e copy.ts).
export function Depoimentos() {
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-titulo">
      <h2 id="depoimentos-titulo">{depoimentos.headline}</h2>
      <p>{depoimentos.subheadline}</p>
      <p>{depoimentos.nota}</p>
      <ul>
        {depoimentos.itens.map((d, i) => (
          <li key={i}>
            <figure>
              <blockquote>
                <p>{d.texto}</p>
              </blockquote>
              <figcaption>
                {d.autor} — {d.fonte}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <Img slot="depoimentos-1" />
      <p>
        <CtaLink cta={depoimentos.cta} />
      </p>
    </section>
  )
}
