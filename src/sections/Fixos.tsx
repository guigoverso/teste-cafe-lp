import { fixos, linkPendente } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { StrokeIcon } from '../components/StrokeIcon'
import s from './Fixos.module.css'

// ≥ 768px: botão flutuante de WhatsApp. < 768px: barra inferior com Reservar + WhatsApp.
export function Fixos() {
  const wa = fixos.whatsappFlutuante
  return (
    <>
      {!linkPendente(wa.href) && (
        <aside aria-label={wa.label}>
          <a className={s.float} href={wa.href} target="_blank" rel="noopener noreferrer" aria-label={`${wa.label} (abre em nova aba)`}>
            <StrokeIcon name="whatsapp" />
          </a>
        </aside>
      )}
      <nav aria-label={fixos.barraMobileLabel} className={s.bar}>
        {fixos.barraMobile.map((c, i) => (
          <CtaLink key={c.label} cta={c} variant={i === 0 ? 'primary' : 'secondary'} />
        ))}
      </nav>
    </>
  )
}
