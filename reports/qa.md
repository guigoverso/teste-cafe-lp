# Relatório de QA: teste-cafe (Opção 5, "Mesa de Domingo"), reteste 2

- **Data:** 2026-12-14 (rodada de reteste 2, depois das correções da rodada 1)
- **Commit testado:** `4704d0b` (barra fixa mobile ocupa a largura toda quando só há um botão)
- **Build:** `npm run build` (ok) + `PORT=3000 node server/index.js` (servidor de produção). O servidor foi derrubado no fim.
- **Referência:** `design/opcao-5/index.html` e `design/handoff.md`
- **Ferramentas:** Playwright 1.66 (Chromium), @axe-core/playwright, Lighthouse (mobile e desktop)
- **Scripts (para reexecutar, com o servidor em :3000):**
  - `node tests/qa/qa.mjs`: itens 1 a 7, 9 e 10, página de privacidade, axe e snapshot → `reports/qa/results.json`
  - `node tests/qa/detalhes-visuais.mjs`: capturas de detalhe, cor do ícone dentro de botões, linha pontilhada e foco
  - `node tests/qa/cls-diagnostico.mjs`: origem do CLS
  - `node tests/qa/lighthouse.mjs`: Lighthouse → `reports/qa/lighthouse-*.report.{html,json}`
  - **novo** `node tests/qa/barra-mobile.mjs`: barra fixa mobile com 1 e 2 botões, a 375 e 320 px → `reports/qa/barra-mobile.json`
  - **novo** `node tests/qa/icones-rolagem-lenta.mjs`: confere o desenho dos ícones com rolagem de roda do mouse
- **Ambiente:** o shim do nvm pede Node 26.6.0, que não está instalado. Os testes rodaram com Node 22.11.0 (`installs/v22.11.0` no PATH). O Vite avisa que pede 22.12 ou mais, mas o build passou.

## Histórico

| Rodada | Falhou | Precisa de atenção | Mudanças principais |
|---|---|---|---|
| 0 (inicial) | 1, 6, 7 | 8, axe | `/privacidade` 404, links `[CONFIRMAR]` quebrados, ícone do WhatsApp invisível, CLS de 0,07 a 0,14 |
| 1 | 6 (regressão leve) | 8, axe (latente) | 1 e 7 corrigidos; ícone corrigido; nova falha: barra mobile pela metade |
| **2 (este)** | **nenhum** | 6 (manual), 8, axe (latente) | Barra mobile corrigida; compressão e `<aside>` do botão flutuante seguem pendentes |

O que mudou da rodada 1 para a 2:
- **Item 6: falhou → passou, com atenção manual.** A barra "Reserva rápida" agora ocupa a largura toda com um botão (351 px a 375 px de viewport) e divide em duas colunas iguais quando há dois botões (172 + 172 px, testado com um botão injetado). Captura: [barra-mobile-375.png](qa/barra-mobile-375.png) e [barra-mobile-375-dois-botoes.png](qa/barra-mobile-375-dois-botoes.png).
- **Item 8: mobile 88 → 85.** É variação de medição: o commit só mexeu em CSS da barra. Continua acima de 80. A compressão continua ausente.
- **axe:** continua com 0 violações. O `color-contrast` incompleto foi de 4 para 7 nós (header sobre foto e o cartão de Maps com gradiente). Não é regressão de código: depende da posição de rolagem na hora da análise.
- **Não corrigidos (pedidos na rodada 1):** compressão em `server/index.js` e `<aside>` em volta do botão flutuante em `src/sections/Fixos.tsx`.
- A evidência da rodada 1 foi preservada em `reports/qa/rodada-1/` (relatório, JSONs e a captura antiga da barra). A da rodada 0 está em `reports/qa/rodada-0/`.

## Resumo

| # | Item | Resultado |
|---|---|---|
| 1 | Links e CTAs | Passou |
| 2 | Formulário (vazio e válido) | Passou |
| 3 | Console e rede sem erros | Passou |
| 4 | Jornada completa | Passou |
| 5 | 375, 768 e 1440 px sem quebra nem transbordo | Passou |
| 6 | Fidelidade ao design | Passou (barra corrigida), com pontos de atenção manual |
| 7 | CLS baixo e movimento reduzido | Passou (CLS 0) |
| 8 | Lighthouse ≥ 80 e nada bloqueando a renderização | Precisa de atenção (85 no mobile e 100 no desktop; o CSS ainda bloqueia; sem compressão) |
| 9 | Alt nas imagens e nome nos botões | Passou |
| 10 | SEO básico | Passou (pendências de `[CONFIRMAR]`/domínio: canonical, og:url, og:image, JSON-LD) |
| — | Árvore de acessibilidade e axe | Passou: 0 violações. Precisa de atenção para o botão flutuante (problema latente) |

---

## 1. Links e CTAs: passou

Sem mudança desde a rodada 1. 49 links renderizados, nenhum quebrado:
- As âncoras com botão (`#formulario`) e as do nav foram clicadas de verdade: o hash muda e o destino fica visível.
- `/privacidade.html` (formulário e rodapé) → 200. `/privacidade` (sem extensão) → 200.
- Os créditos (Pixabay) são externos e todos têm `rel="noopener noreferrer"`.
- Uma rota inexistente responde 404.

**Página de privacidade** (`public/privacidade.html`): `lang="pt-BR"`, title próprio, 1 H1 e 8 H2; os 3 links funcionam; nenhum erro de console ou de CSP; sem transbordo a 375 px; 10 marcações `[CONFIRMAR]`, como esperado. Captura: [privacidade-375.png](qa/privacidade-375.png)

WhatsApp, Maps, cardápio, Instagram e e-mail continuam sem destino: é **pendência de conteúdo, não link quebrado**. Ao preencher os dados em `src/content/copy.ts`, os botões reaparecem sozinhos.

## 2. Formulário: passou

Sem mudança desde a rodada 1.
- **Envio vazio:** marca 6 campos inválidos, mensagens ligadas por `aria-describedby`, resumo "Confira os campos destacados." e foco em "nome". Captura: [form-erros-375.png](qa/form-erros-375.png)
- **Telefone e e-mail inválidos** são rejeitados; a máscara funciona. **"Mais de 8"** mostra o aviso para grupos maiores.
- **Estado "Enviando..."**: `disabled` e `aria-busy="true"`.
- **Erro de envio** (500 simulado): mostra a mensagem do briefing. Captura: [form-erro-envio-375.png](qa/form-erro-envio-375.png)
- **Envio válido real:** `POST /api/lead` → 201, mensagem de sucesso e foco na região de status. Captura: [form-sucesso-1440.png](qa/form-sucesso-1440.png). O lead de teste ("Maria Teste QA") foi removido de `data/leads.jsonl`; as linhas do agente de Segurança foram mantidas.

## 3. Console e rede: passou

Testado nos 3 tamanhos, com e sem movimento reduzido, com rolagem completa, e na página de privacidade: nenhum erro de JS, nenhuma resposta 4xx/5xx, **nenhuma violação de CSP**, nenhuma requisição a CDN ou a Google Fonts. O único erro registrado é o 500 que o próprio teste simula no item 2.

## 4. Jornada completa: passou

Página carregada → clique em "Reservar minha mesa" no hero (`#formulario`) → preenchimento → envio (201) → "Pedido de reserva recebido!" com foco. Sem erros no console nem violações de CSP.

## 5. Responsivo (375, 768 e 1440): passou

`scrollWidth` igual a `clientWidth` nos 3 tamanhos, com e sem movimento reduzido. Nenhum texto fora da viewport ou cortado. A barra mobile também foi conferida a 320 px: com um botão ele ocupa 296 px, sem transbordo.

Capturas: [lp-375.png](qa/lp-375.png), [lp-768.png](qa/lp-768.png), [lp-1440.png](qa/lp-1440.png). Nas capturas de página inteira, o header fixo e a barra mobile aparecem no meio da página: é efeito da captura.

## 6. Fidelidade ao design: passou / precisa de atenção manual

Comparações lado a lado (LP à esquerda, mockup à direita): [comparacao-375.jpg](qa/comparacao-375.jpg), [comparacao-768.jpg](qa/comparacao-768.jpg), [comparacao-1440.jpg](qa/comparacao-1440.jpg). Hero: [hero-lp-1440.png](qa/hero-lp-1440.png) e [hero-mockup-1440.png](qa/hero-mockup-1440.png).

**Corrigido nesta rodada: barra fixa mobile.** `src/sections/Fixos.module.css` usa agora `grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr)`. Medições (`reports/qa/barra-mobile.json`):

| Viewport | 1 botão (situação atual) | 2 botões (simulado) |
|---|---|---|
| 375 | "Reservar" com 351 px (largura toda menos o padding de 12 px) | 172 + 172 px, gap de 8 px |
| 320 | 296 px | 144 + 144 px |
| 768 | barra oculta (`display: none`), como esperado | — |

Capturas: [barra-mobile-375.png](qa/barra-mobile-375.png) (um botão) e [barra-mobile-375-dois-botoes.png](qa/barra-mobile-375-dois-botoes.png) (com um segundo botão injetado). A captura da rodada 1, com o botão pela metade, está em `qa/rodada-1/barra-mobile-375.png`.

**Consistente (sem mudança):**
- Os tokens de cor batem com o handoff (`#efe6da`, `#3d2b22`, `#4a5a3c` etc.).
- Tipografia: Young Serif 64px no H1 e 44px no H2, Nunito Sans 16px no corpo, eyebrow 14px/700 oliva, lead 20px marrom.
- Espaçamentos, ondas, arcos, cards, FAQ, formulário e rodapé seguem o mockup.
- O anel de foco duplo continua presente (`foco-header-cta.png`).
- Ícone dentro de botões continua herdando a cor do botão em todas as variantes (`detalhes-visuais.json`, chave `lp-icoEmBotao`).

**Movimento (seção 5 do handoff): presente.**
- O vapor do hero se move (5 estados diferentes em 2 s).
- A linha pontilhada de "como reservar" acompanha a rolagem. Captura: [como-reservar-lp-1440.png](qa/como-reservar-lp-1440.png)
- Os 21 ícones `svg.draw` recebem o traço do anime.js.
- Na rolagem automática rápida do `qa.mjs`, 4 ícones ficaram sem terminar a 1440 px (na rodada 1 foram 2 a 768 e 3 a 1440). O novo `icones-rolagem-lenta.mjs`, com roda do mouse e pausas, encontrou **0 ícones incompletos** a 768 e a 1440. Confirma que é artefato do teste rápido, não defeito.

**Precisam de atenção manual (sem mudança desde a rodada 1):**
- **Hero, `como-reservar`, formulário, `cta-final` e FAQ estão sem o botão secundário de WhatsApp** do mockup (o número é `[CONFIRMAR]`). O comportamento está certo enquanto não houver número, mas o visual difere do mockup.
- **Textos que ainda citam o WhatsApp, sem link para ele:** selo do hero, passo 1 de `como-reservar`, intro do formulário, mensagem de erro de envio, mensagem de sucesso e FAQ. Se a página for publicada antes de o número chegar, esses textos precisam ser revistos.
- A página de privacidade usa fontes do sistema (Georgia e system-ui), não as fontes da LP.
- Seguem da rodada 0: foto redonda de `experiencia-1` diferente (o handoff autoriza); enquadramento do `hero-1` um pouco diferente; campos sem os placeholders do mockup; 4º card do cardápio sozinho na grade; falta "· Campinas – SP" no rodapé; `depoimentos` ausente, como pede o handoff.

## 7. CLS e movimento reduzido: passou

| Tamanho | CLS rodada 0 | CLS rodada 1 | **CLS rodada 2** |
|---|---|---|---|
| 375 (normal / sem fontes / cache) | 0,130 | 0 | **0 / 0 / 0** |
| 768 | 0,074 | 0 | **0** |
| 1440 (normal / sem fontes / cache) | 0,119 | 0 | **0 / 0 / 0** |
| Lighthouse mobile / desktop | 0,042 / 0,137 | 0 / 0 | **0 / 0** |

Nenhum `layout-shift` registrado. Diagnóstico: `reports/qa/cls-diagnostico.json`.

**Movimento reduzido (`reducedMotion: 'reduce'`): passou.** Nenhum ícone recebe marcação do anime.js, os 21 ícones ficam completos, a linha pontilhada aparece inteira (`dasharray: none`) e o vapor fica parado. Captura: [lp-375-reduced.png](qa/lp-375-reduced.png)

## 8. Lighthouse: precisa de atenção

| Preset | Desempenho | Acessibilidade | Boas práticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile | **85** (r1: 88, r0: 83) | 100 | 100 | 100 | 2,6 s | 3,8 s | 0 ms | 0 |
| Desktop | **100** (r1: 100, r0: 94) | 100 | 100 | 100 | 0,5 s | 0,7 s (`hero-1`) | 0 ms | 0 |

Relatórios: [lighthouse-mobile.report.html](qa/lighthouse-mobile.report.html), [lighthouse-desktop.report.html](qa/lighthouse-desktop.report.html). Resumo em `qa/lighthouse-resumo.json`.

O mínimo de 80 foi atingido. A queda de 88 para 85 no mobile é variação entre execuções (LCP 3,4 → 3,8 s com a mesma página); nenhum arquivo do caminho de carregamento mudou. Continuam abertos:
- **O CSS bloqueia a renderização:** `assets/index-*.css`, cerca de 150 ms estimados no mobile.
- **Sem compressão de texto** (cerca de 235 KiB de economia): `server/index.js` ainda não usa `compression`. Correção: `app.use(compression())` antes do `express.static`, ou compressão no proxy/CDN da publicação. É o ganho mais fácil e daria folga ao mobile, que está a 5 pontos do mínimo.
- **JavaScript não usado:** cerca de 139 KiB. **Imagens no mobile:** cerca de 67 KiB (`sizes`/`srcset` em `src/content/images.json`).

## 9. Imagens e botões: passou

- As 10 imagens têm `alt`, `width` e `height`. O `hero-1` usa `fetchpriority="high"`.
- Todos os botões e links-botão renderizados têm nome acessível.
- Nenhum SVG fica exposto sem `aria-hidden`.

## 10. SEO: passou

Title com 44 caracteres, description com 135, `lang="pt-BR"`, `og:title` e `og:description`, 1 único H1 e headings sem saltos. Pendências de domínio e cliente (sem mudança): `canonical`, `og:url`, `og:image` (só entram com `SITE_URL`) e JSON-LD `CafeOrCoffeeShop`.

## Árvore de acessibilidade e axe: passou (com atenção latente)

- **Snapshot:** [aria-snapshot.yaml](qa/aria-snapshot.yaml). Landmarks `header`, `main`, `footer` e nav "Seções", "Contato" e "Reserva rápida". O formulário é legível por máquina: 5 textbox, 3 combobox e 1 checkbox, todos com nome; obrigatórios marcados como `[required]`; botão "Solicitar reserva".
- **axe a 1440:** 0 violações, 48 regras passam. Relatório: [axe-1440.json](qa/axe-1440.json). **axe a 375:** 0 violações.
- **Atenção latente (não corrigido):** em `src/sections/Fixos.tsx`, o `<a className={s.float}>` continua fora de qualquer landmark. Hoje não é renderizado (número pendente), mas quando o WhatsApp for preenchido o axe volta a acusar `region`. Correção: envolvê-lo num `<aside aria-label="Contato rápido">`.
- **`color-contrast` incompleto em 7 nós** (eram 4): marca e 3 links do nav do header ("element contains an image node", ou seja, o header estava sobre uma foto no momento da análise) e o texto do cartão de Maps ("background gradient"). Conferir à mão o contraste do header translúcido sobre fotos e do cartão de Maps.
- **Ponto menor (sem mudança):** o nome do checkbox de LGPD inclui "(abre em nova aba)", porque o link fica dentro do `<label>`.

## Pendências de conteúdo (não são defeitos de código)

A LP mostra marcações `[CONFIRMAR: ...]` em texto visível (nome, endereço, WhatsApp etc.), e a página de privacidade mostra 10. Com o número do WhatsApp e as URLs de Maps, cardápio e Instagram preenchidos em `src/content/copy.ts`, os botões ocultos reaparecem. Nesse momento, é preciso retestar os itens 1 e 6 (incluindo `barra-mobile.mjs`, que já cobre o caso de 2 botões) e o axe.

## Correções pendentes (rodada 2)

Nenhum item falhou. Recomendações que seguem abertas:
1. **Compressão no servidor** (`server/index.js`): `compression`. Pendente desde a rodada 0.
2. **Botão flutuante fora de landmark** (`src/sections/Fixos.tsx`): envolver em `<aside aria-label>`. Pendente desde a rodada 0, latente enquanto o número for `[CONFIRMAR]`.
3. **(Conteúdo)** Revisar os textos que citam o WhatsApp enquanto não houver número, ou preencher o número.
