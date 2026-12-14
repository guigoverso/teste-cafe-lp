import { faq } from '../content/copy'
import { CtaLink } from '../components/CtaLink'

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo">
      <h2 id="faq-titulo">{faq.headline}</h2>
      {faq.itens.map((item) => (
        <details key={item.pergunta}>
          <summary>
            <h3>{item.pergunta}</h3>
          </summary>
          <p>{item.resposta}</p>
        </details>
      ))}
      <p>
        <CtaLink cta={faq.cta} />
      </p>
    </section>
  )
}
