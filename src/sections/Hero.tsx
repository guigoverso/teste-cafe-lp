import { useEffect, useRef } from 'react'
import { animate } from 'animejs/animation'
import { createDrawable } from 'animejs/svg'
import { createScope } from 'animejs/scope'
import { stagger } from 'animejs/utils'
import { hero } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { StrokeIcon } from '../components/StrokeIcon'
import type { IconName } from '../components/StrokeIcon'
import { useDrawOnView, useReducedMotion } from '../hooks/motion'
import s from './Hero.module.css'

const ICONES_SELOS: IconName[] = ['grao', 'filtro', 'calendarioCheck']

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  // Selos e folha: desenham no load (acima da dobra).
  useDrawOnView(ref, { immediate: true })

  // Xícara do badge (desenho) + vapor em loop, pausado quando o hero sai da tela.
  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    let io: IntersectionObserver | undefined
    const scope = createScope({ root }).add(() => {
      const xicara = createDrawable(root.querySelectorAll(`.${s.cup} path`))
      animate(xicara, { draw: '0 0', duration: 0 })
      animate(xicara, { draw: ['0 0', '0 1'], duration: 1100, ease: 'inOutQuad', delay: stagger(150, { start: 200 }) })

      const vapor = animate(root.querySelectorAll(`.${s.steam} path`), {
        y: [{ to: -6, duration: 1400 }, { to: 0, duration: 1400 }],
        x: [{ to: 2, duration: 1400 }, { to: -1, duration: 1400 }],
        opacity: [{ to: 0.35, duration: 1400 }, { to: 1, duration: 1400 }],
        ease: 'inOutSine',
        delay: stagger(450),
        loop: true,
      })
      io = new IntersectionObserver(([en]) => {
        if (en?.isIntersecting) vapor.play()
        else vapor.pause()
      })
      io.observe(root)
    })
    return () => {
      io?.disconnect()
      scope.revert()
    }
  }, [reduced])

  return (
    <section ref={ref} id="hero" className={s.hero} aria-labelledby="hero-titulo">
      <div className={`container ${s.grid}`}>
        <div className={s.copy}>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-titulo">
            {hero.headline} <em>{hero.headlineDestaque}</em>
          </h1>
          <p className="lead">{hero.subheadline}</p>
          <ul className={s.seals} aria-label={hero.selosLabel}>
            {hero.selos.map((selo, i) => (
              <li key={selo}>
                <StrokeIcon name={ICONES_SELOS[i] ?? 'grao'} draw />
                {selo}
              </li>
            ))}
          </ul>
          <div className="btn-row btn-row--stack">
            <CtaLink cta={hero.ctaPrincipal} variant="primary" />
            <CtaLink cta={hero.ctaSecundario} variant="secondary" />
          </div>
        </div>

        <div className={s.visual}>
          <ShapedImg slot="hero-1" shape="arch" priority className={s.arch} />
          <p className={s.note}>{hero.etiqueta}</p>
          <div className={s.badge} aria-hidden="true">
            <svg viewBox="0 0 96 96" focusable="false">
              <g className={s.steam}>
                <path d="M36 30c-5-6 5-10 0-16" />
                <path d="M48 28c-5-6 5-10 0-18" />
                <path d="M60 30c-5-6 5-10 0-16" />
              </g>
              <g className={s.cup}>
                <path d="M22 42h52v14a26 26 0 0 1-26 26a26 26 0 0 1-26-26z" />
                <path d="M74 48h5a9 9 0 0 1 0 18h-7" />
                <path d="M14 88h68" />
              </g>
            </svg>
          </div>
          <StrokeIcon name="folha" draw className={s.leaf} />
        </div>
      </div>
    </section>
  )
}
