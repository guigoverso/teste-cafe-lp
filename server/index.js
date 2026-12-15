// Servidor de produção: serve dist/ e recebe pedidos de reserva em POST /api/lead.
import express from 'express'
import helmet from 'helmet'
import compression from 'compression'
import { rateLimit } from 'express-rate-limit'
import { z } from 'zod'
import { existsSync, readFileSync } from 'node:fs'
import { appendFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST = path.join(ROOT, 'dist')
const DATA_DIR = path.join(ROOT, 'data')
const LEADS_FILE = path.join(DATA_DIR, 'leads.jsonl')
const HASHES_FILE = path.join(__dirname, 'csp-style-hashes.json')

const PORT = Number(process.env.PORT) || 3000
const REPORT_ONLY = process.env.CSP_REPORT_ONLY === '1'
const IS_PROD = process.env.NODE_ENV === 'production'

// Regras de reserva — manter em sincronia com regrasReserva em src/content/copy.ts.
// TODO: [CONFIRMAR] antecedência máxima, máximo de pessoas e horário de funcionamento.
const ANTECEDENCIA_MAX_DIAS = 60
const MAX_PESSOAS = 8
const HORARIO_ABERTURA = '08:00'
const ULTIMO_HORARIO = '18:00'
const OCASIOES = ['Café/brunch', 'Encontro', 'Aniversário', 'Trabalho/reunião', 'Outro']
const FUSO = 'America/Sao_Paulo'

function gerarHorarios(inicio, fim) {
  const [hi, mi] = inicio.split(':').map(Number)
  const [hf, mf] = fim.split(':').map(Number)
  const lista = []
  for (let t = hi * 60 + mi; t <= hf * 60 + mf; t += 30) {
    lista.push(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`)
  }
  return lista
}
const HORARIOS = gerarHorarios(HORARIO_ABERTURA, ULTIMO_HORARIO)

// Data de hoje (YYYY-MM-DD) no fuso de Campinas, com deslocamento em dias.
function dataISO(offsetDias = 0) {
  const d = new Date(Date.now() + offsetDias * 86_400_000)
  return new Intl.DateTimeFormat('en-CA', { timeZone: FUSO }).format(d)
}

// Remove caracteres de controle (exceto quebra de linha nas observações).
/* eslint-disable no-control-regex -- intencional: sanitização de entrada */
const limpar = (s) => s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '').trim()
const limparLinha = (s) => s.replace(/[\u0000-\u001F\u007F]/g, '').trim()
/* eslint-enable no-control-regex */

const LeadSchema = z
  .object({
    nome: z
      .string()
      .transform(limparLinha)
      .pipe(z.string().min(2).max(80).regex(/^[\p{L}][\p{L}\s'-]*$/u)),
    whatsapp: z
      .string()
      .max(20)
      .transform((s) => s.replace(/\D/g, ''))
      .pipe(z.string().regex(/^\d{10,11}$/)),
    email: z
      .string()
      .max(120)
      .transform(limparLinha)
      .pipe(z.union([z.literal(''), z.email().max(120)]))
      .optional()
      .default(''),
    data: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .refine((d) => !Number.isNaN(Date.parse(`${d}T00:00:00Z`)), 'data inválida')
      .refine((d) => d >= dataISO() && d <= dataISO(ANTECEDENCIA_MAX_DIAS), 'fora do intervalo'),
    horario: z.enum(HORARIOS),
    pessoas: z.coerce.number().int().min(1).max(MAX_PESSOAS),
    ocasiao: z.union([z.literal(''), z.enum(OCASIOES)]).optional().default(''),
    observacoes: z.string().max(500).transform(limpar).optional().default(''),
    consentimento: z.literal(true),
    website: z.string().max(200).optional().default(''),
  })
  .strict()

const app = express()
app.disable('x-powered-by')
// Número de proxies confiáveis à frente (para o IP real no rate limit). Padrão: nenhum.
app.set('trust proxy', Number(process.env.TRUST_PROXY) || 0)

// Hashes de estilos gerados pelo script de CSP (quando existir o arquivo).
let styleHashes = []
if (existsSync(HASHES_FILE)) {
  try {
    const parsed = JSON.parse(readFileSync(HASHES_FILE, 'utf8'))
    const lista = Array.isArray(parsed) ? parsed : parsed.hashes
    if (Array.isArray(lista)) {
      styleHashes = lista
        .filter((h) => typeof h === 'string' && /^sha(256|384|512)-[A-Za-z0-9+/=]+$/.test(h.replace(/'/g, '')))
        .map((h) => `'${h.replace(/'/g, '')}'`)
    }
  } catch {
    console.error('Aviso: não foi possível ler server/csp-style-hashes.json')
  }
}

const cspDirectives = {
  defaultSrc: ["'self'"],
  scriptSrc: ["'self'"],
  scriptSrcAttr: ["'none'"],
  styleSrc: ["'self'", ...styleHashes],
  imgSrc: ["'self'", 'data:'],
  fontSrc: ["'self'"],
  connectSrc: ["'self'"],
  objectSrc: ["'none'"],
  baseUri: ["'self'"],
  formAction: ["'self'"],
  frameAncestors: ["'none'"],
  ...(IS_PROD ? { upgradeInsecureRequests: [] } : {}),
}

app.use(
  helmet({
    contentSecurityPolicy: { useDefaults: false, directives: cspDirectives, reportOnly: REPORT_ONLY },
    frameguard: { action: 'deny' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: true },
  }),
)

// gzip/brotli para HTML, CSS, JS e JSON (as imagens WebP já vêm comprimidas).
app.use(compression())

const leadLimiter = rateLimit({
  windowMs: 60_000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({ ok: false, error: 'muitas_requisicoes' })
  },
})

app.post('/api/lead', leadLimiter, express.json({ limit: '10kb' }), async (req, res, next) => {
  try {
    const body = req.body
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ ok: false, error: 'dados_invalidos' })
    }
    // Honeypot preenchido: resposta genérica de sucesso, sem gravar nada.
    if (typeof body.website === 'string' && body.website.trim() !== '') {
      return res.status(200).json({ ok: true })
    }
    const parsed = LeadSchema.safeParse(body)
    if (!parsed.success) {
      return res.status(400).json({
        ok: false,
        error: 'dados_invalidos',
        campos: [...new Set(parsed.error.issues.map((i) => String(i.path[0] ?? '')))].filter(Boolean),
      })
    }
    const { website: _hp, consentimento, ...lead } = parsed.data
    const registro = { ...lead, consentimento, recebidoEm: new Date().toISOString() }

    // TODO: integrar e-mail/CRM ([CONFIRMAR: destino dos pedidos]). Por ora, grava em data/leads.jsonl.
    await mkdir(DATA_DIR, { recursive: true })
    await appendFile(LEADS_FILE, JSON.stringify(registro) + '\n', 'utf8')

    return res.status(201).json({ ok: true })
  } catch (err) {
    return next(err)
  }
})

// Qualquer outro método/rota em /api: 404 JSON.
app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'nao_encontrado' })
})

app.use(
  express.static(DIST, {
    index: 'index.html',
    extensions: ['html'], // /privacidade -> privacidade.html
    dotfiles: 'ignore',
    setHeaders: (res, filePath) => {
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
      } else {
        res.setHeader('Cache-Control', 'no-cache')
      }
    },
  }),
)

// 404 próprio.
app.use((_req, res) => {
  res.status(404).type('text/plain; charset=utf-8').send('Página não encontrada.')
})

// Handler de erro: sem stack trace nem caminhos na resposta.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  const status = err?.type === 'entity.too.large' ? 413 : err?.type === 'entity.parse.failed' ? 400 : 500
  if (status === 500) console.error('Erro interno:', err?.message ?? err)
  if (res.headersSent) return
  const codigo = status === 413 ? 'payload_grande' : status === 400 ? 'dados_invalidos' : 'erro_interno'
  if (req.path.startsWith('/api')) {
    res.status(status).json({ ok: false, error: codigo })
  } else {
    res.status(status).type('text/plain; charset=utf-8').send('Ocorreu um erro. Tente novamente.')
  }
})

app.listen(PORT, () => {
  console.log(`Servidor em http://localhost:${PORT}${REPORT_ONLY ? ' (CSP em modo relatório)' : ''}`)
})
