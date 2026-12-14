import { depoimentos } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import s from './Depoimentos.module.css'

// Só é renderizada quando depoimentos.publicar === true (ver App.tsx e copy.ts).
// Nunca usar textos de exemplo: só depoimentos reais e autorizados.
export function Depoimentos() {
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">{depoimentos.eyebrow}</p>
          <h2 id="depoimentos-titulo">{depoimentos.headline}</h2>
          <p className="lead">{depoimentos.subheadline}</p>
          <p className={s.nota}>{depoimentos.nota}</p>
        </div>
        <ul className={s.reviews}>
          {depoimentos.itens.map((d, i) => (
            <li key={i}>
              <figure className={s.review}>
                <blockquote>
                  <p>{d.texto}</p>
                </blockquote>
                <figcaption>
                  {d.autor} · {d.fonte}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className={`btn-row ${s.cta}`}>
          <CtaLink cta={depoimentos.cta} variant="ghost" />
        </div>
      </div>
    </section>
  )
}
