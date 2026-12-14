import { rodape } from '../content/copy'
import { CtaLink } from '../components/CtaLink'

export function Rodape() {
  return (
    <footer id="rodape">
      <p>{rodape.logo}</p>
      <p>{rodape.nome}</p>
      <address>
        <p>{rodape.endereco}</p>
        <p>{rodape.horarios}</p>
      </address>
      <nav aria-label={rodape.contatosLabel}>
        <ul>
          {rodape.contatos.map((c) => (
            <li key={c.label}>
              <CtaLink cta={c} />
            </li>
          ))}
        </ul>
      </nav>
      <p>{rodape.cnpj}</p>
      <p>
        <CtaLink cta={rodape.politica} />
      </p>
      <p>{rodape.copyright}</p>
      <p>{rodape.creditos}</p>
    </footer>
  )
}
