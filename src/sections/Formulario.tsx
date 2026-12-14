import { useId, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { formulario, regrasReserva, rodape } from '../content/copy'
import { CtaLink } from '../components/CtaLink'
import { ShapedImg } from '../components/ShapedImg'
import { StrokeIcon } from '../components/StrokeIcon'
import s from './Formulario.module.css'

type Campos = {
  nome: string
  whatsapp: string
  email: string
  data: string
  horario: string
  pessoas: string
  ocasiao: string
  observacoes: string
  consentimento: boolean
  website: string // honeypot
}

type Erros = Partial<Record<keyof Campos, string>>
type Estado = 'idle' | 'enviando' | 'sucesso' | 'erro'

const VAZIO: Campos = {
  nome: '',
  whatsapp: '',
  email: '',
  data: '',
  horario: '',
  pessoas: '',
  ocasiao: '',
  observacoes: '',
  consentimento: false,
  website: '',
}

const NOME_RE = /^[\p{L}][\p{L}\s'-]*$/u
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const OPCAO_GRUPO = 'mais'

function hojeISO(offsetDias = 0): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDias)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dia}`
}

function gerarHorarios(inicio: string, fim: string): string[] {
  const [hi, mi] = inicio.split(':').map(Number)
  const [hf, mf] = fim.split(':').map(Number)
  const lista: string[] = []
  for (let t = hi * 60 + mi; t <= hf * 60 + mf; t += 30) {
    lista.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`)
  }
  return lista
}

function mascaraTelefone(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

// "E-mail (opcional)" → "E-mail" + marcador "(opcional)" com peso normal.
function Rotulo({ texto }: { texto: string }) {
  const m = /^(.*?)\s*(\(opcional\))$/.exec(texto)
  if (!m) return <>{texto}</>
  return (
    <>
      {m[1]} <span className={s.opt}>{m[2]}</span>
    </>
  )
}

function validar(c: Campos, horarios: string[]): Erros {
  const e: Erros = {}
  const nome = c.nome.trim()
  if (nome.length < 2 || nome.length > 80 || !NOME_RE.test(nome)) e.nome = formulario.erros.nome
  const tel = c.whatsapp.replace(/\D/g, '')
  if (tel.length < 10 || tel.length > 11) e.whatsapp = formulario.erros.whatsapp
  const email = c.email.trim()
  if (email && (email.length > 120 || !EMAIL_RE.test(email))) e.email = formulario.erros.email
  if (!c.data || c.data < hojeISO() || c.data > hojeISO(regrasReserva.antecedenciaMaxDias)) {
    e.data = formulario.erros.data
  }
  if (!horarios.includes(c.horario)) e.horario = formulario.erros.horario
  if (c.pessoas === OPCAO_GRUPO) e.pessoas = formulario.erros.pessoasMais
  else {
    const n = Number(c.pessoas)
    if (!Number.isInteger(n) || n < 1 || n > regrasReserva.maxPessoas) e.pessoas = formulario.erros.pessoas
  }
  if (c.observacoes.length > 500) e.observacoes = formulario.erros.observacoes
  if (!c.consentimento) e.consentimento = formulario.erros.consentimento
  return e
}

export function Formulario() {
  const uid = useId()
  const id = (campo: string) => `${uid}-${campo}`
  const [campos, setCampos] = useState<Campos>(VAZIO)
  const [erros, setErros] = useState<Erros>({})
  const [estado, setEstado] = useState<Estado>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)

  const horarios = useMemo(
    () => gerarHorarios(regrasReserva.horarioAbertura, regrasReserva.ultimoHorario),
    [],
  )
  const pessoasOpcoes = useMemo(
    () => Array.from({ length: regrasReserva.maxPessoas }, (_, i) => String(i + 1)),
    [],
  )
  const c = formulario.campos

  function atualizar(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    let novo: string | boolean = value
    if (e.target instanceof HTMLInputElement && e.target.type === 'checkbox') novo = e.target.checked
    if (name === 'whatsapp') novo = mascaraTelefone(value)
    setCampos((prev) => ({ ...prev, [name]: novo }))
    if (erros[name as keyof Campos]) {
      setErros((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (estado === 'enviando') return
    const encontrados = validar(campos, horarios)
    setErros(encontrados)
    const primeiro = Object.keys(encontrados)[0]
    if (primeiro) {
      formRef.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus()
      return
    }

    setEstado('enviando')
    try {
      const resp = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...campos,
          nome: campos.nome.trim(),
          email: campos.email.trim(),
          whatsapp: campos.whatsapp.replace(/\D/g, ''),
          pessoas: Number(campos.pessoas),
        }),
      })
      if (!resp.ok) throw new Error('falha no envio')
      setEstado('sucesso')
      setCampos(VAZIO)
    } catch {
      setEstado('erro')
    }
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  const ariaCampo = (campo: keyof Campos, dica?: string) => {
    const descr = [dica, erros[campo] ? id(`${campo}-erro`) : undefined].filter(Boolean).join(' ')
    return {
      id: id(campo),
      name: campo,
      'aria-invalid': erros[campo] ? true : undefined,
      'aria-describedby': descr || undefined,
    } as const
  }

  const erro = (campo: keyof Campos) =>
    erros[campo] ? (
      <p id={id(`${campo}-erro`)} className={s.err}>
        {erros[campo]}
      </p>
    ) : null

  const campoCls = (campo: keyof Campos, full = false) =>
    [s.field, full ? s.full : '', erros[campo] ? s.invalid : ''].filter(Boolean).join(' ')

  const temErros = Object.values(erros).some(Boolean)
  const enviando = estado === 'enviando'

  return (
    <section id="formulario" aria-labelledby="formulario-titulo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{formulario.eyebrow}</p>
          <h2 id="formulario-titulo">{formulario.headline}</h2>
          <p className="lead">{formulario.subheadline}</p>
        </div>

        <div className={s.layout}>
          <div className={s.card}>
            <form ref={formRef} noValidate onSubmit={enviar} aria-describedby={temErros ? id('resumo') : undefined}>
              {temErros && (
                <p id={id('resumo')} className={s.resumo}>
                  {formulario.erros.resumo}
                </p>
              )}

              <div className={s.grid}>
                <div className={campoCls('nome', true)}>
                  <label htmlFor={id('nome')}>
                    <Rotulo texto={c.nome} />
                  </label>
                  <input
                    {...ariaCampo('nome')}
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    value={campos.nome}
                    onChange={atualizar}
                  />
                  {erro('nome')}
                </div>

                <div className={campoCls('whatsapp')}>
                  <label htmlFor={id('whatsapp')}>
                    <Rotulo texto={c.whatsapp} />
                  </label>
                  <input
                    {...ariaCampo('whatsapp', id('whatsapp-dica'))}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    required
                    maxLength={15}
                    value={campos.whatsapp}
                    onChange={atualizar}
                  />
                  <p id={id('whatsapp-dica')} className={s.hint}>
                    {c.whatsappDica}
                  </p>
                  {erro('whatsapp')}
                </div>

                <div className={campoCls('email')}>
                  <label htmlFor={id('email')}>
                    <Rotulo texto={c.email} />
                  </label>
                  <input
                    {...ariaCampo('email')}
                    type="email"
                    autoComplete="email"
                    maxLength={120}
                    value={campos.email}
                    onChange={atualizar}
                  />
                  {erro('email')}
                </div>

                <div className={campoCls('data')}>
                  <label htmlFor={id('data')}>
                    <Rotulo texto={c.data} />
                  </label>
                  <input
                    {...ariaCampo('data')}
                    type="date"
                    required
                    min={hojeISO()}
                    max={hojeISO(regrasReserva.antecedenciaMaxDias)}
                    value={campos.data}
                    onChange={atualizar}
                  />
                  {erro('data')}
                </div>

                <div className={campoCls('horario')}>
                  <label htmlFor={id('horario')}>
                    <Rotulo texto={c.horario} />
                  </label>
                  <select
                    {...ariaCampo('horario', id('horario-dica'))}
                    required
                    value={campos.horario}
                    onChange={atualizar}
                  >
                    <option value="">{c.horarioPlaceholder}</option>
                    {horarios.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                  <p id={id('horario-dica')} className={s.hint}>
                    {c.horarioDica}
                  </p>
                  {erro('horario')}
                </div>

                <div className={campoCls('pessoas')}>
                  <label htmlFor={id('pessoas')}>
                    <Rotulo texto={c.pessoas} />
                  </label>
                  <select {...ariaCampo('pessoas')} required value={campos.pessoas} onChange={atualizar}>
                    <option value="">{c.pessoasPlaceholder}</option>
                    {pessoasOpcoes.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                    <option value={OPCAO_GRUPO}>
                      {c.pessoasMais} {regrasReserva.maxPessoas}
                    </option>
                  </select>
                  {erro('pessoas')}
                  {campos.pessoas === OPCAO_GRUPO && (
                    <p className={s.hint}>
                      {formulario.grupoGrande}{' '}
                      <CtaLink cta={{ ...formulario.ctaWhatsapp, label: formulario.grupoGrandeLink }} />
                    </p>
                  )}
                </div>

                <div className={campoCls('ocasiao')}>
                  <label htmlFor={id('ocasiao')}>
                    <Rotulo texto={c.ocasiao} />
                  </label>
                  <select {...ariaCampo('ocasiao')} value={campos.ocasiao} onChange={atualizar}>
                    <option value="">{c.ocasiaoPlaceholder}</option>
                    {c.ocasioes.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={campoCls('observacoes', true)}>
                  <label htmlFor={id('observacoes')}>
                    <Rotulo texto={c.observacoes} />
                  </label>
                  <textarea
                    {...ariaCampo('observacoes', id('observacoes-dica'))}
                    rows={4}
                    maxLength={500}
                    value={campos.observacoes}
                    onChange={atualizar}
                  />
                  <p id={id('observacoes-dica')} className={s.hint}>
                    {c.observacoesDica}
                  </p>
                  {erro('observacoes')}
                </div>

                <div className={campoCls('consentimento', true)}>
                  <div className={s.check}>
                    <input
                      {...ariaCampo('consentimento')}
                      type="checkbox"
                      required
                      checked={campos.consentimento}
                      onChange={atualizar}
                    />
                    <label htmlFor={id('consentimento')}>
                      {c.consentimentoAntes}
                      <a href={rodape.politica.href} target="_blank" rel="noopener noreferrer">
                        {c.consentimentoLink}
                        <span className="visually-hidden"> (abre em nova aba)</span>
                      </a>
                      {c.consentimentoDepois}
                    </label>
                  </div>
                  {erro('consentimento')}
                </div>

                {/* Honeypot antispam: escondido via CSS (.hp), fora da ordem de tabulação e dos leitores de tela. */}
                <div className="hp" aria-hidden="true">
                  <label htmlFor={id('website')}>{c.honeypot}</label>
                  <input
                    id={id('website')}
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={campos.website}
                    onChange={atualizar}
                  />
                </div>
              </div>

              <div className={`btn-row btn-row--stack ${s.actions}`}>
                <button className="btn btn-primary" type="submit" disabled={enviando} aria-busy={enviando}>
                  {enviando ? formulario.botaoEnviando : formulario.botao}
                </button>
                <CtaLink cta={formulario.ctaWhatsapp} variant="secondary" />
              </div>
              <p className={s.aviso}>{formulario.aviso}</p>
            </form>

            <div ref={statusRef} tabIndex={-1} role="status" aria-live="polite" className={s.status}>
              {estado === 'sucesso' && (
                <div className={`${s.msg} ${s.ok}`}>
                  <p>{formulario.sucesso}</p>
                  <CtaLink cta={formulario.ctaWhatsapp} variant="secondary" />
                </div>
              )}
              {estado === 'erro' && (
                <div className={`${s.msg} ${s.fail}`}>
                  <p>{formulario.erroEnvio}</p>
                  <CtaLink cta={formulario.ctaWhatsapp} variant="secondary" />
                </div>
              )}
            </div>
          </div>

          <aside className={s.aside} aria-label={formulario.asideLabel}>
            <ShapedImg slot="formulario-1" shape="arch" className={s.arch} />
            <div className={s.info}>
              <StrokeIcon name="relogio" />
              <p>{formulario.info}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
