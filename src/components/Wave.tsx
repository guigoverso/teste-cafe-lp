type Cor = 'linen' | 'paper' | 'sage' | 'coffee'

const FORMAS = {
  crista: 'M0 32c160-28 320-28 480 0s320 28 480 0 320-28 480 0v24H0z',
  vale: 'M0 24c240 32 480 32 720 0s480-32 720 0v32H0z',
} as const

type Props = {
  from: Exclude<Cor, 'coffee'>
  to: Cor
  shape: keyof typeof FORMAS
}

// Onda divisória entre seções: fundo = cor da seção anterior, preenchimento = cor da próxima.
export function Wave({ from, to, shape }: Props) {
  return (
    <svg
      className={`wave wave--from-${from} wave--to-${to}`}
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={FORMAS[shape]} />
    </svg>
  )
}
