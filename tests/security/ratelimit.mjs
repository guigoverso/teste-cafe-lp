// Item 9: 10 requisições seguidas ao endpoint. Rodar por último (bloqueia o IP por 1 min).
import { writeFileSync } from 'node:fs'
const URL = process.env.URL || 'http://localhost:3001'
const OUT = new globalThis.URL('../../reports/security/rate-limit.txt', import.meta.url)
const linhas = []
for (let i = 1; i <= 10; i++) {
  const r = await fetch(`${URL}/api/lead`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
  const l = `#${i} ${r.status} RateLimit=${r.headers.get('ratelimit')} ${await r.text()}`
  linhas.push(l); console.log(l)
}
writeFileSync(OUT, linhas.join('\n') + '\n')
