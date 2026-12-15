# Relatório de segurança: teste-cafe

- Data: 2026-12-14 (reteste 2, depois da segunda rodada de correções)
- Alvo: `http://localhost:3001` (build de produção `dist/` servido por `server/index.js`, `PORT=3001`)
- Scripts: `tests/security/` (`headers.sh`, `form.mjs`, `browser.mjs`, `browser-extra.mjs`, `ratelimit.mjs`)
- Evidências: `reports/security/`

## Resumo

| # | Verificação | Resultado |
|---|---|---|
| 1 | Cabeçalhos de segurança presentes | passou |
| 2 | CSP sem `unsafe-inline`/`unsafe-eval`/`*` | passou |
| 3 | Sem exposição de versão (`Server`, `X-Powered-By`) | passou |
| 4 | Proteção contra clickjacking (iframe de outra origem) | passou |
| 5 | Cookies com `Secure`/`HttpOnly`/`SameSite` | não aplicável (nenhum cookie definido) |
| 6 | Honeypot no formulário | passou |
| 7 | Caracteres especiais / XSS / SQLi nos campos | passou |
| 8 | Validação no servidor | passou |
| 9 | Limitação de taxa no endpoint | passou |
| 10 | Páginas de erro sem stack trace/caminhos | passou |
| 11 | Redirecionamento HTTP→HTTPS | não aplicável (localhost) |

Nenhuma falha encontrada.

## Histórico
- **Rodada inicial (2026-12-14):** 11 itens: 9 passaram, 2 não aplicáveis (5 e 11), nenhuma falha.
- **Reteste 1 (2026-12-14):** todos os itens rodaram de novo sobre um build novo, que inclui os commits `8e90423` (privacidade e links), `2c43191` (ícone do WhatsApp) e `f283497` (preload de fontes). O resultado não mudou: 9 passaram, 2 não aplicáveis, nenhuma falha. Verificações novas nesta rodada:
  - os `<link rel="preload">` de fontes e imagem do `dist/index.html` não usam script nem estilo inline e não violam o CSP;
  - a página `/privacidade` (agora publicada) recebe os mesmos cabeçalhos, carrega sem nenhuma mensagem no console e não define cookies;
  - `privacidade.html` não tem `<script>`, `<style>`, `style=` nem atributos `on*=`.
  - `server/index.js` não mudou desde a rodada inicial.
- **Reteste 2 (2026-12-14):** todos os itens rodaram de novo sobre um build novo, que inclui o commit `4704d0b` (barra fixa mobile; só muda `src/sections/Fixos.module.css`). O resultado não mudou: 9 passaram, 2 não aplicáveis, nenhuma falha. Verificações novas nesta rodada:
  - script novo `tests/security/browser-extra.mjs`: a home em viewport mobile (375x812, toque) e a página `/privacidade` carregam com status 200, sem nenhuma mensagem no console (nenhuma violação de CSP nem erro de página) e sem cookies (`reports/security/browser-extra.json`);
  - o `dist/index.html` novo continua com um único `<script type="module" src=...>` externo e nenhum `<style>` ou `style=` inline; `privacidade.html` continua sem `<script>`, `<style>`, `style=` e `on*=`;
  - `server/index.js` continua sem mudanças (nenhuma alteração em `server/` ou `src/` fora do commit acima).

## Detalhes

### 1. Cabeçalhos de segurança: passou
Capturados em `reports/security/headers-home.txt`:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `Content-Security-Policy: default-src 'self';script-src 'self';script-src-attr 'none';style-src 'self';img-src 'self' data:;font-src 'self';connect-src 'self';object-src 'none';base-uri 'self';form-action 'self';frame-ancestors 'none'`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`

Ausentes: nenhum. Extras do helmet: COOP, CORP, `X-Permitted-Cross-Domain-Policies`, `Origin-Agent-Cluster`.

### 2. CSP permissiva: passou
Não há `unsafe-inline`, `unsafe-eval` nem `*`. Ao carregar a home e `/privacidade` no Chrome, nenhuma violação de CSP apareceu no console (`reports/security/browser.json`, `consoleHome: []`; `/privacidade` e a home em viewport mobile também com console vazio em `browser-extra.json`).
Observação: `server/csp-style-hashes.json` não existe, então `style-src` é só `'self'`. Hoje a página não usa `<style>` inline, então nada quebra. Se um dia entrar algum, gere os hashes em vez de afrouxar com `unsafe-inline`.

### 3. Exposição de versão: passou
Não há cabeçalho `Server` nem `X-Powered-By` (`app.disable('x-powered-by')`).

### 4. Clickjacking: passou
Página de teste em outra origem (`http://localhost:5055`) com `<iframe src="http://localhost:3001">`. O Chromium bloqueou o frame:
`Framing 'http://localhost:3001/' violates the following Content Security Policy directive: "frame-ancestors 'none'". The request has been blocked.`
Evidência: `reports/security/iframe-terceiros.png` e `browser.json` (campo `iframe`).

### 5. Cookies: não aplicável
`context.cookies()` retornou `[]` e `document.cookie` veio vazio, na home (desktop e mobile) e em `/privacidade`. O site não define cookies.

### 6. Honeypot: passou
O campo `input[name="website"]` existe, com `tabIndex=-1` e `autocomplete="off"`, dentro de um contêiner `aria-hidden="true"` e posicionado fora da tela (`x=-10000`). No servidor, se o honeypot vier preenchido, a resposta é `200 {"ok":true}` e nada é gravado (teste "honeypot preenchido" em `form-endpoint.json`, `gravouLinhas: 0`).

### 7. Caracteres especiais: passou
- Direto no endpoint: `nome` com `<script>alert(1)</script>` e com `1' OR '1'='1` → `400` com `campos:["nome"]`. `email` com `<script>@x` → `400`. Nome com apóstrofo (`D'Avila`) e `observacoes` com `<script>`, `' OR '1'='1` e `<img onerror>` → `201`, gravados como texto puro em JSON (não há banco SQL, então não existe vetor de SQLi).
- Pelo front: com `<script>` no nome, o envio foi barrado no cliente ("Informe seu nome (2 a 80 letras).") e nenhuma requisição saiu. Com o payload em observações, o envio retornou `201`. Nenhum script rodou: nenhum diálogo apareceu e não entrou `<img>` no DOM. O código não usa `dangerouslySetInnerHTML` nem `innerHTML`.
- Recomendação para quando houver integração ([CONFIRMAR: destino dos pedidos]): ao exibir os dados em e-mail ou painel, escape o HTML. O campo `observacoes` aceita texto livre e é gravado sem alteração.

### 8. Validação no servidor: passou
Esquema zod `.strict()` em `server/index.js`. Testes direto no endpoint (`reports/security/form-endpoint.json`): corpo vazio → 400; campo extra → 400; `pessoas: 999`, `horario: "03:00"` e data passada → 400 (`campos:["data","horario","pessoas"]`); `consentimento: false` → 400; corpo em array → 400; `Content-Type: text/plain` → 400; JSON malformado → 400 genérico (`erro-json-malformado.txt`). O corpo tem limite de 10 kB. Todos os 13 casos deram o resultado esperado (repetidos no reteste 2, com o mesmo resultado).

### 9. Limitação de taxa: passou
10 POSTs seguidos: os 5 primeiros responderam `400` (corpo inválido de propósito) e do 6º ao 10º veio `429 {"ok":false,"error":"muitas_requisicoes"}`, com o cabeçalho `RateLimit: "5-in-1min"`. Evidência: `reports/security/rate-limit.txt`.
Para produção atrás de proxy ou CDN: configure `TRUST_PROXY`, senão todos os visitantes dividem o mesmo IP do proxy.

### 10. Páginas de erro: passou
- 404 de página: `text/plain` com "Página não encontrada." (`erro-404.txt`)
- 404 de API: `{"ok":false,"error":"nao_encontrado"}` (`erro-404-api.txt`)
- JSON malformado: `{"ok":false,"error":"dados_invalidos"}`, sem stack trace
- Caminhos sensíveis: `/.git/config`, `/.env`, `/server/index.js`, `/..%2fserver/index.js`, `/data/leads.jsonl` e `/package.json` → todos `404`
- 500: não deu para provocar pela interface. Pela leitura do código, o handler de erro responde só "Ocorreu um erro. Tente novamente." ou `erro_interno` e registra a mensagem apenas no log do servidor.

### 11. HTTP→HTTPS: não aplicável
Ambiente localhost. Com `NODE_ENV=production`, o CSP inclui `upgrade-insecure-requests` e o HSTS já está ativo. O redirecionamento 301 em si precisa ser configurado na hospedagem ou no proxy.

## Observações do ambiente de teste
- O proxy do nvm-windows tentou usar Node v26.6.0, que não está instalado. Por isso o build e o servidor rodaram com o Node v22.11.0 chamado direto. O `package.json` pede `>=22.12`.
- Nos retestes, o build e o servidor rodaram com `PATH` apontando para `.../nvm/installs/v22.11.0`. O Playwright usou o Chrome instalado (`C:/Program Files/Google/Chrome/Application/chrome.exe`) com o `playwright-core` do projeto.
- Os testes de segurança já gravaram 9 pedidos falsos em `data/leads.jsonl`, 3 em cada rodada, com os nomes "Teste Seguranca", "D'Avila" e "Teste D'Avila". A linha do QA ("Maria Teste QA") não está mais no arquivo, que agora tem só essas 9 linhas de teste. Apague tudo antes de usar o arquivo de verdade.
- `package.json` e `package-lock.json` estão modificados e ainda sem commit. `tests/` e `reports/` não estão versionados.
