// Itens 6-8: testes direto no endpoint POST /api/lead (sem passar pelo front).
// O limite é 5 req/min, então os testes vão em lotes de até 4 com pausa de 61 s.
import { readFileSync, existsSync, writeFileSync } from 'node:fs'
const URL = process.env.URL || 'http://localhost:3001'
const LEADS = new globalThis.URL('../../data/leads.jsonl', import.meta.url)
const OUT = new globalThis.URL('../../reports/security/form-endpoint.json', import.meta.url)
const esperar = (ms) => new Promise((r) => setTimeout(r, ms))
const linhas = () => (existsSync(LEADS) ? readFileSync(LEADS, 'utf8').trim().split('\n').filter(Boolean).length : 0)
const amanha = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date(Date.now() + 2 * 86400000))
const base = { nome: 'Teste Seguranca', whatsapp: '(19) 99999-0000', email: '', data: amanha, horario: '10:00', pessoas: 2, ocasiao: '', observacoes: '', consentimento: true, website: '' }

const casos = [
  ['valido (baseline)', { ...base }, 201],
  ['nome <script>', { ...base, nome: '<script>alert(1)</script>' }, 400],
  ["nome 1' OR '1'='1", { ...base, nome: "1' OR '1'='1" }, 400],
  ["nome com apostrofo + observacoes com payloads", { ...base, nome: "D'Avila", observacoes: "<script>alert(1)</script> ' 1' OR '1'='1 <img src=x onerror=alert(1)>" }, 201],
  null,
  ['corpo vazio {}', {}, 400],
  ['campo extra (strict)', { ...base, admin: true }, 400],
  ['pessoas 999, horario 03:00, data passada', { ...base, pessoas: 999, horario: '03:00', data: '2020-01-01' }, 400],
  ['consentimento false', { ...base, consentimento: false }, 400],
  null,
  ['honeypot preenchido', { ...base, website: 'http://spam.example' }, 200],
  ['email invalido <script>', { ...base, email: '<script>@x' }, 400],
  ['corpo array', [base], 400, 'json'],
  ['content-type text/plain', JSON.stringify(base), 400, 'text'],
]

const resultados = []
for (const c of casos) {
  if (c === null) { console.log('... aguardando 61 s (rate limit)'); await esperar(61_000); continue }
  const [nome, corpo, esperado, modo = 'json'] = c
  const antes = linhas()
  const r = await fetch(`${URL}/api/lead`, {
    method: 'POST',
    headers: { 'Content-Type': modo === 'text' ? 'text/plain' : 'application/json' },
    body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
  })
  const txt = await r.text()
  const gravou = linhas() - antes
  const ok = r.status === esperado
  resultados.push({ caso: nome, status: r.status, esperado, ok, gravouLinhas: gravou, resposta: txt })
  console.log(`${ok ? 'OK  ' : 'FALHA'} ${nome}: ${r.status} (esperado ${esperado}) grava=${gravou} ${txt}`)
}
writeFileSync(OUT, JSON.stringify(resultados, null, 2))
