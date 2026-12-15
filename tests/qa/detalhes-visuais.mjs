// Capturas de detalhe (viewport, não full-page) para o item 6 e checagens pontuais de movimento.
// Uso: node tests/qa/detalhes-visuais.mjs  (servidor em http://localhost:3000)
import { chromium } from '@playwright/test'
import path from 'node:path'
import { writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..', '..')
const OUT = path.join(ROOT, 'reports', 'qa')
const BASE = process.env.QA_BASE_URL || 'http://localhost:3000'
const MOCKUP = pathToFileURL(path.join(ROOT, 'design', 'opcao-5', 'index.html')).href
const res = {}
const browser = await chromium.launch()

for (const [nome, url] of [['lp', BASE], ['mockup', MOCKUP]]) {
  for (const motion of ['no-preference', 'reduce']) {
    if (nome === 'mockup' && motion === 'reduce') continue
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion })
    const page = await ctx.newPage()
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {})
    await page.waitForTimeout(2500)
    const suf = motion === 'reduce' ? '-reduced' : ''
    await page.screenshot({ path: path.join(OUT, `hero-${nome}-1440${suf}.png`) })

    // Ícones dentro dos botões de WhatsApp
    res[`${nome}${suf}-whatsIcon`] = await page.evaluate(() => {
      // Rodada 1: os CTAs de WhatsApp ficam ocultos enquanto o número é [CONFIRMAR]; nesse caso mede qualquer .btn com ícone
      const a = [...document.querySelectorAll('a.btn[href*="wa.me"]')][0] || [...document.querySelectorAll('.btn')].find((b) => b.querySelector('svg'))
      const svg = a?.querySelector('svg')
      if (!svg) return { temSvg: false }
      const r = svg.getBoundingClientRect()
      const ps = [...svg.querySelectorAll('path, circle, rect')]
      return {
        temSvg: true,
        botao: (a.className || '') + ' | ' + a.textContent.trim().slice(0, 40) + ' | bg ' + getComputedStyle(a).backgroundColor + ' | color ' + getComputedStyle(a).color,
        cls: svg.getAttribute('class'),
        w: r.width,
        h: r.height,
        stroke: getComputedStyle(svg).stroke,
        color: getComputedStyle(svg).color,
        fill: getComputedStyle(svg).fill,
        filhos: ps.map((p) => ({ tag: p.tagName, d: (p.getAttribute('d') || '').slice(0, 30), dash: getComputedStyle(p).strokeDasharray, stroke: getComputedStyle(p).stroke, sw: getComputedStyle(p).strokeWidth })),
        html: svg.outerHTML.slice(0, 300),
      }
    })

    // Rodada 1: regra .btn .ico isolada — clona o ícone de WhatsApp real (StrokeIcon) dentro de botões de cada variante
    res[`${nome}${suf}-icoEmBotao`] = await page.evaluate(() => {
      const ref = document.querySelector('svg.ico') || document.querySelector('svg')
      if (!ref) return null
      return ['btn-primary', 'btn-secondary', 'btn-ghost', 'btn-light'].map((v) => {
        const a = document.createElement('a')
        a.className = `btn ${v}`
        a.href = '#'
        const ico = ref.cloneNode(true)
        a.appendChild(ico)
        a.appendChild(document.createTextNode('Teste'))
        document.body.appendChild(a)
        const out = { variante: v, svgClass: ico.getAttribute('class'), corBotao: getComputedStyle(a).color, fundo: getComputedStyle(a).backgroundColor, corIcone: getComputedStyle(ico).color, stroke: getComputedStyle(ico.querySelector('path') || ico).stroke }
        a.remove()
        return out
      })
    })

    // Linha pontilhada do "como reservar": rolar até os passos e medir
    const steps = page.locator('#como-reservar ol').first()
    await steps.scrollIntoViewIfNeeded()
    await page.evaluate(() => {
      const ol = document.querySelector('#como-reservar ol')
      const r = ol.getBoundingClientRect()
      window.scrollBy(0, r.top - window.innerHeight * 0.45)
    })
    await page.waitForTimeout(1200)
    res[`${nome}${suf}-linha`] = await page.evaluate(() =>
      [...document.querySelectorAll('#como-reservar svg')]
        .filter((s) => s.querySelector('mask') || s.querySelector('path[stroke-dasharray]'))
        .map((s) => ({ display: getComputedStyle(s).display, paths: [...s.querySelectorAll('path')].map((p) => ({ dash: getComputedStyle(p).strokeDasharray.slice(0, 30), off: getComputedStyle(p).strokeDashoffset })) })),
    )
    await page.screenshot({ path: path.join(OUT, `como-reservar-${nome}-1440${suf}.png`) })
    await ctx.close()
  }
}

// Foco do CTA primário do header (após a transição)
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.locator('header a.btn-primary').focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await page.waitForTimeout(500)
  res.focoBtnHeader = await page.evaluate(() => getComputedStyle(document.activeElement).boxShadow)
  await page.locator('header').screenshot({ path: path.join(OUT, 'foco-header-cta.png') })
  // foco no cta-final
  await page.locator('#cta-final a.btn-light').focus()
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Tab')
  await page.waitForTimeout(500)
  res.focoCtaFinal = await page.evaluate(() => getComputedStyle(document.activeElement).boxShadow)
  await ctx.close()
}

await browser.close()
await writeFile(path.join(OUT, 'detalhes-visuais.json'), JSON.stringify(res, null, 2))
console.log(JSON.stringify(res, null, 1))
