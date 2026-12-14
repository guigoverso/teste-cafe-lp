import { fixos } from '../content/copy'
import { CtaLink } from '../components/CtaLink'

// Botão flutuante de WhatsApp + barra fixa inferior no mobile (estilizados no modo implementação).
export function Fixos() {
  return (
    <>
      <CtaLink cta={fixos.whatsappFlutuante} className="whatsapp-flutuante" />
      <nav aria-label={fixos.barraMobileLabel} className="barra-mobile">
        <ul>
          {fixos.barraMobile.map((c) => (
            <li key={c.label}>
              <CtaLink cta={c} />
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
