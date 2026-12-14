import { comoReservar } from '../content/copy'
import { CtaLink } from '../components/CtaLink'

export function ComoReservar() {
  return (
    <section id="como-reservar" aria-labelledby="como-reservar-titulo">
      <h2 id="como-reservar-titulo">{comoReservar.headline}</h2>
      <p>{comoReservar.subheadline}</p>
      <ol>
        {comoReservar.passos.map((p) => (
          <li key={p.titulo}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      <p>{comoReservar.observacao}</p>
      <p>
        <CtaLink cta={comoReservar.ctaFormulario} /> <CtaLink cta={comoReservar.ctaWhatsapp} />
      </p>
    </section>
  )
}
