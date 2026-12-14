import type { Cta } from '../content/copy'

type Props = { cta: Cta; className?: string }

export function CtaLink({ cta, className }: Props) {
  if (cta.externo) {
    return (
      <a className={className} href={cta.href} target="_blank" rel="noopener noreferrer">
        {cta.label}
        <span className="visually-hidden"> (abre em nova aba)</span>
      </a>
    )
  }
  return (
    <a className={className} href={cta.href}>
      {cta.label}
    </a>
  )
}
