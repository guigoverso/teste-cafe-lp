# Relatório de QA: teste-cafe (Opção 5, "Mesa de Domingo")

- **Data:** 2026-12-14
- **Build:** `npm run build` (ok) + `PORT=3000 node server/index.js` (servidor de produção)
- **Referência:** `design/opcao-5/index.html` e `design/handoff.md`
- **Ferramentas:** Playwright 1.66 (Chromium), @axe-core/playwright, Lighthouse (mobile e desktop)
- **Scripts (para reexecutar, com o servidor em :3000):**
  - `node tests/qa/qa.mjs`: itens 1 a 7, 9 e 10, axe e snapshot de acessibilidade → `reports/qa/results.json`
  - `node tests/qa/detalhes-visuais.mjs`: capturas de detalhe, ícone do WhatsApp, linha pontilhada e foco
  - `node tests/qa/cls-diagnostico.mjs`: origem do CLS
  - `node tests/qa/lighthouse.mjs`: Lighthouse → `reports/qa/lighthouse-*.report.{html,json}`
- **Ambiente:** o shim do nvm pede Node 26.6.0, que não está instalado. Os testes rodaram com Node 22.11.0 (o Vite avisa que pede 22.12 ou mais, mas o build passou).

## Resumo

| # | Item | Resultado |
|---|---|---|
| 1 | Links e CTAs | **Falhou** (`/privacidade` dá 404; links de WhatsApp, Maps, cardápio, Instagram e e-mail ainda com `[CONFIRMAR]`) |
| 2 | Formulário (vazio e válido) | Passou |
| 3 | Console e rede sem erros | Passou |
| 4 | Jornada completa | Passou |
| 5 | 375, 768 e 1440 px sem quebra nem transbordo | Passou |
| 6 | Fidelidade ao design | **Falhou** (ícone do WhatsApp invisível nos botões) e precisa de atenção manual |
| 7 | CLS baixo | **Falhou** (CLS de 0,07 a 0,14 na primeira visita, causado pela troca de fontes) |
| 8 | Lighthouse ≥ 80 e nada bloqueando a renderização | Precisa de atenção (desempenho 83 no mobile e 94 no desktop; o CSS bloqueia a renderização; sem compressão) |
| 9 | Alt nas imagens e nome nos botões | Passou |
| 10 | SEO básico | Passou (com pendências de `[CONFIRMAR]`: canonical, og:url, og:image, JSON-LD) |
| — | Árvore de acessibilidade e axe | Precisa de atenção (1 violação moderada `region` no botão flutuante) |

---

## 1. Links e CTAs: falhou

62 links verificados. As 8 âncoras internas com botão (`#formulario` e as do nav) foram clicadas de verdade: o hash muda e o destino fica visível. A rota inexistente responde 404 próprio.

Links quebrados ou que não levam a lugar nenhum:

| Link | Onde | Problema |
|---|---|---|
| `/privacidade` | formulário (LGPD) e rodapé | **HTTP 404**: a página não existe |
| `https://wa.me/55%5BCONFIRMAR...` | hero, como-reservar, formulário, cta-final, faq, barra mobile, flutuante, rodapé (9 links) | Número `[CONFIRMAR: DDD+número]`: o wa.me não abre conversa |
| `[CONFIRMAR: URL do cardápio]` | cardápio, "Ver cardápio completo" | href relativo inválido (vira 404) |
| `[CONFIRMAR: link do Google Maps]` | localização, "Como chegar" e cartão "Ver no Google Maps" | idem |
| `[CONFIRMAR: URL do Instagram]` | rodapé | idem |
| `mailto:[CONFIRMAR: e-mail]` | rodapé | mailto inválido |

O que mudar:
- **`/privacidade`** (`src/content/copy.ts` → `rodape.politica`, usado em `src/sections/Formulario.tsx` e `src/sections/Rodape.tsx`): criar a página (por exemplo `public/privacidade.html`, servida pelo `express.static`) ou apontar para uma âncora que exista. Como o checkbox de LGPD remete a ela, é um bloqueio para publicar.
- **Demais links:** dependem do cliente (`WHATSAPP_NUMERO`, `cardapio.ctaCardapio`, `localizacao.ctaMapa`, `rodape.contatos` em `src/content/copy.ts`). Enquanto não houver dado, convém esconder o botão ou trocar por um link que funcione, em vez de publicar um href quebrado.

Todos os `target="_blank"` têm `rel="noopener noreferrer"`.

## 2. Formulário: passou

- **Envio vazio:** marca 6 campos como inválidos (nome, whatsapp, data, horário, pessoas, consentimento), com mensagens ligadas por `aria-describedby`, resumo "Confira os campos destacados." e foco no primeiro campo inválido (nome). Captura: [form-erros-375.png](qa/form-erros-375.png)
- **E-mail e telefone inválidos** são rejeitados. A máscara do telefone funciona.
- **"Mais de 8"** mostra o aviso com o link do WhatsApp.
- **Estado "Enviando...":** botão `disabled` e `aria-busy="true"`.
- **Erro de envio** (500 simulado): mostra a mensagem do briefing e o botão do WhatsApp. Captura: [form-erro-envio-375.png](qa/form-erro-envio-375.png)
- **Envio válido real:** `POST /api/lead` → 201, mensagem de sucesso e foco na região de status. Captura: [form-sucesso-1440.png](qa/form-sucesso-1440.png)

## 3. Console e rede: passou

Nos 3 tamanhos, com e sem movimento reduzido, incluindo rolagem completa: nenhum erro de JS, nenhuma requisição 4xx/5xx e **nenhuma violação de CSP**. O único erro registrado é o 500 que o próprio teste simulou no item 2. Nenhuma requisição a `fonts.googleapis.com` ou a CDN: as fontes são servidas pelo próprio site.

## 4. Jornada completa: passou

Página → clique em "Reservar minha mesa" no hero (hash `#formulario`) → preenchimento → envio (201) → mensagem "Pedido de reserva recebido!" com foco. Sem erros no console. (O lead de teste gravado em `data/leads.jsonl` foi removido depois.)

## 5. Responsivo (375, 768 e 1440): passou

`scrollWidth` igual a `clientWidth` nos 3 tamanhos: não há scroll horizontal. Nenhum texto fica fora da viewport ou cortado por `overflow`. O badge, a folha do hero e a foto redonda de `experiencia` não vazam.

Capturas de página inteira: [lp-375.png](qa/lp-375.png), [lp-768.png](qa/lp-768.png), [lp-1440.png](qa/lp-1440.png). Nessas capturas, o header fixo e a barra mobile aparecem no meio da página: é um efeito da captura de página inteira, não um defeito.

## 6. Fidelidade ao design: falhou / precisa de atenção manual

Comparações lado a lado (LP à esquerda, mockup à direita): [comparacao-375.jpg](qa/comparacao-375.jpg), [comparacao-768.jpg](qa/comparacao-768.jpg), [comparacao-1440.jpg](qa/comparacao-1440.jpg). Hero em detalhe: [hero-lp-1440.png](qa/hero-lp-1440.png) e [hero-mockup-1440.png](qa/hero-mockup-1440.png).

**Consistente:** os tokens de cor batem com o handoff (linho `#efe6da`, café `#3d2b22`, oliva `#4a5a3c` etc.). Tipografia igual: Young Serif no H1 (64px) e no H2 (44px), Nunito Sans no corpo (16px), eyebrow 14px/700 oliva, lead 20px marrom. Também batem os espaçamentos, as ondas, os arcos e redondos, os cards, o FAQ, o formulário e o rodapé. O anel de foco duplo aparece nos links e botões e fica invertido no `cta-final`.

**Falha: ícone do WhatsApp invisível nos botões.** Nos `.btn-secondary` (hero, como-reservar, formulário, cta-final, faq e barra mobile) o espaço do ícone existe, mas ele não aparece. A regra `.ico { color: var(--color-olive) }` vence a herança do botão, e o traço fica oliva sobre fundo oliva (no mockup o traço é branco).
- Arquivo: `src/index.css` (regras `.ico` e `.btn svg`) ou `src/components/StrokeIcon.tsx`.
- Correção: adicionar `.btn .ico { color: inherit; }` ou não aplicar a classe `ico` ao ícone dentro de `CtaLink`.
- Evidência: `reports/qa/detalhes-visuais.json`, chave `lp-whatsIcon` (stroke `rgb(74, 90, 60)` contra o branco do mockup).

**Movimento (seção 5 do handoff): presente.**
- Os 21 ícones `svg.draw` recebem o traço do anime.js e terminam completos depois da rolagem.
- O vapor do hero se move (5 estados diferentes em 2 s).
- A linha pontilhada do "como reservar" acompanha a rolagem: com os passos no meio da tela ela fica parcialmente revelada (`dasharray 736/273`, contra 745/265 no mockup) e some no topo da página, como esperado. Captura: [como-reservar-lp-1440.png](qa/como-reservar-lp-1440.png)

**Precisam de atenção manual (desvios pequenos ou de conteúdo):**
- A foto redonda de `experiencia-1` é outra imagem (duas amigas à janela) e não a 2940553 do mockup. O handoff autorizava a troca, e o alt descreve a imagem nova. A foto é escura: vale aprovar com o cliente.
- O enquadramento do `hero-1` está um pouco diferente do mockup (a xícara fica mais à direita).
- Os campos do formulário não têm os placeholders do mockup ("(19) 99999-9999", exemplo em observações). As dicas abaixo dos campos cobrem a informação.
- Com 4 itens no cardápio (o mockup tem 5), o 4º card fica sozinho na grade de 2 colunas. Isso se resolve quando os itens reais chegarem.
- O rodapé não tem o "· Campinas – SP" depois do endereço.
- A seção `depoimentos` está ausente, como pede o handoff, e a onda sage → paper encaixa.

## 7. CLS e movimento reduzido: falhou (CLS)

| Tamanho | CLS (1ª visita) | Com fontes bloqueadas | 2ª visita (cache) |
|---|---|---|---|
| 375 | **0,130** | 0 | 0 |
| 768 | 0,074 | — | — |
| 1440 | **0,119** (Lighthouse desktop: 0,137) | 0 | 0 |

A causa é a **troca de fontes** (`font-display: swap` sem preload). Por volta de 200 ms o texto do hero muda de métrica: no mobile, o lead, os selos e os CTAs descem cerca de 42 px; no desktop, a coluna de texto e o visual do hero se deslocam. Com as fontes bloqueadas ou em cache, o CLS é 0. Diagnóstico: `reports/qa/cls-diagnostico.json`.

- Arquivos: `index.html` (ou o plugin em `vite.config.ts`) e o import das fontes em `src/main.tsx` / `src/styles/tokens.css`.
- Correção: dar `<link rel="preload" as="font" type="font/woff2" crossorigin>` para `young-serif-latin-400-normal` e `nunito-sans-latin-wght-normal` (as URLs com hash podem ser injetadas no `transformIndexHtml`). Outra opção é criar `@font-face` de fallback com `size-adjust`, `ascent-override` e `descent-override` ajustados a Georgia e Arial. Meta: CLS abaixo de 0,1, de preferência perto de 0.

**Movimento reduzido (`reducedMotion: 'reduce'`): passou.** Nenhum ícone recebe marcação do anime.js, todos ficam completos, a linha pontilhada aparece inteira (`dasharray: none`) e o vapor fica parado. O conteúdo aparece completo e estático. Captura: [lp-375-reduced.png](qa/lp-375-reduced.png)

## 8. Lighthouse: precisa de atenção

| Preset | Desempenho | Acessibilidade | Boas práticas | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Mobile | **83** | 100 | 100 | 100 | 3,0 s | 3,8 s (H1) | 10 ms | 0,042 |
| Desktop | **94** | 100 | 100 | 100 | 0,6 s | 0,7 s (`hero-1`) | 0 ms | 0,137 |

Relatórios: [lighthouse-mobile.report.html](qa/lighthouse-mobile.report.html), [lighthouse-desktop.report.html](qa/lighthouse-desktop.report.html). Resumo em `qa/lighthouse-resumo.json`.

O mínimo de 80 foi atingido, mas o mobile está perto do limite, e:
- **Há recurso bloqueando a renderização:** `assets/index-*.css` (cerca de 600 ms estimados no mobile). O CSS único do Vite é esperado. Para reduzir, dá para extrair o CSS crítico do hero e do header e carregar o resto depois, ou ao menos ativar a compressão.
- **Sem compressão de texto** (cerca de 234 KiB de economia): `server/index.js` não usa `compression`. Correção: `app.use(compression())` antes do `express.static`, ou gzip/brotli pré-gerado. Se houver CDN ou proxy com compressão na publicação, confirmar lá.
- **JavaScript não usado:** cerca de 139 KiB (bundle de 322 KB, 104 KB gzip; a maior parte é React DOM e o anime.js fica dentro da meta).
- **Imagens:** cerca de 67 KiB poderiam ser poupados com tamanhos mais justos no mobile (`sizes`/`srcset`, ver `src/content/images.json`).

## 9. Imagens e botões: passou

As 10 imagens têm `alt` descritivo, `width` e `height`. O `hero-1` usa `fetchpriority="high"` e `eager`; as demais usam `lazy`. Os 18 botões e links-botão têm nome acessível. O botão flutuante tem `aria-label`. Todos os SVGs decorativos estão com `aria-hidden`.

## 10. SEO: passou

- `title` com 44 caracteres ("Café especial em Campinas | Reserve sua mesa")
- `description` com 135 caracteres
- `lang="pt-BR"`
- `og:title` e `og:description` presentes
- 1 único H1; H2 por seção e H3 nos cards, sem pular níveis

**Pendências (dependem do domínio ou do cliente, já marcadas como TODO no `index.html`):** `link rel=canonical`, `og:url`, `og:image` (só é injetado com `SITE_URL=https://...` no build) e JSON-LD `CafeOrCoffeeShop`. Os H3 do cardápio são `[CONFIRMAR: item N]`.

## Árvore de acessibilidade e axe: precisa de atenção

- **Snapshot:** [aria-snapshot.yaml](qa/aria-snapshot.yaml). Landmarks `header`, `main`, `footer` e `nav` ("Seções", "Reserva rápida"). O formulário fica legível por máquina: 5 textbox, 3 combobox e 1 checkbox, todos com nome; obrigatórios marcados como `[required]`; dicas como parágrafos; botão "Solicitar reserva".
- **axe a 1440:** 48 regras passam. Há **1 violação moderada, `region`**: o botão flutuante do WhatsApp (`src/sections/Fixos.tsx`, `._float`) fica fora de qualquer landmark. Correção: envolvê-lo num `<aside aria-label="Reserva rápida">` ou num `<nav>`, como a barra mobile. Relatório completo: [axe-1440.json](qa/axe-1440.json)
- **axe a 375:** 0 violações.
- **`color-contrast` incompleto em 9 nós** (texto sobre fotos, rótulos e sombras): o axe não conclui sozinho. Conferir à mão, principalmente a etiqueta "Reserve em menos de 1 minuto" e o texto do `cta-final`.
- **Ponto menor:** o nome acessível do checkbox de LGPD inclui "(abre em nova aba)", porque o link fica dentro do `<label>`. Não é erro, mas fica verboso.

## Pendências de conteúdo (não são defeitos de código)

A página mostra 46 marcações `[CONFIRMAR: ...]` em texto visível: nome da cafeteria, bairro, endereço, horários, número do WhatsApp, itens e preços do cardápio, política de reservas, prazos, links do Maps, Instagram e cardápio, e-mail e CNPJ. Os horários e o máximo de pessoas do formulário são valores de exemplo (60 dias, 8 pessoas, das 08:00 às 18:00) e precisam bater com `regrasReserva` em `copy.ts` e com as constantes em `server/index.js`.

## Correções pedidas (resumo)

1. **Criar `/privacidade`** (ou corrigir o href em `rodape.politica`). Hoje dá 404 e é exigida pelo checkbox de LGPD.
2. **Ícone do WhatsApp invisível nos botões:** em `src/index.css`, `.btn .ico { color: inherit; }`.
3. **CLS da troca de fontes:** preload das woff2 latin e/ou fallback com `size-adjust` (`index.html`/`vite.config.ts` e o import das fontes).
4. **Compressão no servidor:** `compression` em `server/index.js`.
5. **Botão flutuante fora de landmark:** em `src/sections/Fixos.tsx`, envolver em `<aside>` ou `<nav>` com `aria-label`.
6. **Links `[CONFIRMAR]`:** preencher com os dados do cliente, ou esconder os botões sem destino até lá (`src/content/copy.ts`).
