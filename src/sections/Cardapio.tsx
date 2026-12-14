import { cardapio } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function Cardapio() {
  return (
    <section id="cardapio" aria-labelledby="cardapio-titulo">
      <h2 id="cardapio-titulo">{cardapio.headline}</h2>
      <p>{cardapio.subheadline}</p>
      <ul>
        {cardapio.itens.map((item, i) => (
          <li key={i}>
            <article>
              <h3>{item.nome}</h3>
              <p>{item.descricao}</p>
              {item.preco && <p>{item.preco}</p>}
              {item.selos.length > 0 && (
                <ul aria-label="Selos">
                  {item.selos.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        ))}
      </ul>
      <p>{cardapio.selosLegenda}</p>
      <Img slot="cardapio-1" />
      <Img slot="cardapio-2" />
      <p>
        <CtaLink cta={cardapio.ctaCardapio} /> <CtaLink cta={cardapio.ctaReserva} />
      </p>
    </section>
  )
}
