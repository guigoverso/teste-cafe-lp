import { rodape } from '../content/copy'
import { imageCredits, requiredAttributions } from '../content/credits'

// Créditos das fotos (src/content/credits.ts, gerado pelo Buscador a partir de credits.json).
// Se alguma licença exigir atribuição (CC BY / BY-SA), a lista já começa aberta.

const urlSegura = (u: string) => (/^https:\/\//.test(u) ? u : undefined)

function LinkExterno({ href, children }: { href: string; children: string }) {
  const url = urlSegura(href)
  if (!url) return <>{children}</>
  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (abre em nova aba)</span>
    </a>
  )
}

type Props = { open: boolean; onToggle: (open: boolean) => void; className?: string }

export function Creditos({ open, onToggle, className }: Props) {
  if (imageCredits.length === 0) return null
  const aberto = open || requiredAttributions.length > 0

  return (
    <details id="creditos" className={className} open={aberto} onToggle={(e) => onToggle(e.currentTarget.open)}>
      <summary>{rodape.creditosTitulo}</summary>
      <ul>
        {imageCredits.map((c) => (
          <li key={c.slot}>
            {c.slot}: {rodape.creditosImagem} <LinkExterno href={c.authorUrl}>{c.author}</LinkExterno>{' '}
            {rodape.creditosNo} <LinkExterno href={c.pageUrl}>{c.source}</LinkExterno>
            {' · '}
            <LinkExterno href={c.licenseUrl}>{c.license}</LinkExterno>
          </li>
        ))}
      </ul>
    </details>
  )
}
