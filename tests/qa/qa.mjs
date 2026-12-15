// QA automatizado da landing page (itens 1–7, 9, 10 e árvore de acessibilidade).
// Uso: com o servidor de produção em http://localhost:3000 (PORT=3000 npm start):
//   node tests/qa/qa.mjs
// Saída: reports/qa/results.json + capturas em reports/qa/.
import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..', '..')
const OUT = path.join(ROOT, 'reports', 'qa')
const BASE = process.env.QA_BASE_URL || 'http://localhost:3000'
const MOCKUP = pathToFileURL(path.join(ROOT, 'design', 'opcao-5', 'index.html')).href
const SIZES = [
  { name: '375', width: 375, height: 812 },
  { name: '768', width: 768, height: 1024 },
  { name: '1440', width: 1440, height: 900 },
]

await mkdir(OUT, { recursive: true })
const R = {}
const browser = await chromium.launch()

// Coleta console, erros de página, requisições com falha e violações de CSP.
function monitorar(page) {
  const log = { console: [], pageErrors: [], failed: [], badStatus: [], csp: [] }
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') log.console.push(`[${m.type()}] ${m.text()}`)
  })
  page.on('pageerror', (e) => log.pageErrors.push(String(e)))
  page.on('requestfailed', (r) => log.failed.push(`${r.url()} — ${r.failure()?.errorText}`))
  page.on('response', (r) => {
    if (r.status() >= 400) log.badStatus.push(`${r.status()} ${r.url()}`)
  })
  return log
}

async function addCspListener(ctx) {
  await ctx.addInitScript(() => {
    window.__csp = []
    document.addEventListener('securitypolicyviolation', (e) => {
      window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile || ''}:${e.lineNumber || ''}`)
    })
    window.__cls = 0
    window.__shifts = []
    try {
      new PerformanceObserver((list) => {
        for (const en of list.getEntries()) {
          if (!en.hadRecentInput) {
            window.__cls += en.value
            window.__shifts.push({
              value: en.value,
              t: Math.round(en.startTime),
              nodes: (en.sources || []).map((s) => {
                const n = s.node
                if (!n || !n.nodeName) return '?'
                return `${n.nodeName.toLowerCase()}${n.id ? '#' + n.id : ''}${n.className && typeof n.className === 'string' ? '.' + n.className.split(' ').join('.') : ''}`
              }),
            })
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })
    } catch {}
  })
}

async function rolarTudo(page) {
  await page.evaluate(async () => {
    const passo = Math.max(200, Math.floor(window.innerHeight * 0.6))
    for (let y = 0; y < document.documentElement.scrollHeight; y += passo) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 120))
    }
    window.scrollTo(0, document.documentElement.scrollHeight)
    await new Promise((r) => setTimeout(r, 400))
    window.scrollTo(0, 0)
    await new Promise((r) => setTimeout(r, 300))
  })
}

// ---------- Itens 3, 5, 7 (por tamanho) + capturas para o 6 ----------
R.viewports = {}
for (const vp of SIZES) {
  for (const motion of ['no-preference', 'reduce']) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, reducedMotion: motion })
    await addCspListener(ctx)
    const page = await ctx.newPage()
    const log = monitorar(page)
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    const clsAntes = await page.evaluate(() => window.__cls)
    await rolarTudo(page)
    await page.waitForTimeout(800)

    const layout = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth
      const res = {
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        clientWidth: vw,
        foraDaTela: [],
        textoCortado: [],
      }
      for (const el of document.querySelectorAll('body *')) {
        const cs = getComputedStyle(el)
        if (cs.display === 'none' || cs.visibility === 'hidden') continue
        if (el.closest('[aria-hidden="true"], .hp, .visually-hidden, .skip-link')) continue
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) continue
        // Elementos com texto que ultrapassam a viewport
        const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
        if (temTexto && (r.right > vw + 1 || r.left < -1)) {
          res.foraDaTela.push(`${el.tagName.toLowerCase()}.${el.className} [${Math.round(r.left)},${Math.round(r.right)}] "${el.textContent.trim().slice(0, 40)}"`)
        }
        // Texto cortado: overflow escondido e conteúdo maior que a caixa
        if (temTexto && (cs.overflow.includes('hidden') || cs.textOverflow === 'ellipsis' || cs.overflowX === 'hidden')) {
          if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2) {
            res.textoCortado.push(`${el.tagName.toLowerCase()}.${el.className} "${el.textContent.trim().slice(0, 40)}"`)
          }
        }
      }
      return res
    })

    const motionInfo = await page.evaluate(() => {
      // Estado dos traços SVG desenhados (após rolagem). Em reduce, nenhum deve ter dashoffset/estilo do anime.
      const svgs = [...document.querySelectorAll('svg.draw')]
      const comAnime = svgs.filter((s) => [...s.querySelectorAll('path')].some((p) => p.getAttribute('stroke-dasharray') || p.style.strokeDasharray || p.getAttribute('pathLength') || p.style.strokeDashoffset))
      const incompletos = svgs.filter((s) =>
        [...s.querySelectorAll('path')].some((p) => {
          const st = getComputedStyle(p)
          const da = st.strokeDasharray
          return da && da !== 'none' && /^0(px)?[ ,]/.test(da)
        }),
      )
      const masks = [...document.querySelectorAll('#como-reservar mask path')].map((p) => ({
        dash: getComputedStyle(p).strokeDasharray,
        off: getComputedStyle(p).strokeDashoffset,
        visivel: getComputedStyle(p.closest('svg')).display !== 'none',
      }))
      return { totalSvgDraw: svgs.length, comMarcasAnime: comAnime.length, incompletosAposRolagem: incompletos.length, masks }
    })

    const cls = await page.evaluate(() => ({ total: window.__cls, shifts: window.__shifts }))
    log.csp = await page.evaluate(() => window.__csp)

    const shot = path.join(OUT, `lp-${vp.name}${motion === 'reduce' ? '-reduced' : ''}.png`)
    if (motion === 'no-preference' || vp.name === '375') {
      await page.screenshot({ path: shot, fullPage: true })
    }
    R.viewports[`${vp.name}-${motion}`] = { layout, cls, clsAntesRolagem: clsAntes, motion: motionInfo, log }
    await ctx.close()
  }
}

// Vapor do hero: verificar que se move (sem reduce) e que fica parado (reduce)
R.vapor = {}
for (const motion of ['no-preference', 'reduce']) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const amostras = []
  for (let i = 0; i < 5; i++) {
    amostras.push(
      await page.evaluate(() => {
        const ps = [...document.querySelectorAll('#hero [class*="steam"] path, #hero [class*="vapor"] path, #hero svg [class*="steam"], #hero svg [class*="vapor"]')]
        return ps.map((p) => p.getAttribute('style') || getComputedStyle(p).transform + '|' + getComputedStyle(p).opacity).join(';')
      }),
    )
    await page.waitForTimeout(400)
  }
  R.vapor[motion] = { distintos: new Set(amostras).size, exemplo: amostras[0]?.slice(0, 200) }
  await ctx.close()
}

// ---------- Item 6: mockup nos mesmos tamanhos + lado a lado ----------
R.comparacao = []
for (const vp of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
  const page = await ctx.newPage()
  try {
    await page.goto(MOCKUP, { waitUntil: 'networkidle', timeout: 45000 })
  } catch {
    await page.goto(MOCKUP, { waitUntil: 'load' })
  }
  await page.waitForTimeout(1500)
  await rolarTudo(page)
  const mshot = path.join(OUT, `mockup-${vp.name}.png`)
  await page.screenshot({ path: mshot, fullPage: true })
  await ctx.close()

  // Lado a lado (LP | mockup), cortado na altura do maior até 9000px para manter o arquivo leve.
  const a = sharp(path.join(OUT, `lp-${vp.name}.png`))
  const b = sharp(mshot)
  const [ma, mb] = await Promise.all([a.metadata(), b.metadata()])
  const H = Math.min(Math.max(ma.height, mb.height), 16000)
  const gap = 24
  const W = ma.width + mb.width + gap
  const crop = async (img, meta) => img.extract({ left: 0, top: 0, width: meta.width, height: Math.min(meta.height, H) }).png().toBuffer()
  const lado = path.join(OUT, `comparacao-${vp.name}.png`)
  let out = sharp({ create: { width: W, height: H, channels: 3, background: '#ff00ff' } }).composite([
    { input: await crop(sharp(path.join(OUT, `lp-${vp.name}.png`)), ma), left: 0, top: 0 },
    { input: await crop(sharp(mshot), mb), left: ma.width + gap, top: 0 },
  ])
  if (vp.name === '1440') out = sharp(await out.png().toBuffer()).resize({ width: Math.round(W / 2) })
  await out.jpeg({ quality: 70 }).toFile(lado.replace('.png', '.jpg'))
  R.comparacao.push({ size: vp.name, lpAltura: ma.height, mockupAltura: mb.height })
}

// Tokens e fontes calculados na LP vs mockup (1440)
async function tokens(url) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  const fontReqs = []
  page.on('request', (r) => {
    if (/fonts\.googleapis|fonts\.gstatic|cdn/i.test(r.url())) fontReqs.push(r.url())
  })
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {})
  await page.waitForTimeout(800)
  const t = await page.evaluate(() => {
    const pick = (sel) => {
      const el = document.querySelector(sel)
      if (!el) return null
      const cs = getComputedStyle(el)
      return { font: cs.fontFamily.split(',')[0], size: cs.fontSize, weight: cs.fontWeight, color: cs.color, bg: cs.backgroundColor, lh: cs.lineHeight }
    }
    return {
      body: pick('body'),
      h1: pick('h1'),
      h2: pick('main section h2'),
      eyebrow: pick('.eyebrow'),
      btnPrimary: pick('.btn-primary'),
      header: pick('header'),
      lead: pick('.lead'),
      vars: Object.fromEntries(
        ['--color-linen', '--color-paper', '--color-coffee', '--color-olive', '--color-brown', '--color-sage'].map((v) => [v, getComputedStyle(document.documentElement).getPropertyValue(v).trim()]),
      ),
      fontsCarregadas: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
    }
  })
  await ctx.close()
  return { ...t, fontReqs }
}
R.tokens = { lp: await tokens(BASE), mockup: await tokens(MOCKUP) }

// ---------- Item 1: links e CTAs ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  const links = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')].map((a) => ({
      text: (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60),
      href: a.getAttribute('href'),
      abs: a.href,
      target: a.target,
      rel: a.rel,
      section: a.closest('section, header, footer, nav')?.id || a.closest('section, header, footer, nav')?.tagName.toLowerCase() || '',
    })),
  )
  const resultado = []
  for (const l of links) {
    let ok = true
    let motivo = ''
    if (l.href.startsWith('#')) {
      const alvo = l.href.slice(1)
      const existe = alvo === '' ? false : await page.evaluate((id) => !!document.getElementById(id), alvo)
      ok = existe
      if (!existe) motivo = 'âncora sem destino'
    } else if (/CONFIRMAR/.test(decodeURIComponent(l.abs)) || /CONFIRMAR/.test(l.href)) {
      ok = false
      motivo = 'placeholder [CONFIRMAR] no href'
    } else if (l.abs.startsWith(BASE)) {
      const resp = await page.request.get(l.abs)
      ok = resp.status() < 400
      if (!ok) motivo = `HTTP ${resp.status()}`
    } else if (l.abs.startsWith('mailto:')) {
      ok = /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/.test(l.abs)
      if (!ok) motivo = 'mailto inválido'
    }
    if (l.target === '_blank' && !/noopener/.test(l.rel)) {
      ok = false
      motivo += ' target=_blank sem noopener'
    }
    resultado.push({ ...l, ok, motivo })
  }
  // Clique real nos CTAs internos: rola até o destino
  const cliques = []
  const ctas = await page.locator('a.btn[href^="#"]').all()
  for (const [i, loc] of ctas.entries()) {
    if (!(await loc.isVisible())) continue
    const href = await loc.getAttribute('href')
    await loc.scrollIntoViewIfNeeded()
    await loc.click()
    await page.waitForTimeout(900)
    const visivel = await page.evaluate((id) => {
      const el = document.getElementById(id)
      if (!el) return false
      const r = el.getBoundingClientRect()
      return r.top < window.innerHeight && r.bottom > 0
    }, href.slice(1))
    cliques.push({ i, href, texto: (await loc.innerText()).trim(), urlHash: new URL(page.url()).hash, destinoVisivel: visivel })
  }
  R.links = { total: links.length, quebrados: resultado.filter((r) => !r.ok), todos: resultado, cliques }
  // 404 de rota inexistente
  R.links.rota404 = (await page.request.get(BASE + '/nao-existe-xyz')).status()
  await ctx.close()
}

// Página de privacidade (rodada 1): status, console, CSP, links e headings
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } })
  await addCspListener(ctx)
  const page = await ctx.newPage()
  const log = monitorar(page)
  const priv = {}
  for (const rota of ['/privacidade', '/privacidade.html']) priv[rota] = (await page.request.get(BASE + rota)).status()
  await page.goto(BASE + '/privacidade.html', { waitUntil: 'networkidle' })
  priv.info = await page.evaluate(() => ({
    title: document.title,
    lang: document.documentElement.lang,
    h1: document.querySelectorAll('h1').length,
    headings: [...document.querySelectorAll('h1,h2,h3')].map((h) => h.tagName + ' ' + h.textContent.trim().slice(0, 50)),
    links: [...document.querySelectorAll('a[href]')].map((a) => ({ t: a.textContent.trim().slice(0, 40), href: a.getAttribute('href'), abs: a.href })),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    estilosOk: getComputedStyle(document.body).fontFamily,
    confirmar: (document.body.innerText.match(/\[CONFIRMAR[^\]]*\]/g) || []).length,
  }))
  priv.linksStatus = []
  for (const l of priv.info.links) {
    if (l.abs.startsWith(BASE)) priv.linksStatus.push({ ...l, status: (await page.request.get(l.abs.split('#')[0])).status() })
  }
  priv.csp = await page.evaluate(() => window.__csp)
  priv.log = log
  await page.screenshot({ path: path.join(OUT, 'privacidade-375.png'), fullPage: true })
  R.privacidade = priv
  await ctx.close()
}

// ---------- Itens 2 e 4: formulário e jornada ----------
function dataFutura(dias) {
  const d = new Date()
  d.setDate(d.getDate() + dias)
  return d.toISOString().slice(0, 10)
}
async function preencher(page) {
  const f = page.locator('#formulario form')
  await f.locator('[name="nome"]').fill('Maria Teste QA')
  await f.locator('[name="whatsapp"]').pressSequentially('19999998888')
  await f.locator('[name="email"]').fill('qa@example.com')
  await f.locator('[name="data"]').fill(dataFutura(7))
  await f.locator('[name="horario"]').selectOption('10:00')
  await f.locator('[name="pessoas"]').selectOption('2')
  await f.locator('[name="ocasiao"]').selectOption({ index: 1 })
  await f.locator('[name="observacoes"]').fill('Teste automatizado de QA — ignorar.')
  await f.locator('[name="consentimento"]').check()
}
{
  const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true })
  await addCspListener(ctx)
  const page = await ctx.newPage()
  const log = monitorar(page)
  await page.goto(BASE, { waitUntil: 'networkidle' })
  const form = {}

  // Envio vazio
  await page.locator('#formulario button[type="submit"]').scrollIntoViewIfNeeded()
  await page.locator('#formulario button[type="submit"]').click()
  await page.waitForTimeout(300)
  form.vazio = await page.evaluate(() => {
    const f = document.querySelector('#formulario form')
    return {
      invalidos: [...f.querySelectorAll('[aria-invalid="true"]')].map((e) => e.getAttribute('name')),
      mensagens: [...f.querySelectorAll('[id$="-erro"]')].map((e) => e.textContent.trim()),
      resumo: f.querySelector('p')?.textContent.trim(),
      focado: document.activeElement?.getAttribute('name'),
      describedbyOk: [...f.querySelectorAll('[aria-invalid="true"]')].every((e) => (e.getAttribute('aria-describedby') || '').split(' ').some((id) => id.endsWith('-erro') && document.getElementById(id))),
    }
  })
  await page.screenshot({ path: path.join(OUT, 'form-erros-375.png'), fullPage: false })

  // E-mail e telefone inválidos
  await page.locator('#formulario [name="whatsapp"]').fill('123')
  await page.locator('#formulario [name="email"]').fill('x@y')
  await page.locator('#formulario button[type="submit"]').click()
  await page.waitForTimeout(200)
  form.invalidosParciais = await page.evaluate(() => [...document.querySelectorAll('#formulario [aria-invalid="true"]')].map((e) => e.getAttribute('name')))
  form.mascara = await page.locator('#formulario [name="whatsapp"]').inputValue()

  // "Mais de 8"
  await page.locator('#formulario [name="pessoas"]').selectOption('mais')
  form.grupoGrande = await page.locator('#formulario').getByText(/grupos maiores/i).first().isVisible().catch(() => false)

  // Erro de envio (servidor fora) — simulado
  await page.reload({ waitUntil: 'networkidle' })
  await preencher(page)
  await page.route('**/api/lead', (r) => r.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' }))
  await page.locator('#formulario button[type="submit"]').click()
  await page.waitForTimeout(600)
  form.erroEnvio = await page.locator('#formulario [role="status"]').innerText()
  form.erroEnvioTemWhats = await page.locator('#formulario [role="status"] a[href*="wa.me"]').count()
  await page.screenshot({ path: path.join(OUT, 'form-erro-envio-375.png') })
  await page.unroute('**/api/lead')

  // Estado "Enviando..." (atrasando a resposta)
  await page.reload({ waitUntil: 'networkidle' })
  await preencher(page)
  await page.route('**/api/lead', async (r) => {
    await new Promise((res) => setTimeout(res, 1500))
    await r.fulfill({ status: 201, contentType: 'application/json', body: '{"ok":true}' })
  })
  await page.locator('#formulario button[type="submit"]').click()
  await page.waitForTimeout(300)
  form.enviando = await page.evaluate(() => {
    const b = document.querySelector('#formulario button[type="submit"]')
    return { texto: b.textContent.trim(), disabled: b.disabled, ariaBusy: b.getAttribute('aria-busy') }
  })
  await page.waitForTimeout(1600)
  await page.unroute('**/api/lead')

  R.form = form
  R.formLog = log
  await ctx.close()
}

// Jornada completa (item 4) com envio real ao servidor
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await addCspListener(ctx)
  const page = await ctx.newPage()
  const log = monitorar(page)
  const passos = []
  await page.goto(BASE, { waitUntil: 'networkidle' })
  passos.push({ passo: 'visualizar', ok: await page.locator('h1').isVisible() })
  await page.locator('#hero a.btn-primary').first().click()
  await page.waitForTimeout(900)
  passos.push({ passo: 'clicar CTA do hero', ok: new URL(page.url()).hash === '#formulario', hash: new URL(page.url()).hash })
  await preencher(page)
  passos.push({ passo: 'preencher', ok: true })
  const [resp] = await Promise.all([
    page.waitForResponse((r) => r.url().includes('/api/lead')),
    page.locator('#formulario button[type="submit"]').click(),
  ])
  await page.waitForTimeout(500)
  const statusTxt = await page.locator('#formulario [role="status"]').innerText()
  passos.push({ passo: 'enviar', ok: resp.status() === 201 && /recebido/i.test(statusTxt), http: resp.status(), mensagem: statusTxt.slice(0, 160) })
  passos.push({ passo: 'foco na mensagem', ok: await page.evaluate(() => document.activeElement?.getAttribute('role') === 'status') })
  await page.locator('#formulario [role="status"]').screenshot({ path: path.join(OUT, 'form-sucesso-1440.png') })
  R.jornada = { passos, log, csp: await page.evaluate(() => window.__csp) }
  await ctx.close()
}

// ---------- Itens 9, 10 e árvore de acessibilidade ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await rolarTudo(page)
  R.a11y = await page.evaluate(() => {
    const imgs = [...document.querySelectorAll('img')].map((i) => ({ src: i.currentSrc || i.src, alt: i.getAttribute('alt'), w: i.getAttribute('width'), h: i.getAttribute('height'), loading: i.loading, fetchpriority: i.getAttribute('fetchpriority') }))
    const nomeAcessivel = (el) => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '').trim()
    const botoes = [...document.querySelectorAll('button, [role="button"], a.btn, input[type="submit"]')].map((b) => ({ tag: b.tagName.toLowerCase(), nome: nomeAcessivel(b).replace(/\s+/g, ' ').slice(0, 60) }))
    const svgsSemHidden = [...document.querySelectorAll('svg')].filter((s) => !s.closest('[aria-hidden="true"]') && s.getAttribute('aria-hidden') !== 'true' && !s.getAttribute('aria-label') && !s.querySelector('title') && s.getAttribute('role') !== 'img').length
    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((h) => `${h.tagName} ${h.textContent.trim().replace(/\s+/g, ' ').slice(0, 70)}`)
    const meta = (n) => document.querySelector(`meta[name="${n}"]`)?.content || null
    const prop = (n) => document.querySelector(`meta[property="${n}"]`)?.content || null
    return {
      imgs,
      imgsSemAlt: imgs.filter((i) => i.alt === null),
      botoes,
      botoesSemNome: botoes.filter((b) => !b.nome),
      svgsSemHidden,
      seo: {
        title: document.title,
        titleLen: document.title.length,
        description: meta('description'),
        descLen: (meta('description') || '').length,
        lang: document.documentElement.lang,
        canonical: document.querySelector('link[rel="canonical"]')?.href || null,
        ogTitle: prop('og:title'),
        ogImage: prop('og:image'),
        ogUrl: prop('og:url'),
        robots: meta('robots'),
        h1Count: document.querySelectorAll('h1').length,
        jsonLd: document.querySelectorAll('script[type="application/ld+json"]').length,
      },
      headings,
      landmarks: {
        header: document.querySelectorAll('header').length,
        main: document.querySelectorAll('main').length,
        footer: document.querySelectorAll('footer').length,
        nav: [...document.querySelectorAll('nav')].map((n) => n.getAttribute('aria-label')),
      },
      confirmarVisiveis: (document.body.innerText.match(/\[CONFIRMAR[^\]]*\]/g) || []).length,
    }
  })
  // Pular níveis de heading
  const niveis = R.a11y.headings.map((h) => Number(h[1]))
  R.a11y.saltosHeading = niveis.flatMap((n, i) => (i > 0 && n > niveis[i - 1] + 1 ? [`${R.a11y.headings[i - 1]} → ${R.a11y.headings[i]}`] : []))

  // axe (WCAG 2.x A/AA + boas práticas)
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
  R.axe = {
    violations: axe.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, exemplos: v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\n').slice(0, 2).join(' ')) })),
    incomplete: axe.incomplete.map((v) => ({ id: v.id, nodes: v.nodes.length })),
    passes: axe.passes.length,
  }
  await writeFile(path.join(OUT, 'axe-1440.json'), JSON.stringify(axe, null, 2))

  // axe em 375 (barra fixa mobile e layout empilhado)
  await page.setViewportSize({ width: 375, height: 812 })
  await page.reload({ waitUntil: 'networkidle' })
  await rolarTudo(page)
  const axeM = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
  R.axeMobile = { violations: axeM.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, exemplos: v.nodes.slice(0, 4).map((n) => n.target.join(' ')) })) }

  // Snapshot da árvore de acessibilidade
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.reload({ waitUntil: 'networkidle' })
  const snap = await page.locator('body').ariaSnapshot()
  await writeFile(path.join(OUT, 'aria-snapshot.yaml'), snap)
  const formSnap = await page.locator('#formulario form').ariaSnapshot()
  R.ariaForm = formSnap
  R.ariaStats = {
    linhas: snap.split('\n').length,
    textboxes: (snap.match(/- textbox/g) || []).length,
    comboboxes: (snap.match(/- combobox/g) || []).length,
    checkboxes: (snap.match(/- checkbox/g) || []).length,
    buttons: (snap.match(/- button/g) || []).length,
    links: (snap.match(/- link/g) || []).length,
    headings: (snap.match(/- heading/g) || []).length,
  }

  // Foco visível: tabulação nos primeiros elementos
  const focos = []
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab')
    focos.push(
      await page.evaluate(() => {
        const el = document.activeElement
        const cs = getComputedStyle(el)
        return { el: `${el.tagName.toLowerCase()} ${(el.textContent || '').trim().slice(0, 30)}`, outline: cs.outlineStyle + ' ' + cs.outlineWidth, shadow: cs.boxShadow.slice(0, 60) }
      }),
    )
  }
  R.foco = focos
  await ctx.close()
}

await browser.close()
await writeFile(path.join(OUT, 'results.json'), JSON.stringify(R, null, 2))
console.log('OK — reports/qa/results.json')
