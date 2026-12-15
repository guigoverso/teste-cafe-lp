// Confere se os ícones svg.draw terminam de desenhar com rolagem "humana" (roda do mouse com pausas),
// para separar artefato da rolagem rápida do qa.mjs de defeito real. Uso: node tests/qa/icones-rolagem-lenta.mjs
import { chromium } from '@playwright/test'
const BASE = process.env.QA_BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch()
const out = {}
for (const [w, h] of [[768, 1024], [1440, 900]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h } })
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.mouse.move(w / 2, h / 2)
  for (let i = 0; i < 60; i++) { await page.mouse.wheel(0, 250); await page.waitForTimeout(150) }
  await page.waitForTimeout(2500)
  out[w] = await page.evaluate(() => [...document.querySelectorAll('svg.draw')].map((svg) => {
    const sec = svg.closest('section')?.id || '?'
    const inc = [...svg.querySelectorAll('path,circle,line,polyline,rect')].some((p) => {
      const st = getComputedStyle(p)
      const da = st.strokeDasharray
      // mesmo critério do qa.mjs (dasharray começando em 0) ou dashoffset pendente
      return (da && da !== 'none' && /^0(px)?[ ,]/.test(da)) || Math.abs(parseFloat(st.strokeDashoffset || '0')) > 0.5
    })
    return inc ? sec : null
  }).filter(Boolean))
  await page.close()
}
await browser.close()
console.log(JSON.stringify(out))
