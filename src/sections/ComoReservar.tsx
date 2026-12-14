import { useEffect, useId, useRef } from 'react'
import { animate } from 'animejs/animation'
import { createDrawable } from 'animejs/svg'
import { createScope } from 'animejs/scope'
import { onScroll } from 'animejs/events'
import { comoReservar } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { StrokeIcon } from '../components/StrokeIcon'
import type { IconName } from '../components/StrokeIcon'
import { useDrawOnView, useReducedMotion } from '../hooks/motion'
import s from './ComoReservar.module.css'

const ICONES: IconName[] = ['calendario', 'mensagemCheck', 'xicara']
const PATH_H = 'M10 50C150 0 250 0 400 30S650 60 790 10'
const PATH_V = 'M24 0C44 100 4 200 24 260S44 360 24 400'

export function ComoReservar() {
  const ref = useRef<HTMLElement>(null)
  const stepsRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const maskH = `rota-h-${uid}`
  const maskV = `rota-v-${uid}`
  useDrawOnView(ref)

  // Linha pontilhada revelada conforme a rolagem (a máscara é "desenhada"). Com redução: linha inteira.
  useEffect(() => {
    const root = ref.current
    const steps = stepsRef.current
    if (reduced || !root || !steps) return
    const scope = createScope({ root }).add(() => {
      root.querySelectorAll<SVGPathElement>(`.${s.reveal}`).forEach((path) => {
        animate(createDrawable(path), {
          draw: ['0 0', '0 1'],
          ease: 'linear',
          autoplay: onScroll({ target: steps, enter: 'bottom top', leave: 'center bottom', sync: true }),
        })
      })
    })
    return () => scope.revert()
  }, [reduced])

  return (
    <section ref={ref} id="como-reservar" className="bg-sage" aria-labelledby="como-reservar-titulo">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">{comoReservar.eyebrow}</p>
          <h2 id="como-reservar-titulo">{comoReservar.headline}</h2>
          <p>{comoReservar.subheadline}</p>
        </div>

        <div className={s.wrap}>
          <svg className={`${s.route} ${s.routeH}`} viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <mask id={maskH} maskUnits="userSpaceOnUse" x="0" y="0" width="800" height="60">
                <path className={s.reveal} d={PATH_H} />
              </mask>
            </defs>
            <path className={s.dots} mask={`url(#${maskH})`} d={PATH_H} />
          </svg>
          <svg className={`${s.route} ${s.routeV}`} viewBox="0 0 48 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs>
              <mask id={maskV} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="400">
                <path className={s.reveal} d={PATH_V} />
              </mask>
            </defs>
            <path className={s.dots} mask={`url(#${maskV})`} d={PATH_V} />
          </svg>

          <ol ref={stepsRef} className={s.steps}>
            {comoReservar.passos.map((p, i) => (
              <li key={p.titulo}>
                <span className={`ico-badge ${s.badge}`}>
                  <StrokeIcon name={ICONES[i] ?? 'xicara'} draw />
                </span>
                <div className={s.txt}>
                  <span className={s.num}>
                    {comoReservar.passoLabel} {i + 1}
                  </span>
                  {/* Título + texto formam uma frase só (como no mockup). */}
                  <p>
                    <strong>{p.titulo}</strong> {p.texto}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className={s.note}>{comoReservar.observacao}</p>
        <div className={`btn-row btn-row--stack ${s.cta}`}>
          <CtaLink cta={comoReservar.ctaFormulario} variant="primary" />
          <CtaLink cta={comoReservar.ctaWhatsapp} variant="secondary" />
        </div>
      </div>
    </section>
  )
}
