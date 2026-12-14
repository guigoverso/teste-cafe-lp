import { faq } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import s from './Faq.module.css'

export function Faq() {
  return (
    <section id="faq" className="bg-paper" aria-labelledby="faq-titulo">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-titulo">{faq.headline}</h2>
        </div>
        <div className={s.list}>
          {faq.itens.map((item, i) => (
            <details key={item.pergunta} className={s.item} open={i === 0}>
              <summary>
                <h3>{item.pergunta}</h3>
                <span className={s.plus} aria-hidden="true" />
              </summary>
              <p className={s.ans}>{item.resposta}</p>
            </details>
          ))}
        </div>
        <div className={`btn-row ${s.cta}`}>
          <CtaLink cta={faq.cta} variant="secondary" />
        </div>
      </div>
    </section>
  )
}
