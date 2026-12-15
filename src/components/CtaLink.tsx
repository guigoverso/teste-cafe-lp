import { linkPendente, type Cta } from '../content/copy'
import { StrokeIcon } from './StrokeIcon'

export type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'light'

type Props = {
  cta: Cta
  /** Aplica `.btn .btn-<variante>`. Sem variante, é um link comum. */
  variant?: BtnVariant
  className?: string
  /** Ícone de WhatsApp à esquerda (padrão: automático para links wa.me em botões). */
  whatsappIcon?: boolean
}

export function CtaLink({ cta, variant, className, whatsappIcon }: Props) {
  // Destino ainda sem o dado do cliente: botão não aparece; link de texto vira texto simples.
  if (linkPendente(cta.href)) return variant ? null : <span className={className}>{cta.label}</span>

  const cls = [variant ? `btn btn-${variant}` : '', className ?? ''].filter(Boolean).join(' ') || undefined
  const ehWhatsapp = cta.href.startsWith('https://wa.me/')
  const icone = whatsappIcon ?? (Boolean(variant) && ehWhatsapp)

  const conteudo = (
    <>
      {icone && <StrokeIcon name="whatsapp" />}
      {cta.label}
    </>
  )

  if (cta.externo) {
    return (
      <a className={cls} href={cta.href} target="_blank" rel="noopener noreferrer">
        {conteudo}
        <span className="visually-hidden"> (abre em nova aba)</span>
      </a>
    )
  }
  return (
    <a className={cls} href={cta.href}>
      {conteudo}
    </a>
  )
}
