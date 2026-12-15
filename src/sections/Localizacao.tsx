import { useRef } from 'react'
import { linkPendente, localizacao } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { StrokeIcon } from '../components/StrokeIcon'
import type { IconName } from '../components/StrokeIcon'
import { useDrawOnView } from '../hooks/motion'
import s from './Localizacao.module.css'

const ICONES: IconName[] = ['pin', 'relogio', 'estacionamento', 'acessibilidade']

export function Localizacao() {
  const ref = useRef<HTMLElement>(null)
  useDrawOnView(ref)
  const mapa = localizacao.ctaMapa

  return (
    <section ref={ref} id="localizacao" className="bg-paper" aria-labelledby="localizacao-titulo">
      <div className={`container ${s.layout}`}>
        <div>
          <div className="section-head">
            <p className="eyebrow">{localizacao.eyebrow}</p>
            <h2 id="localizacao-titulo">{localizacao.headline}</h2>
            <p className="lead">{localizacao.subheadline}</p>
          </div>
          <ul className={s.list}>
            {localizacao.itens.map((item, i) => (
              <li key={item.rotulo}>
                <StrokeIcon name={ICONES[i] ?? 'pin'} draw />
                <span>
                  <strong>{item.rotulo}</strong>
                  {item.valor}
                </span>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <CtaLink cta={mapa} variant="ghost" />
            <CtaLink cta={localizacao.ctaReserva} variant="primary" />
          </div>
        </div>
        <div className={s.visual}>
          <ShapedImg slot="localizacao-1" shape="arch" className={s.arch} />
          {/* Sem iframe: a CSP não libera frame-src. O cartão leva ao Google Maps (quando o link existir). */}
          {linkPendente(mapa.href) ? (
            <div className={s.map}>
              <StrokeIcon name="pin" />
              <strong>{localizacao.mapaCartao.titulo}</strong>
              <span>{localizacao.mapaCartao.endereco}</span>
            </div>
          ) : (
            <a className={s.map} href={mapa.href} target="_blank" rel="noopener noreferrer">
              <StrokeIcon name="pin" />
              <strong>{localizacao.mapaCartao.titulo}</strong>
              <span>{localizacao.mapaCartao.endereco}</span>
              <span className="visually-hidden"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
