// Lighthouse (mobile e desktop) usando o Chromium do Playwright via porta de depuração.
// (O launcher do Lighthouse falha com "spawn UNKNOWN" neste ambiente Windows; por isso o Chromium é aberto pelo Playwright.)
// Uso: node tests/qa/lighthouse.mjs   (servidor em http://localhost:3000)
import { chromium } from '@playwright/test'
import lighthouse from 'lighthouse'
import desktopConfig from 'lighthouse/core/config/desktop-config.js'
import { writeFile } from 'node:fs/promises'

const URL_ALVO = process.env.QA_BASE_URL || 'http://localhost:3000'
const PORT = 9333
const OUT = new URL('../../reports/qa/', import.meta.url)

const browser = await chromium.launch({ args: [`--remote-debugging-port=${PORT}`] })
const resumo = {}
try {
  for (const [nome, config] of [
    ['mobile', undefined],
    ['desktop', desktopConfig],
  ]) {
    const runner = await lighthouse(
      URL_ALVO,
      { port: PORT, output: ['json', 'html'], logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] },
      config,
    )
    const [json, html] = runner.report
    await writeFile(new URL(`lighthouse-${nome}.report.json`, OUT), json)
    await writeFile(new URL(`lighthouse-${nome}.report.html`, OUT), html)
    const lhr = runner.lhr
    const a = lhr.audits
    resumo[nome] = {
      scores: Object.fromEntries(Object.entries(lhr.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
      FCP: a['first-contentful-paint'].displayValue,
      LCP: a['largest-contentful-paint'].displayValue,
      TBT: a['total-blocking-time'].displayValue,
      CLS: a['cumulative-layout-shift'].displayValue,
      SI: a['speed-index'].displayValue,
      renderBlocking: (a['render-blocking-resources']?.details?.items || a['render-blocking-insight']?.details?.items || []).map((i) => `${i.url} (${Math.round(i.wastedMs || 0)}ms)`),
      lcpElement: JSON.stringify(a['largest-contentful-paint-element']?.details?.items?.[0] ?? a['lcp-breakdown-insight']?.details ?? null).slice(0, 300),
      falhas: Object.values(a)
        .filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'notApplicable' && x.scoreDisplayMode !== 'manual')
        .map((x) => `${x.id}: ${x.title}${x.displayValue ? ' — ' + x.displayValue : ''}`),
    }
  }
} finally {
  await browser.close()
}
await writeFile(new URL('lighthouse-resumo.json', OUT), JSON.stringify(resumo, null, 2))
console.log(JSON.stringify(resumo, null, 2))
