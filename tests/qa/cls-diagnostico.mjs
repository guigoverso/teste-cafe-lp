// Diagnóstico do CLS de carregamento: compara carga normal, fontes bloqueadas e segunda visita (cache).
// Uso: node tests/qa/cls-diagnostico.mjs  (servidor em http://localhost:3000)
import { chromium } from '@playwright/test'
import { writeFile } from 'node:fs/promises'

const BASE = process.env.QA_BASE_URL || 'http://localhost:3000'
const init = () => {
  window.__cls = 0
  window.__s = []
  new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (!e.hadRecentInput) {
        window.__cls += e.value
        window.__s.push({
          v: +e.value.toFixed(4),
          t: Math.round(e.startTime),
          src: (e.sources || []).map((s) => ({
            n: s.node?.nodeName + (s.node?.className && typeof s.node.className === 'string' ? '.' + s.node.className : ''),
            prev: [s.previousRect.y, s.previousRect.height].map(Math.round),
            cur: [s.currentRect.y, s.currentRect.height].map(Math.round),
          })),
        })
      }
  }).observe({ type: 'layout-shift', buffered: true })
}
const out = {}
const browser = await chromium.launch()
for (const vp of [375, 1440]) {
  for (const modo of ['normal', 'sem-fontes', 'cache']) {
    const ctx = await browser.newContext({ viewport: { width: vp, height: vp === 375 ? 812 : 900 } })
    await ctx.addInitScript(init)
    const page = await ctx.newPage()
    if (modo === 'sem-fontes') await page.route(/\.woff2?$/, (r) => r.abort())
    if (modo === 'cache') await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    out[`${vp}-${modo}`] = await page.evaluate(() => ({ cls: +window.__cls.toFixed(4), shifts: window.__s }))
    await ctx.close()
  }
}
await browser.close()
await writeFile(new URL('../../reports/qa/cls-diagnostico.json', import.meta.url), JSON.stringify(out, null, 2))
for (const [k, v] of Object.entries(out)) console.log(k, v.cls, JSON.stringify(v.shifts).slice(0, 400))
