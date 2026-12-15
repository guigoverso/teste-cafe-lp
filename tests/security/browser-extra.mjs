// Reteste 2: console/CSP e cookies em /privacidade e na home em viewport mobile (barra fixa alterada no 4704d0b).
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
const require = createRequire((process.env.PW_DIR || process.cwd()) + '/')
const { chromium } = require('playwright-core')
const URL = process.env.URL || 'http://localhost:3001'
const browser = await chromium.launch({ executablePath: process.env.CHROME })
const res = {}
for (const [nome, path, opts] of [['privacidade', '/privacidade', {}], ['homeMobile', '/', { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }]]) {
  const ctx = await browser.newContext(opts)
  const page = await ctx.newPage()
  const msgs = []
  page.on('console', (m) => msgs.push(`[${m.type()}] ${m.text()}`))
  page.on('pageerror', (e) => msgs.push(`[pageerror] ${e.message}`))
  const r = await page.goto(URL + path, { waitUntil: 'networkidle' })
  await page.mouse.wheel(0, 3000); await page.waitForTimeout(800)
  res[nome] = { status: r.status(), console: msgs, cookies: await ctx.cookies() }
  await ctx.close()
}
writeFileSync(new globalThis.URL('../../reports/security/browser-extra.json', import.meta.url), JSON.stringify(res, null, 2))
console.log(JSON.stringify(res, null, 2))
await browser.close()
