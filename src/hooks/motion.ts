// Movimento da Opção 5 (design/handoff.md, seção 5): anime.js v5, só traço SVG / transform / opacity.
// Com prefers-reduced-motion: reduce, nenhuma chamada de anime.js: ícones e linhas ficam completos.
import { useEffect, useSyncExternalStore } from 'react'
import type { RefObject } from 'react'
import { animate } from 'animejs/animation'
import { createDrawable } from 'animejs/svg'
import { createScope } from 'animejs/scope'
import { stagger } from 'animejs/utils'
import type { AnimationParams } from 'animejs'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(callback: () => void) {
  const mql = window.matchMedia(QUERY)
  mql.addEventListener('change', callback)
  return () => mql.removeEventListener('change', callback)
}

const getSnapshot = () => window.matchMedia(QUERY).matches

/** true quando o usuário pede movimento reduzido (e acompanha mudanças ao vivo). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => true)
}

/** Parâmetros padrão do "desenhar" de ícones (900ms, inOutQuad, stagger 120 entre paths). */
export const drawIn = (): AnimationParams => ({ draw: ['0 0', '0 1'], duration: 900, ease: 'inOutQuad', delay: stagger(120) })

type DrawOptions = {
  /** true = desenha no mount (acima da dobra). false = ao entrar na tela (IntersectionObserver). */
  immediate?: boolean
  threshold?: number
}

/**
 * Desenha os traços dos `svg.draw` dentro de `ref`.
 * O HTML traz os ícones completos; o "apagar" acontece só aqui, no mount, com JS e sem redução de movimento.
 */
export function useDrawOnView(ref: RefObject<HTMLElement | null>, { immediate = false, threshold = 0.4 }: DrawOptions = {}) {
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = ref.current
    if (reduced || !root) return
    const icones = Array.from(root.querySelectorAll<SVGSVGElement>('svg.draw'))
    if (icones.length === 0) return

    let io: IntersectionObserver | undefined
    const scope = createScope({ root }).add((self) => {
      const drawables = new Map<Element, ReturnType<typeof createDrawable>>()
      for (const svg of icones) {
        const d = createDrawable(svg.querySelectorAll('path'))
        animate(d, { draw: '0 0', duration: 0 })
        drawables.set(svg, d)
      }

      // Métodos registrados no scope: animações disparadas depois (pelo observer) também são revertidas.
      self?.add('desenhar', (alvo: Element) => {
        const d = drawables.get(alvo)
        if (d) animate(d, drawIn())
      })

      if (immediate) {
        for (const svg of icones) animate(drawables.get(svg)!, drawIn())
      }
    })

    if (!immediate) {
      io = new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            if (!en.isIntersecting) continue
            io?.unobserve(en.target)
            scope.methods.desenhar(en.target)
          }
        },
        { threshold },
      )
      for (const svg of icones) io.observe(svg)
    }

    return () => {
      io?.disconnect()
      scope.revert()
    }
  }, [ref, reduced, immediate, threshold])
}
