# teste-cafe — landing page

Landing page de reservas para cafeteria artesanal em Campinas (React + Vite + TypeScript, servidor Express).

- `npm run dev` — Vite com proxy de `/api` para `http://localhost:3000` (rode `npm start` em outro terminal).
- `npm run build` — checagem de tipos + build em `dist/`.
- `npm start` — `node server/index.js` (serve `dist/` e `POST /api/lead`, porta `PORT` ou 3000).
- `npm run preview` — build + start.

Requer Node 22.12+ (ex.: `fnm exec --using=26.13.0 -- bash -c "npm install && npm run build"`). Com Node 22.11 o npm pula os binários nativos do Vite 8/rolldown e o build falha.

Variáveis: `PORT`, `TRUST_PROXY` (número de proxies à frente, padrão 0), `CSP_REPORT_ONLY=1` (CSP em modo relatório, só para o script de hashes).

Copy em `src/content/copy.ts`; imagens em `src/content/images.json`. Tudo que está como `[CONFIRMAR: ...]` depende do cliente.
