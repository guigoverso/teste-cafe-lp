# Relatório de QA: teste-cafe (Opção 5, "Mesa de Domingo"), reteste 1

- **Data:** 2026-12-14 (rodada de reteste 1, depois das correções)
- **Commits testados:** `8e90423` (privacidade e links pendentes), `2c43191` (ícone do WhatsApp), `f283497` (CLS das fontes)
- **Build:** `npm run build` (ok) + `PORT=3000 node server/index.js` (servidor de produção). O servidor foi derrubado no fim.
- **Referência:** `design/opcao-5/index.html` e `design/handoff.md`
- **Ferramentas:** Playwright 1.66 (Chromium), @axe-core/playwright, Lighthouse (mobile e desktop)
- **Scripts (para reexecutar, com o servidor em :3000):**
  - `node tests/qa/qa.mjs`: itens 1 a 7, 9 e 10, página de privacidade, axe e snapshot → `reports/qa/results.json`
  - `node tests/qa/detalhes-visuais.mjs`: capturas de detalhe, cor do ícone dentro de botões, linha pontilhada e foco
  - `node tests/qa/cls-diagnostico.mjs`: origem do CLS
  - `node tests/qa/lighthouse.mjs`: Lighthouse → `reports/qa/lighthouse-*.report.{html,json}`
- **Ambiente:** o shim do nvm pede Node 26.6.0, que não está instalado. Os testes rodaram com Node 22.11.0 (`installs/v22.11.0` no PATH). O Vite avisa que pede 22.12 ou mais, mas o build passou.

## Histórico

| Rodada | Falhou | Precisa de atenção | Mudanças principais |
|---|---|---|---|
| 0 (inicial) | 1, 6, 7 | 8, axe | `/privacidade` 404, links `[CONFIRMAR]` quebrados, ícone do WhatsApp invisível, CLS de 0,07 a 0,14 |
| **1 (este)** | **6** (regressão leve) | 8, axe (latente) | 1 e 7 corrigidos; ícone corrigido; nova falha: barra mobile pela metade |

O que mudou da rodada 0 para a 1:
- **Item 1: falhou → passou.** `/privacidade` e `/privacidade.html` respondem 200. Os 13 hrefs com `[CONFIRMAR]` não são mais renderizados: `linkPendente()` em `src/content/copy.ts`.
- **Item 7: falhou → passou.** O CLS caiu de 0,074–0,137 para **0** nos 3 tamanhos, com e sem cache, e também no Lighthouse.
- **Ícone do WhatsApp em botões: corrigido.** A regra `.btn .ico { color: inherit }` funciona. Como os botões de WhatsApp estão ocultos (o número ainda é `[CONFIRMAR]`), a checagem foi feita com um botão de teste injetado (ver item 6).
- **Item 8: desempenho subiu.** Mobile foi de 83 para 88 e desktop de 94 para 100. A compressão continua ausente.
- **axe `region`: sumiu, mas só porque o botão flutuante não é mais renderizado.** O problema volta quando o número for preenchido.
- **Nova falha (efeito das correções):** a barra fixa mobile ficou com um só botão, ocupando metade da largura.
- A evidência da rodada 0 foi preservada em `reports/qa/rodada-0/` (relatório e JSONs).

## Resumo

| # | Item | Resultado |
|---|---|---|
| 1 | Links e CTAs | Passou |
| 2 | Formulário (vazio e válido) | Passou |
| 3 | Console e rede sem erros | Passou |
| 4 | Jornada completa | Passou |
| 5 | 375, 768 e 1440 px sem quebra nem transbordo | Passou |
| 6 | Fidelidade ao design | **Falhou** (barra mobile com o botão pela metade) e precisa de atenção manual |
| 7 | CLS baixo e movimento reduzido | Passou (CLS 0) |
| 8 | Lighthouse ≥ 80 e nada bloqueando a renderização | Precisa de atenção (88 no mobile e 100 no desktop; o CSS ainda bloqueia; sem compressão) |
| 9 | Alt nas imagens e nome nos botões | Passou |
| 10 | SEO básico | Passou (pendências de `[CONFIRMAR]`/domínio: canonical, og:url, og:image, JSON-LD) |
| — | Árvore de acessibilidade e axe | Passou agora: 0 violações. Precisa de atenção para o botão flutuante (problema latente) |

---

## 1. Links e CTAs: passou

49 links renderizados (eram 62; os 13 com destino `[CONFIRMAR]` deixaram de ser links). Nenhum quebrado:
- As 8 âncoras com botão (`#formulario`) e as do nav foram clicadas de verdade: o hash muda e o destino fica visível.
- `/privacidade.html` (formulário e rodapé) → 200. `/privacidade` (sem extensão) → 200 via `extensions: ['html']`.
- Os créditos (Pixabay) são externos e todos têm `rel="noopener noreferrer"`.
- Uma rota inexistente responde 404.

**Página de privacidade** (`public/privacidade.html`):
- `lang="pt-BR"`, title próprio, 1 H1 e 8 H2.
- Os 3 links (pular conteúdo e voltar) funcionam.
- Nenhum erro de console ou de CSP, e sem transbordo a 375 px.
- Contém 10 marcações `[CONFIRMAR]`, como esperado.

Captura: [privacidade-375.png](qa/privacidade-375.png)

Os WhatsApp, Maps, cardápio, Instagram e e-mail continuam sem destino. Agora isso é **pendência de conteúdo, não link quebrado**. Ao preencher os dados em `src/content/copy.ts`, os botões reaparecem sozinhos.

## 2. Formulário: passou

- **Envio vazio:**
  - Marca 6 campos inválidos.
  - As mensagens ficam ligadas por `aria-describedby`.
  - Aparece o resumo "Confira os campos destacados." e o foco vai para "nome".
  - Captura: [form-erros-375.png](qa/form-erros-375.png)
- **Telefone e e-mail inválidos:** são rejeitados, e a máscara funciona.
- **"Mais de 8":** mostra o aviso para grupos maiores.
- **Estado "Enviando...":** `disabled` e `aria-busy="true"`.
- **Erro de envio** (500 simulado): mostra a mensagem do briefing. Captura: [form-erro-envio-375.png](qa/form-erro-envio-375.png)
- **Envio válido real:** `POST /api/lead` → 201, mensagem de sucesso e foco na região de status. Captura: [form-sucesso-1440.png](qa/form-sucesso-1440.png). O lead de teste foi removido de `data/leads.jsonl`.

## 3. Console e rede: passou

Testado nos 3 tamanhos, com e sem movimento reduzido, com rolagem completa, e também na página de privacidade. Resultado:
- Nenhum erro de JS.
- Nenhuma resposta 4xx/5xx.
- **Nenhuma violação de CSP.**
- Nenhuma requisição a CDN ou a Google Fonts.

O único erro registrado é o 500 que o próprio teste simulou no item 2.

## 4. Jornada completa: passou

1. Página carregada.
2. Clique em "Reservar minha mesa" no hero (hash `#formulario`).
3. Preenchimento do formulário.
4. Envio (201).
5. "Pedido de reserva recebido!" aparece com foco.

Sem erros no console nem violações de CSP.

## 5. Responsivo (375, 768 e 1440): passou

`scrollWidth` é igual a `clientWidth` nos 3 tamanhos. Nenhum texto fica fora da viewport ou cortado.

Capturas: [lp-375.png](qa/lp-375.png), [lp-768.png](qa/lp-768.png), [lp-1440.png](qa/lp-1440.png). Nas capturas de página inteira, o header fixo e a barra mobile aparecem no meio da página: é efeito da captura.

## 6. Fidelidade ao design: falhou (regressão leve) / precisa de atenção manual

Comparações lado a lado (LP à esquerda, mockup à direita): [comparacao-375.jpg](qa/comparacao-375.jpg), [comparacao-768.jpg](qa/comparacao-768.jpg), [comparacao-1440.jpg](qa/comparacao-1440.jpg). Hero: [hero-lp-1440.png](qa/hero-lp-1440.png) e [hero-mockup-1440.png](qa/hero-mockup-1440.png).

**Consistente (sem mudança desde a rodada 0):**
- Os tokens de cor batem com o handoff (`#efe6da`, `#3d2b22`, `#4a5a3c` etc.).
- Tipografia: Young Serif 64px no H1 e 44px no H2, Nunito Sans 16px no corpo, eyebrow 14px/700 oliva, lead 20px marrom.
- Espaçamentos, ondas, arcos, cards, FAQ, formulário e rodapé seguem o mockup.
- O anel de foco duplo continua presente.

**Corrigido: ícone dentro de botões.** Um ícone `svg.ico` real foi clonado dentro de um `.btn` de cada variante. Em todas, o ícone herda a cor do botão: branco no `btn-primary`, **branco no `btn-secondary`** (era oliva sobre oliva) e café no `btn-ghost` e no `btn-light`. Evidência: `reports/qa/detalhes-visuais.json`, chave `lp-icoEmBotao`.

**Falha nova: barra fixa mobile com o botão pela metade.** A 375 px, a barra "Reserva rápida" ficou só com "Reservar", porque o botão de WhatsApp foi ocultado. O grid continua com 2 colunas, então o botão ocupa 171 px e a outra metade da barra fica vazia. Captura: [barra-mobile-375.png](qa/barra-mobile-375.png)
- Arquivo: `src/sections/Fixos.module.css` (`.bar`, `grid-template-columns: repeat(2, minmax(0, 1fr))`).
- Correção: usar `grid-auto-flow: column; grid-auto-columns: 1fr` no lugar das 2 colunas fixas, ou aplicar `.bar > :only-child { grid-column: 1 / -1 }`. Assim, um botão sozinho ocupa a largura toda.

**Movimento (seção 5 do handoff): presente.**
- O vapor do hero se move (5 estados diferentes em 2 s).
- A linha pontilhada de "como reservar" acompanha a rolagem (`dasharray 736,7/273,3`). Captura: [como-reservar-lp-1440.png](qa/como-reservar-lp-1440.png)
- Os 21 ícones `svg.draw` recebem o traço do anime.js.

Observação: na rolagem automática rápida do `qa.mjs` (saltos de 540 px a cada 120 ms), de 2 a 4 ícones de `#localizacao` às vezes ficaram sem desenhar a 768 e a 1440 px. Com rolagem real (roda do mouse ou `scrollIntoView` com pausa), os 4 ícones terminaram completos nos dois tamanhos. É um artefato do teste, mas vale conferir à mão.

**Precisam de atenção manual:**
- **Hero, `como-reservar`, formulário, `cta-final` e FAQ estão sem o botão secundário de WhatsApp** do mockup (o número é `[CONFIRMAR]`). O hero e o `cta-final` ficam só com o CTA primário. O comportamento está certo enquanto não houver número, mas o visual difere do mockup.
- **Textos que ainda citam o WhatsApp, sem link para ele:**
  - selo do hero ("Reserva por formulário ou WhatsApp")
  - passo 1 de `como-reservar`
  - intro do formulário ("Chame no WhatsApp.")
  - mensagem de erro de envio ("ou reserve pelo WhatsApp")
  - mensagem de sucesso ("fale com a gente agora pelo WhatsApp")
  - FAQ

  Isso se resolve quando o número chegar. Se a página for publicada antes, esses textos precisam ser revistos.
- A página de privacidade usa fontes do sistema (Georgia e system-ui), não a Young Serif e a Nunito Sans da LP. É aceitável para uma página legal, mas destoa um pouco do site.
- Seguem da rodada 0:
  - a foto redonda de `experiencia-1` é outra imagem (o handoff autoriza a troca);
  - o enquadramento do `hero-1` está um pouco diferente;
  - os campos não têm os placeholders do mockup;
  - o 4º card do cardápio fica sozinho na grade;
  - falta "· Campinas – SP" no rodapé;
  - `depoimentos` está ausente, como pede o handoff.

## 7. CLS e movimento reduzido: passou

| Tamanho | CLS rodada 0 | **CLS rodada 1** | Fontes bloqueadas | 2ª visita (cache) |
|---|---|---|---|---|
| 375 | 0,130 | **0** | 0 | 0 |
| 768 | 0,074 | **0** | — | — |
| 1440 | 0,119 | **0** | 0 | 0 |
| Lighthouse mobile / desktop | 0,042 / 0,137 | **0 / 0** | | |

O `dist/index.html` agora tem `<link rel="preload" as="font">` para `nunito-sans-latin-wght-normal` e `young-serif-latin-400-normal`, e `tokens.css` tem os fallbacks com métricas. Nenhum `layout-shift` foi registrado. Diagnóstico: `reports/qa/cls-diagnostico.json`.

**Movimento reduzido (`reducedMotion: 'reduce'`): passou.**
- Nenhum ícone recebe marcação do anime.js.
- Os 21 ícones ficam completos.
- A linha pontilhada aparece inteira (`dasharray: none`).
- O vapor fica parado.

Captura: [lp-375-reduced.png](qa/lp-375-reduced.png)

## 8. Lighthouse: precisa de atenção

| Preset | Desempenho | Acessibilidade | Boas práticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile | **88** (era 83) | 100 | 100 | 100 | 2,6 s | 3,4 s (H1) | 0 ms | 0 |
| Desktop | **100** (era 94) | 100 | 100 | 100 | 0,5 s | 0,7 s (`hero-1`) | 0 ms | 0 |

Relatórios: [lighthouse-mobile.report.html](qa/lighthouse-mobile.report.html), [lighthouse-desktop.report.html](qa/lighthouse-desktop.report.html). Resumo em `qa/lighthouse-resumo.json`.

O mínimo de 80 foi atingido. Continuam abertos:
- **O CSS bloqueia a renderização:** `assets/index-*.css`, cerca de 150 ms estimados no mobile (eram cerca de 600 ms).
- **Sem compressão de texto** (cerca de 235 KiB de economia): `server/index.js` não usa `compression`. Correção: `app.use(compression())` antes do `express.static`, ou compressão no proxy/CDN da publicação. É o ganho mais fácil que falta.
- **JavaScript não usado:** cerca de 139 KiB. **Imagens no mobile:** cerca de 67 KiB poderiam ser poupados (`sizes`/`srcset` em `src/content/images.json`).

## 9. Imagens e botões: passou

- As 10 imagens têm `alt`, `width` e `height`. O `hero-1` usa `fetchpriority="high"`.
- Os 10 botões e links-botão renderizados têm nome acessível (eram 18; os de WhatsApp estão ocultos).
- Nenhum SVG fica exposto sem `aria-hidden`.

## 10. SEO: passou

- Title com 44 caracteres
- Description com 135 caracteres
- `lang="pt-BR"`
- `og:title` e `og:description` presentes
- 1 único H1, sem saltos de nível nos headings

Pendências de domínio e cliente (sem mudança): `canonical`, `og:url`, `og:image` (só entra com `SITE_URL`) e JSON-LD `CafeOrCoffeeShop`.

## Árvore de acessibilidade e axe: passou (com atenção latente)

- **Snapshot:** [aria-snapshot.yaml](qa/aria-snapshot.yaml).
  - Landmarks: `header`, `main`, `footer` e nav "Seções", "Contato" e "Reserva rápida".
  - O formulário fica legível por máquina: 5 textbox, 3 combobox e 1 checkbox, todos com nome; obrigatórios marcados como `[required]`; botão "Solicitar reserva".
  - O link da política aponta para `/privacidade.html`.
- **axe a 1440:** 0 violações, 48 regras passam. Relatório: [axe-1440.json](qa/axe-1440.json). **axe a 375:** 0 violações.
- **Atenção latente:** a violação `region` da rodada 0 sumiu só porque o botão flutuante deixou de ser renderizado. Em `src/sections/Fixos.tsx`, o `<a className={s.float}>` continua fora de qualquer landmark. Quando o número do WhatsApp for preenchido, o axe volta a acusar. Correção: envolvê-lo num `<aside aria-label="Contato rápido">`.
- **`color-contrast` incompleto em 4 nós** (eram 9): texto sobre foto ou sombra. Conferir à mão, sobretudo a etiqueta "Reserve em menos de 1 minuto".
- **Ponto menor (sem mudança):** o nome do checkbox de LGPD inclui "(abre em nova aba)", porque o link fica dentro do `<label>`.

## Pendências de conteúdo (não são defeitos de código)

A LP mostra 46 marcações `[CONFIRMAR: ...]` em texto visível, e a página de privacidade mostra 10. Com o número do WhatsApp e as URLs de Maps, cardápio e Instagram preenchidos em `src/content/copy.ts`, os botões ocultos reaparecem. Nesse momento, é preciso retestar os itens 1 e 6 e o axe.

## Correções pedidas (rodada 1)

1. **Barra mobile pela metade** (`src/sections/Fixos.module.css`, `.bar`): o grid deve se adaptar a 1 ou 2 botões, por exemplo com `grid-auto-flow: column; grid-auto-columns: 1fr`.
2. **Compressão no servidor** (`server/index.js`): `compression`. Pendente desde a rodada 0.
3. **Botão flutuante fora de landmark** (`src/sections/Fixos.tsx`): envolver em `<aside aria-label>`. Pendente desde a rodada 0 e latente enquanto o número for `[CONFIRMAR]`.
4. **(Conteúdo)** Revisar os textos que citam o WhatsApp enquanto não houver número, ou preencher o número.
