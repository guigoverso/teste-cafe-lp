# Opção 1: Caderno de Torra (editorial): spec

Mockup: `design/opcao-1/index.html` (abrir por um servidor local, ex.: `python -m http.server` na pasta `design/`, para os módulos ESM e as imagens carregarem).
Direção completa em `design/direcoes.md`. Copy: `docs/briefing.md`. Tudo que depende do cliente aparece como `[CONFIRMAR: ...]`, com fundo `#EFE3CF` e sublinhado tracejado no mockup.

Para ver o estado de erro de envio do formulário, abra `index.html?erro`.

---

## 1. Tokens

### Cores

| Token | Hex | Uso | Contraste (WCAG 2.x) |
|---|---|---|---|
| `--color-paper` | `#F6F0E6` | fundo da página | (base) |
| `--color-paper-raised` | `#FBF7F0` | cartão do formulário, placeholder do mapa | (base) |
| `--color-ink` | `#2B211C` | texto principal, fios fortes, botão fantasma, WhatsApp flutuante, fundo do CTA final | 13.86:1 sobre o papel |
| `--color-ink-soft` | `#6B5D52` | texto secundário, lead, legendas, hints | 5.59:1 sobre o papel |
| `--color-accent` | `#9A3B1E` | CTA principal, números de seção, links com seta, itálicos dos títulos | branco sobre ele 6.96:1; como texto sobre o papel 6.14:1 |
| `--color-accent-hover` | `#7E2F17` | hover do CTA | branco sobre ele > 8:1 |
| `#6A2713` | (active) | pressionado do CTA | branco > 10:1 |
| `#B98F80` | (disabled/loading) | botão em "Enviando..." (também com `cursor: progress`) | estado temporário, o texto muda |
| `--color-rule` | `#D9CBB8` | fios finos e divisórias | decorativo, nunca em texto |
| `--color-field-border` | `#8C7B6D` | borda de inputs | 4.07:1 sobre branco, 3.59:1 sobre o papel (≥ 3:1 para componentes) |
| `--color-tbc-bg` | `#EFE3CF` | marcação `[CONFIRMAR]` (só mockup) | tinta sobre ele > 12:1 |
| `--color-error` | `#8A1C1C` | borda e mensagem de erro | 8.19:1 sobre o papel |
| `--color-success` | `#2F5D3A` | mensagem de sucesso | 6.76:1 sobre o papel |
| `--color-on-dark` | `#F6F0E6` | texto sobre `#2B211C` | 13.86:1 |
| `--color-on-dark-soft` | `#D9CBB8` | lead/legendas/itálico sobre `#2B211C` | ~9.7:1 |

Regra: terracota nunca como texto sobre o fundo escuro do CTA final (lá o link secundário usa creme).

### Tipografia

| Papel | Família | Peso / estilo | Tamanho (mobile → desktop) | Altura de linha |
|---|---|---|---|---|
| H1 | Fraunces (opsz auto) | 400, segunda frase em itálico terracota | `clamp(2.5rem, 1.6rem + 3.8vw, 4.5rem)` = 40 → 72px | 1.02, tracking −2% |
| H2 | Fraunces | 400, trecho final em itálico terracota | `clamp(2rem, 1.5rem + 2.2vw, 3.25rem)` = 32 → 52px | 1.08 |
| H3 | Fraunces | 600 | `clamp(1.25rem, …, 1.5rem)` = 20 → 24px (listas: 20px) | 1.25 |
| Número de seção ("01") | Fraunces opsz 144 | 400, terracota | `clamp(3.5rem, …, 6rem)` = 56 → 96px | 0.9 |
| Rótulo de seção / kicker | Inter | 500, caixa alta, tracking +12% | 14px | — |
| Lead | Inter | 400, `#6B5D52` | `clamp(1.125rem, …, 1.3125rem)` = 18 → 21px | 1.55 |
| Corpo | Inter | 400 | 17px | 1.6 |
| Legenda | Fraunces | 400 itálico; prefixo "Fig. N" em Inter 500 caixa alta 11px | 13px | 1.45 |
| Pull quote | Fraunces | 400 itálico, fio terracota de 2px à esquerda | 24 → 36px | 1.3 |
| Botão | Inter | 500 | 16px (pequeno: 15px) | 1.2 |

Produção: `@fontsource-variable/fraunces` (com eixos opsz e itálico) e `@fontsource/inter` 400/500. Nada de Google Fonts.

### Espaçamento, grid e forma

- Escala (base 4/8): `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (`--space-1` … `--space-10`).
- Seção: `padding-block: clamp(72px, 9vw, 160px)`, separadas por fio `1px #D9CBB8` (fio forte `#2B211C` no topo de listas e no masthead).
- Container: `max 1320px`, gutter `clamp(20px, 4vw, 56px)`, 12 colunas, gap `clamp(16px, 2vw, 32px)`.
- Assimetria: texto em 5 colunas + imagem em 7, lado alternando por seção. Uma imagem por seção "sangra" até a borda da viewport (`margin-inline: calc(-1 * max(gutter, (100vw - 1320px)/2))`); no mobile as imagens sangram até as bordas e a legenda volta ao gutter.
- Breakpoints: < 768 (uma coluna), 768–1023 (uma coluna larga; pares de imagens lado a lado), ≥ 1024 (grid assimétrico), ≥ 1200 (navegação do masthead visível).
- Raios: botões e inputs `2px`; imagens e cards `0` (cantos retos).
- Sombras: só o WhatsApp flutuante (`0 6px 20px rgba(43,33,28,.18)`). O resto é plano, separado por fios.
- Foco: `outline 2px solid #2B211C`, offset 3px (sobre o escuro: creme). Inputs: borda tinta + anel `0 0 0 3px rgba(154,59,30,.28)`.

---

## 2. Componentes

### Botões
| Variante | Normal | Hover | Active | Focus | Disabled / loading |
|---|---|---|---|---|---|
| Primário | fundo `#9A3B1E`, texto branco, raio 2px, altura mín. 48px, padding 12×24 | fundo `#7E2F17` (150ms) | `#6A2713` | outline 2px tinta, offset 3px | `#B98F80`, texto "Enviando...", `cursor: progress` |
| Pequeno (masthead) | idem, altura 40px, padding 8×16 | idem | idem | idem | — |
| Fantasma escuro (barra mobile, mensagens do form) | transparente, borda 1px tinta, texto tinta | fundo tinta, texto creme | — | idem | — |
| Link com seta (secundário/WhatsApp) | "→ Reservar pelo WhatsApp", terracota 500, sublinhado de 1px em 35% da largura, área de toque 44px | sublinhado cresce a 100% (scaleX da esquerda, 300ms) | — | idem + sublinhado cheio | — |

### Masthead
Logo em Fraunces 600 22px (`[CONFIRMAR: nome da cafeteria]`), navegação Inter 15px com sublinhado terracota animado (≥ 1200px), botão "Reservar". Abaixo, linha de "cabeçalho de revista" em Fraunces itálico 13px ("Cafeteria artesanal · Campinas, SP"), fio de 1px tinta na base. Não é sticky (o mobile tem a barra fixa; o desktop, o WhatsApp flutuante).

### Cabeçalho de seção
Número grande terracota + rótulo em caixa alta (`01 Experiência`, `02 O café`, `03 Cardápio`, `04 Como reservar`, `05 Perguntas`, `06 A próxima página`, `07 Onde estamos`). O número é `aria-hidden`.

### Figuras
`figure > .media (aspect-ratio fixo, object-fit: cover) + figcaption` ("Fig. N" + legenda em itálico). Todas as legendas dizem "Foto ilustrativa" até chegarem as fotos da casa [CONFIRMAR].

### Listas editoriais
- Ocasiões (`experiencia`): H3 + parágrafo, fios finos entre itens.
- Lista numerada (`cafe`): grid `7rem | 1fr`, numeral Fraunces 56px terracota, fio tinta no topo e fios finos entre itens.
- Passos (`como-reservar`): numeral de 56–96px + H3 + texto.

### Cards de cardápio
Sem caixa: fio tinta no topo da fileira, fios finos na base, nome (Fraunces 600) e preço (Fraunces itálico) na mesma linha, descrição em `#6B5D52`, selos em caixa alta com borda 1px `#6B5D52` (texto 12px). 1 / 2 / 4 colunas.

### FAQ
`<details>/<summary>` nativo, Fraunces 600 19px, sinal "+"/"–" terracota à direita. Sem animação de abertura. No desktop, a coluna esquerda (título + foto) é sticky.

### Formulário
- Cartão `#FBF7F0` com borda 1px `#D9CBB8`, padding 20 → 48px; 2 colunas a partir de 768px (Nome, Observações e LGPD ocupam as duas).
- Label sempre visível (Inter 500 15px); "(opcional)" em `#6B5D52`. Nada de placeholder como label (só exemplo de máscara no WhatsApp).
- Input: fundo branco, borda 1px `#8C7B6D`, raio 2px, altura 48px.
  - Hover: borda `#2B211C`.
  - Focus: borda `#2B211C` + anel terracota translúcido de 3px.
  - Erro: borda 2px `#8A1C1C`, `aria-invalid="true"`, mensagem abaixo em `#8A1C1C` 13px 500 com "!" (cor + ícone + texto). Validação no blur e no envio; o foco vai para o primeiro campo inválido.
- Campos e regras exatamente como no briefing (Nome, WhatsApp com máscara `(XX) XXXXX-XXXX`, E-mail opcional, Data min. hoje / máx. +60 dias [CONFIRMAR], Horário em intervalos de 30 min [CONFIRMAR], Pessoas 1–8 + "Mais de 8" que mostra o link de WhatsApp para grupos, Ocasião, Observações com contador 0/500, checkbox LGPD obrigatório, honeypot oculto).
- Botão "Solicitar reserva" → "Enviando..." (desabilitado). Sucesso: bloco com fio verde à esquerda, `role="status"`, recebe foco, com botão para o WhatsApp. Erro: fio vermelho, `role="alert"`, mesmo padrão.
- O texto deixa claro que é um **pedido** de reserva.

### Localização
Lista de definição (Endereço, Horários, Estacionamento, Acessibilidade) com rótulos em caixa alta e fios. Mapa: placeholder 21:9; em produção, o iframe do Google Maps entra só ao clicar ou ao ficar visível (lazy) e precisa ser liberado na CSP (`frame-src`).

### CTA final
Faixa escura `#2B211C`: foto em 7 colunas sangrando à esquerda, texto em creme nas outras 5, botão terracota + link com seta em creme.

### Elementos fixos
- Desktop (≥ 768px): pílula escura de 56px no canto inferior direito, ícone + "WhatsApp", `aria-label="Reservar pelo WhatsApp"`.
- Mobile (< 768px): barra inferior creme com fio tinta no topo, dois botões de 48px: "Reservar" (primário) e "WhatsApp" (fantasma). `padding-bottom: 72px` no body e `env(safe-area-inset-bottom)`.

### Depoimentos
Seção **omitida** no mockup: só entra com depoimentos reais autorizados [CONFIRMAR]. Se vierem, usar o mesmo padrão editorial (citação em Fraunces itálico como o pull quote, nome + fonte em Inter caixa alta), sem estrelas inventadas. Até lá, `depoimentos-1` está ao lado do FAQ.

---

## 3. Movimento (Motion)

Mockup: `import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion/+esm"`. Produção: `motion/react` com `LazyMotion` + `m` e `<MotionConfig reducedMotion="user">`.

| # | Elemento | Item / técnica | Gatilho | Duração / easing | Reduced motion |
|---|---|---|---|---|---|
| 1 | H1 do hero | affectUI `text-reveal` (imitado no mockup): palavra a palavra, `opacity 0→1`, `blur 8px→0`, `translateY .25em→0` | load | 0.7s por palavra, stagger 60ms, `cubic-bezier(.22,1,.36,1)` | texto estático |
| 2 | Imagens editoriais (12, exceto o hero) | máscara: `clip-path inset(100% 0 0 0) → inset(0)` no wrapper + imagem `scale 1.12 → 1` | in-view do `figure` pai (20%) | 0.6s (máscara) / 0.9s (escala), mesmo easing | imagem já visível |
| 3 | Números de seção + rótulo | fade + translateY 12px | in-view da coluna pai | 0.5s easeOut | estático |
| 4 | Listas de `experiencia`, `cafe` e `como-reservar` | stagger 80ms, fade + translateY 12px | in-view da lista (10%) | 0.5s easeOut | estático |
| 5 | Links com seta e navegação | sublinhado `scaleX` da esquerda (CSS) | hover / focus | 300ms | sublinhado cheio, sem transição |

Não anima: imagem do hero (é o LCP), formulário, FAQ (só abre/fecha), localização, rodapé, WhatsApp flutuante e barra mobile.

Notas para o handoff:
- **Observe o pai, não o elemento recortado.** O IntersectionObserver considera o `clip-path` do alvo; um wrapper em `inset(100%)` nunca "entra" na tela. No mockup isso foi corrigido observando o `figure`. Em React: `whileInView` no `figure` e variants propagando para `.media`.
- `animate()` do Motion não aceita `HTMLCollection`: converta para array.
- Text-reveal no H1 usa `filter: blur` (não é transform/opacity, mas não causa layout). Se o Lighthouse apontar o H1 como LCP, trocar para `initial={false}` no SSR ou limitar ao fade sem blur. O LCP esperado é a imagem `hero-1`, que não anima.
- Os estados iniciais escondidos só existem com `html.motion-ok` (classe posta antes da pintura, só sem `prefers-reduced-motion`). Se a biblioteca falhar em 4s, a classe sai e tudo aparece.
- affectUI: só `text-reveal`. `button-clean` e `form-field-clean` não foram usados porque os tokens pedem raio 2px, labels em Inter 500 e erro com borda 2px; componentes próprios são mais simples.
- Vídeo: nenhum.

---

## 4. Imagens por slot

Todas em `design/assets/candidatas/`, Pixabay Content License (créditos em `credits.json`).

| Slot | Arquivo | Onde / recorte | Carregamento |
|---|---|---|---|
| hero-1 | `hero-1-pixabay-2608864.jpg` (Engin_Akyurt) | hero, 7 colunas sangrando à direita; 5:6 no desktop, 4:3 no mobile; foco na xícara (canto inferior esquerdo) | **LCP**, `fetchpriority="high"`, sem animação |
| experiencia-1 | `experiencia-1-pixabay-2940553.jpg` (freestocks-photos) | Fig. 1, 3:2, 7 colunas sangrando à esquerda | lazy. Fraca para "amigos à mesa" (uma pessoa só): trocar por foto real da casa [CONFIRMAR] |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` (StockSnap) | Fig. 2, retrato 2:3, colunas 2–5 | lazy |
| experiencia-3 | `experiencia-3-pixabay-2583442.jpg` (StockSnap) | Fig. 3, retrato 2:3, colunas 7–10, deslocada 128px para baixo | lazy |
| cafe-1 | `cafe-1-pixabay-3767936.jpg` (Kaffeetastisch) | Fig. 4, 3:2, sangrando à direita | lazy. Não é V60: foto real do método [CONFIRMAR] |
| cafe-2 | `cafe-2-pixabay-1341259.jpg` | Fig. 5, 1:1, coluna lateral da lista | lazy |
| cafe-3 | `cafe-3-pixabay-2929825.jpg` (hoho86) | Fig. 6, 1:1, coluna lateral da lista | lazy |
| cardapio-1 | `cardapio-1-pixabay-6562091.jpg` (9nails) | Fig. 7, 3:2, sangrando à esquerda | lazy |
| cardapio-2 | `cardapio-2-pixabay-2760064.jpg` | Fig. 8, faixa panorâmica 21:9 em largura total (o original já é 6000×2321) | lazy |
| depoimentos-1 | `depoimentos-1-pixabay-5635015.jpg` (tianya1223) | Fig. 9, 4:3, ao lado do FAQ (sticky) enquanto não houver depoimentos | lazy |
| formulario-1 | `formulario-1-pixabay-598316.jpg` (SnapwireSnaps) | Fig. 10, retrato 4:5, coluna esquerda do formulário | lazy |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` (Bernhard_Schuermann) | Fig. 11, 3:2, sangrando à direita | lazy. Provisória: fachada real [CONFIRMAR] |
| cta-final-1 | `cta-final-1-pixabay-2235370.jpg` | CTA final escuro, 3:2, sangrando à esquerda | lazy |

Não usar: `formulario-1-pixabay-7673539.jpg` (marcada como gerada por IA).
