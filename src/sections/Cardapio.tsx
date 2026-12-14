import { cardapio } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { Img } from '../components/Img'
import s from './Cardapio.module.css'

export function Cardapio() {
  return (
    <section id="cardapio" className="bg-paper" aria-labelledby="cardapio-titulo">
      <div className={`container ${s.layout}`}>
        <div className={s.photo}>
          <ShapedImg slot="cardapio-1" shape="arch" className={s.arch} />
        </div>
        <div>
          <div className="section-head">
            <p className="eyebrow">{cardapio.eyebrow}</p>
            <h2 id="cardapio-titulo">{cardapio.headline}</h2>
            <p className="lead">{cardapio.subheadline}</p>
          </div>
          <ul className={s.cards}>
            {cardapio.itens.map((item, i) => {
              const destaque = i === 0
              const corpo = (
                <>
                  <div className={s.top}>
                    <h3>{item.nome}</h3>
                    {item.preco && <span className={s.price}>{item.preco}</span>}
                  </div>
                  <p>{item.descricao}</p>
                  {item.selos.length > 0 && (
                    <ul className={s.tags} aria-label="Selos">
                      {item.selos.map((selo) => (
                        <li key={selo}>{selo}</li>
                      ))}
                    </ul>
                  )}
                </>
              )
              return (
                <li key={i} className={destaque ? `${s.card} ${s.feature}` : s.card}>
                  {destaque ? (
                    <>
                      <Img slot="cardapio-2" className={s.featureImg} />
                      <div className={s.featureBody}>{corpo}</div>
                    </>
                  ) : (
                    corpo
                  )}
                </li>
              )
            })}
          </ul>
          <p className={s.legend}>{cardapio.selosLegenda}</p>
          <div className={`btn-row ${s.actions}`}>
            <CtaLink cta={cardapio.ctaCardapio} variant="ghost" />
            <CtaLink cta={cardapio.ctaReserva} variant="primary" />
          </div>
        </div>
      </div>
    </section>
  )
}
