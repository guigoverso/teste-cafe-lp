// Barra fixa mobile ("Reserva rápida"): largura dos botões com 1 botão (WhatsApp pendente)
// e com 2 botões (clone injetado, simulando o número preenchido). Também confere a 768 px
// que a barra some. Uso: com o servidor em :3000, node tests/qa/barra-mobile.mjs
import { chromium } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const OUT = path.join(ROOT, 'reports', 'qa')
const BASE = process.env.QA_BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch()
const R = {}

const medir = () => {
  const bar = document.querySelector('nav[aria-label="Reserva rápida"]')
  if (!bar) return null
  const cs = getComputedStyle(bar)
  const b = bar.getBoundingClientRect()
  return {
    display: cs.display,
    barra: { x: b.x, w: Math.round(b.width), bottom: Math.round(b.bottom) },
    botoes: [...bar.children].map((c) => {
      const r = c.getBoundingClientRect()
      return { texto: c.textContent.trim(), x: Math.round(r.x), w: Math.round(r.width), h: Math.round(r.height) }
    }),
  }
}

for (const w of [375, 320]) {
  const page = await browser.newPage({ viewport: { width: w, height: 812 } })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  R[`${w}-um-botao`] = await page.evaluate(medir)
  if (w === 375) await page.screenshot({ path: path.join(OUT, 'barra-mobile-375.png'), clip: { x: 0, y: 812 - 110, width: 375, height: 110 } })
  await page.evaluate(() => {
    const bar = document.querySelector('nav[aria-label="Reserva rápida"]')
    const c = bar.firstElementChild.cloneNode(true)
    c.className = c.className.replace('btn-primary', 'btn-secondary')
    c.lastChild && (c.lastChild.textContent = 'WhatsApp (teste)')
    bar.appendChild(c)
  })
  R[`${w}-dois-botoes`] = await page.evaluate(medir)
  if (w === 375) await page.screenshot({ path: path.join(OUT, 'barra-mobile-375-dois-botoes.png'), clip: { x: 0, y: 812 - 110, width: 375, height: 110 } })
  await page.close()
}
const p768 = await browser.newPage({ viewport: { width: 768, height: 1024 } })
await p768.goto(BASE, { waitUntil: 'networkidle' })
R['768'] = await p768.evaluate(medir)
await browser.close()
await writeFile(path.join(OUT, 'barra-mobile.json'), JSON.stringify(R, null, 2))
console.log(JSON.stringify(R, null, 1))
