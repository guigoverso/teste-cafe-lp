// Itens 4, 5, 6, 7 (front): iframe de outra origem, cookies, honeypot no DOM, payloads no formulário.
// Requer playwright-core: PW_DIR=<pasta com node_modules/playwright-core> CHROME=<chrome.exe>
import { createRequire } from 'node:module'
import http from 'node:http'
import { writeFileSync } from 'node:fs'
const require = createRequire((process.env.PW_DIR || process.cwd()) + '/')
const { chromium } = require('playwright-core')
const URL = process.env.URL || 'http://localhost:3001'
const OUT = new globalThis.URL('../../reports/security/', import.meta.url)
const res = {}

// Página atacante em outra origem (porta 5055).
const atacante = http.createServer((_q, s) => {
  s.writeHead(200, { 'Content-Type': 'text/html' })
  s.end(`<!doctype html><h1>atacante</h1><iframe id="f" src="${URL}" width="800" height="600"></iframe>`)
}).listen(5055)

const browser = await chromium.launch({ executablePath: process.env.CHROME })
const ctx = await browser.newContext()
const page = await ctx.newPage()
const consoleMsgs = []
page.on('console', (m) => consoleMsgs.push(`[${m.type()}] ${m.text()}`))
const dialogs = []
page.on('dialog', async (d) => { dialogs.push(d.message()); await d.dismiss() })
await page.goto(URL, { waitUntil: 'networkidle' })

// Item 5: cookies
res.cookies = await ctx.cookies()
res.documentCookie = await page.evaluate(() => document.cookie)

// Item 6: honeypot
res.honeypot = await page.evaluate(() => {
  const el = document.querySelector('input[name="website"]')
  if (!el) return null
  const r = el.getBoundingClientRect()
  return { existe: true, tabIndex: el.tabIndex, autocomplete: el.autocomplete, ariaHiddenPai: el.closest('[aria-hidden="true"]') !== null, rect: { x: r.x, y: r.y, w: r.width, h: r.height } }
})

// Item 7 (front): payloads
const form = page.locator('form').filter({ has: page.locator('input[name="website"]') })
await form.locator('[name="nome"]').fill("<script>alert(1)</script>")
await form.locator('[name="whatsapp"]').fill('19999990000')
const amanha = await page.evaluate(() => { const d = new Date(); d.setDate(d.getDate() + 2); return d.toISOString().slice(0, 10) })
await form.locator('[name="data"]').fill(amanha)
await form.locator('[name="horario"]').selectOption('10:00')
await form.locator('[name="pessoas"]').selectOption('2')
await form.locator('[name="observacoes"]').fill("<script>alert(1)</script> ' 1' OR '1'='1 <img src=x onerror=alert(1)>")
await form.locator('[name="consentimento"]').check()
const reqs = []
page.on('request', (r) => { if (r.url().includes('/api/lead')) reqs.push(r.postData()) })
await form.locator('button[type="submit"]').click()
await page.waitForTimeout(800)
res.frontNomeScript = { requisicoesEnviadas: reqs.length, erroVisivel: await page.locator('[role="alert"], [id$="-erro"], .erro').allInnerTexts().catch(() => []) }
// Agora nome válido, observações com payload: deve enviar e não executar nada.
await form.locator('[name="nome"]').fill("Teste D'Avila")
const resp = page.waitForResponse((r) => r.url().includes('/api/lead'), { timeout: 5000 }).catch(() => null)
await form.locator('button[type="submit"]').click()
const r = await resp
await page.waitForTimeout(800)
res.frontPayloadObs = { status: r ? r.status() : null, corpoResposta: r ? await r.text() : null, scriptsInjetados: await page.evaluate(() => document.querySelectorAll('img[src="x"]').length) }
res.dialogs = dialogs
await page.screenshot({ path: new globalThis.URL('form-apos-payload.png', OUT).pathname.replace(/^\/([A-Z]:)/, '$1'), fullPage: false })

// Item 4: iframe em outra origem
const p2 = await ctx.newPage()
const c2 = []
p2.on('console', (m) => c2.push(`[${m.type()}] ${m.text()}`))
await p2.goto('http://localhost:5055', { waitUntil: 'load' })
await p2.waitForTimeout(1500)
const frame = p2.frames().find((f) => f.url().startsWith(URL))
let conteudo = null
if (frame) conteudo = await frame.evaluate(() => document.body?.innerText?.slice(0, 80) || '').catch((e) => 'ERRO: ' + e.message)
res.iframe = { frameUrl: frame?.url() ?? null, conteudoFrame: conteudo, carregouConteudo: !!(conteudo && conteudo.trim() && !conteudo.startsWith('ERRO')), console: c2 }
await p2.screenshot({ path: new globalThis.URL('iframe-terceiros.png', OUT).pathname.replace(/^\/([A-Z]:)/, '$1') })

res.consoleHome = consoleMsgs
writeFileSync(new globalThis.URL('browser.json', OUT), JSON.stringify(res, null, 2))
console.log(JSON.stringify(res, null, 2))
await browser.close()
atacante.close()
