import { useState } from 'react'
import { rodape } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { Creditos } from '../components/Creditos'
import s from './Rodape.module.css'

export function Rodape() {
  const [creditosAbertos, setCreditosAbertos] = useState(false)

  return (
    <footer id="rodape" className={s.footer}>
      <div className="container">
        <div className={s.cols}>
          <div>
            <h3>{rodape.nome}</h3>
            <address>
              <p>{rodape.endereco}</p>
              <p>{rodape.horarios}</p>
            </address>
          </div>
          <nav aria-labelledby="rodape-contato">
            <h3 id="rodape-contato">{rodape.contatosLabel}</h3>
            <ul>
              {rodape.contatos.map((c) => (
                <li key={c.label}>
                  <CtaLink cta={c} />
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>{rodape.infoLabel}</h3>
            <ul>
              <li>
                <CtaLink cta={rodape.politica} />
              </li>
              <li>
                <a href="#creditos" onClick={() => setCreditosAbertos(true)}>
                  {rodape.creditosLink}
                </a>
              </li>
              <li>{rodape.cnpj}</li>
            </ul>
          </div>
        </div>
        <div className={s.legal}>
          <p>
            {rodape.copyright} {rodape.creditosResumo}
          </p>
          <Creditos open={creditosAbertos} onToggle={setCreditosAbertos} className={s.creditos} />
        </div>
      </div>
    </footer>
  )
}
