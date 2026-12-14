import { localizacao } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Img } from '../components/Img'

export function Localizacao() {
  return (
    <section id="localizacao" aria-labelledby="localizacao-titulo">
      <h2 id="localizacao-titulo">{localizacao.headline}</h2>
      <p>{localizacao.subheadline}</p>
      <dl>
        {localizacao.itens.map((item) => (
          <div key={item.rotulo}>
            <dt>{item.rotulo}</dt>
            <dd>{item.valor}</dd>
          </div>
        ))}
      </dl>
      <Img slot="localizacao-1" />
      <p>
        <CtaLink cta={localizacao.ctaMapa} /> <CtaLink cta={localizacao.ctaReserva} />
      </p>
    </section>
  )
}
