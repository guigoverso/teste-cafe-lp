# Opção 5: Mesa de Domingo (orgânico / acolhedor): spec

Mockup: `sites/teste-cafe/design/opcao-5/index.html` (autossuficiente, Google Fonts + anime.js v5 via CDN ESM só no mockup).
Conceito: um caderno de receitas sobre a mesa do brunch. Linho, café e oliva, imagens em arco, cards arredondados, ícones de traço que se desenham. A direção mais calorosa, pensada para grupos, casais e famílias que querem "um lugar para ficar".

Nenhum dado do cliente foi inventado: tudo o que depende dele aparece como `[CONFIRMAR: ...]` (destacado no mockup com fundo oliva claro, classe `.confirm`, que **sai em produção**).

---

## 1. Tokens

### Cores

| Token | Hex | Uso | Contraste (WCAG 2.x) |
|---|---|---|---|
| `--linen` | `#EFE6DA` | Fundo base | — |
| `--paper` | `#F8F3EC` | Seções alternadas, cards sobre linho | — |
| `--sage` | `#DCE3D1` | Faixa de `como-reservar`, selos de dieta | `--coffee` sobre ele 10.18:1 |
| `--coffee` | `#3D2B22` | Texto principal, CTA principal | 10.85:1 sobre linho · 12.14:1 sobre paper · branco sobre ele 13.40:1 |
| `--coffee-700` | `#2E2019` | Hover do CTA principal, rodapé | branco 15.71:1 · linho 12.72:1 · sand 9.54:1 |
| `--brown` | `#7A5A44` | Texto secundário, hints | 5.04:1 sobre linho · 5.64:1 sobre paper (**não usar sobre `#E6D9C7` ou mais escuro: 4.48:1**) |
| `--olive` | `#4A5A3C` | CTA secundário, eyebrows, destaques, anel de foco | branco sobre ele 7.45:1 · como texto sobre linho 6.03:1, paper 6.75:1, sage 5.66:1 |
| `--olive-700` | `#3B4830` | Hover do secundário | branco 9.74:1 |
| `--olive-deco` | `#5E6B4E` | Só traços decorativos (vapor, folhas, bordas tracejadas) | 4.61:1: **nunca texto pequeno** |
| `--sand` | `#D9C7B0` | Texto secundário sobre fundo café (CTA final, rodapé) | 8.13:1 sobre `#3D2B22` |
| `--line` | `#D8CAB6` | Bordas de cards e divisórias (decorativo) | — |
| `--input-border` | `#8E7660` | Borda de campo de formulário | 4.28:1 sobre branco (≥ 3:1 de componente) |
| `--error` | `#9B2C1F` | Mensagem e borda de erro | 6.86:1 sobre paper · 7.21:1 sobre `#FFF8F6` (fundo do campo inválido) |
| `--white` | `#FFFFFF` | Fundo de campo, texto dos botões | — |

### Tipografia

| Papel | Família | Peso | Tamanho (mobile → desktop) | Entrelinha |
|---|---|---|---|---|
| H1 | Young Serif | 400 | `clamp(2.25rem, 1.6rem + 3.2vw, 4rem)` (36 → 64px) | 1.12, tracking −1% |
| H2 | Young Serif | 400 | `clamp(1.75rem, 1.35rem + 1.9vw, 2.75rem)` (28 → 44px) | 1.12 |
| H3 | Young Serif | 400 | `clamp(1.25rem, 1.15rem + .5vw, 1.5rem)` (20 → 24px) | 1.2 |
| Citação (depoimento) | Young Serif | 400 | 18px | 1.45 |
| Lead / subheadline | Nunito Sans | 400 | `clamp(1.0625rem, 1rem + .3vw, 1.25rem)` (17 → 20px) | 1.6 |
| Corpo | Nunito Sans | 400 | 16px | 1.6 |
| Label, botão, summary do FAQ | Nunito Sans | 700 | 15–16px | 1.2–1.4 |
| Eyebrow | Nunito Sans | 700, caixa alta, tracking +8% | 14px | — |
| Pequeno / hint / selo | Nunito Sans | 600–700 | 12–14px | — |

Produção: `@fontsource/young-serif` (400) e `@fontsource-variable/nunito-sans` (ou `@fontsource/nunito-sans` 400/600/700). Sem Google Fonts.

### Espaçamento (base 4/8)
`--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 96 · `--space-10` 128 px.
Seções: padding vertical 96px (desktop) / 64px (< 768px). Container: `min(100% - 40px, 1200px)`.

### Raios
`--radius-sm` 10px (campos) · `--radius-md` 16px (botões, FAQ, avisos) · `--radius-lg` 24px (cards) · `--radius-pill` 999px (selos, tags) · `--radius-arch` `200px 200px 16px 16px` (fotos em arco) · círculo 50% (fotos redondas, badges de ícone).

### Sombras
- `--shadow-sm`: `0 1px 2px rgba(61,43,34,.06), 0 2px 8px rgba(61,43,34,.06)` (hover de cards, card do formulário)
- `--shadow-md`: `0 4px 12px rgba(61,43,34,.08), 0 12px 32px rgba(61,43,34,.10)` (fotos em arco, hover de botões, WhatsApp flutuante)
- `--focus`: `0 0 0 3px var(--linen), 0 0 0 6px var(--olive)` (anel duplo, visível sobre qualquer fundo claro). No CTA final (fundo café): `0 0 0 3px #3D2B22, 0 0 0 6px #EFE6DA`.

### Elementos de forma
- **Ondas SVG** entre seções: `viewBox 0 0 1440 56`, `preserveAspectRatio="none"`, altura 56px, `fill` = cor da próxima seção e `background` = cor da anterior. Dois desenhos alternados (crista/vale).
- **Ícones de traço**: SVG 48×48, só `<path>`, `stroke-width 1.75`, `round` caps/joins, `fill none`, cor `--olive`. Badge: círculo 72px (96px nos passos), fundo linho/paper, borda 1.5px tracejada `--olive-deco` (sólida 2px `--olive` nos passos).
- **Folha decorativa** sobreposta a um canto da foto do hero (`aria-hidden`).

---

## 2. Componentes

### Botões (altura mínima 48px, raio 16px, padding 12×24, Nunito Sans 700 16px)
| Variante | Normal | Hover | Focus | Active / disabled |
|---|---|---|---|---|
| Primário | fundo `--coffee`, texto branco | fundo `--coffee-700`, `translateY(-1px)`, `--shadow-md` | anel `--focus` | `translateY(1px)` · disabled opacity .6 + `cursor: progress` |
| Secundário (WhatsApp) | fundo `--olive`, texto branco, ícone de traço 22px à esquerda | fundo `--olive-700`, sobe 1px, sombra | anel `--focus` | idem |
| Ghost (links externos: cardápio, Google, Maps) | transparente, borda 2px `--coffee` | fundo `--coffee`, texto branco | anel `--focus` | — |
| Claro (CTA final, sobre café) | fundo `--linen`, texto `--coffee` | fundo branco | anel invertido | — |

Em `prefers-reduced-motion`, o hover não desloca (só muda a cor). Mobile: botões do hero, do formulário e do CTA final ocupam 100% da largura.

### Cards
- **Experiência** (4): fundo linho sobre seção paper, raio 24, padding 32, badge de ícone + H3 + texto `--brown`. Hover: borda `--line` + `--shadow-sm`.
- **O café** (4, lista numerada `<ol>`): fundo paper sobre linho, número "01–04" em Young Serif 32px cor `--line` no canto (decorativo).
- **Cardápio**: fundo linho, raio 24, padding 24. Cabeçalho com nome (H3) e preço (`--olive` 700). Tags de dieta em pill `--sage`. Um card de destaque ocupa as 2 colunas com foto redonda 120px (88px no mobile). Hover: `rotate(1deg)` (pares `-1deg`) + `--shadow-md`, 200ms ease.
- **Depoimento**: fundo paper, citação em Young Serif, rodapé com nome/fonte `--brown`.
- **Info-box** (formulário): paper, ícone de relógio + texto.

### Formulário (`#formulario`)
- Card paper, raio 24, padding 48 (24 no mobile). Grid de 2 colunas (1 no mobile).
- Label sempre visível acima (700, 15px), "(opcional)" em `--brown` 400. Hints em `--brown` 14px ligadas por `aria-describedby`.
- **Campo**: altura 48, raio 10, borda 1.5px `--input-border`, fundo branco, texto `--coffee`.
  - Hover: borda `--brown`.
  - Focus: borda `--olive` + anel `--focus`.
  - **Erro**: borda `--error`, fundo `#FFF8F6`, mensagem 14px 700 `--error` abaixo, `aria-invalid="true"`, foco vai para o primeiro campo inválido.
  - Disabled (enviando): botão com "Enviando..." e opacity .6.
- Checkbox LGPD 22px com `accent-color: --olive`; texto com link para a Política de privacidade.
- Honeypot `site` fora da tela (`.hp`, `aria-hidden`, `tabindex=-1`).
- Máscara do WhatsApp `(XX) XXXXX-XXXX`; data com `min` = hoje; "Mais de 8" em pessoas dispara a mensagem "Para grupos maiores, fale pelo WhatsApp".
- Sucesso: caixa `--sage` com `role="status"`, texto do briefing. Erro de envio (não demonstrado no mockup): mesma caixa com borda `--error` e botão de WhatsApp.
- Texto abaixo do botão reforça que é **solicitação** de reserva.

### FAQ
`<details>/<summary>` nativo. Item fechado: fundo linho, raio 16. Aberto: fundo branco + borda `--line`. Indicador circular 28px com borda oliva ("+" / "−", preenchido oliva quando aberto). Sem animação de altura.

### Navegação e fixos
- Header sticky 72px, fundo linho 92% + blur 8px, borda inferior `--line`. Links com sublinhado oliva que cresce da esquerda (scaleX, 250ms). Links ocultos < 1024px; botão do header oculto < 768px (a barra inferior assume).
- WhatsApp flutuante (≥ 768px): círculo 64px oliva, `aria-label="Reservar pelo WhatsApp"`, canto inferior direito 24px.
- Barra fixa mobile (< 768px): 2 botões lado a lado, "Reservar" (primário → #formulario) e "WhatsApp" (secundário), fundo linho 96%, respeita `safe-area-inset-bottom`. O rodapé tem padding extra para não ficar coberto.

---

## 3. Layout por seção (1440 / 768 / 375)

| Seção | Desktop (≥ 1024) | Tablet (768) | Mobile (375) |
|---|---|---|---|
| hero | 2 colunas (1.05fr / .95fr): texto + selos + 2 CTAs; foto em arco 4:5 (500px), badge redondo com xícara de traço e vapor sobreposto ao canto inferior esquerdo, etiqueta oliva "Reserve em menos de 1 minuto" girada 3° | 1 coluna, foto centralizada 440px abaixo do texto | 1 coluna, foto 4:4.4, badge 118px, CTAs 100% |
| experiencia | foto em arco 3:4 + foto redonda sobreposta (5fr) / título + grade 2×2 de cards (7fr) | fotos centralizadas em cima, cards 2×2 | cards em 1 coluna |
| cafe | 4 cards 2×2 (7fr) + foto em arco e foto redonda de grãos (5fr); nota "Não toma café?" em caixa tracejada | fotos em cima, cards 2×2 | 1 coluna |
| cardapio | foto em arco (5fr) / título + cards 2 col com destaque full-width (7fr) | foto em cima | 1 coluna |
| como-reservar | fundo sálvia, 3 passos em colunas com badges 96px ligados por linha pontilhada curva | igual ao desktop | passos empilhados (badge à esquerda, texto à direita) e linha pontilhada vertical |
| depoimentos | 3 cards em linha + aviso "seção condicional" | 1 coluna | 1 coluna |
| faq | coluna central 820px | igual | igual |
| formulario | card do formulário (7fr) + foto em arco e info-box (5fr) | aside em 2 colunas abaixo do card | foto oculta; info-box abaixo |
| localizacao | lista com ícones + CTAs / foto em arco + placeholder do mapa | 1 coluna | 1 coluna (foto e mapa lado a lado) |
| cta-final | fundo café, foto redonda 300px com borda oliva + título linho + 2 CTAs | igual | centralizado, foto 200px, CTAs 100% |
| rodape | fundo `--coffee-700`, 3 colunas | 3 colunas | 1 coluna |

---

## 4. Movimento (anime.js v5)

Biblioteca única: **anime.js v5** (`animejs`), imports `animate`, `createDrawable`, `onScroll`, `stagger`. Tudo verifica `matchMedia('(prefers-reduced-motion: reduce)')`: com redução, nada roda e os ícones ficam completos (estado final estático). Só `transform`, `opacity` e o traço do SVG (`stroke-dashoffset` via `draw`) são animados: sem CLS.

| # | Elemento | Gatilho | Parâmetros | Reduced motion |
|---|---|---|---|---|
| 1 | Ícones de traço (`svg.draw`: selos, cards, passos, localização, logo) | in-view (IntersectionObserver 40%; em React, `onScroll` ou `IntersectionObserver` + `createScope`) | `draw: ['0 0','0 1']`, 900ms, `inOutQuad`, `stagger(120)` entre paths | ícone completo |
| 1b | Xícara de traço do badge do hero | load | 1100ms, `stagger(150, {start:200})` | completa |
| 2 | Linha pontilhada de `como-reservar` (horizontal no desktop, vertical no mobile) | scroll sincronizado: `onScroll({ target: '.steps-3', enter: 'bottom top', leave: 'center bottom', sync: true })` | `draw` em um path branco usado como `<mask>` sobre o path pontilhado (`stroke-dasharray: 0 12`, ponta redonda), ease linear | linha inteira visível |
| 3 | Vapor do hero (3 paths) | load, loop infinito | `y` 0→−6→0, `x` 0→2→−1, `opacity` 1→.35→1, 2.8s por ciclo, `inOutSine`, `stagger(450)` | vapor parado |
| 4 | Cards do cardápio | hover | CSS: `rotate(±1deg)` + sombra, 200ms ease (não precisa de lib) | só a sombra |

- **affectUI:** nenhum item animado (os ícones desenhados já ocupam as áreas). Opcional: `checkbox` e `form-field` estilo classic, tematizados com os tokens acima.
- **Vídeo / Lottie:** não.
- **Não anima:** fotos, formulário, FAQ (abre/fecha nativo), localização, rodapé, barra fixa.

---

## 5. Imagens por slot

Todas de `../assets/candidatas/` (Pixabay Content License, autores em `credits.json`).

| Slot | Arquivo | Recorte no mockup | Observação |
|---|---|---|---|
| hero-1 | `hero-1-pixabay-2608864.jpg` | arco 4:5 (mobile 4:4.4) | LCP, `fetchpriority="high"`; cappuccino com latte art. A foto tem um caderno ao fundo, coerente com o conceito "caderno de receitas" |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` | arco 3:4 | casal à janela |
| experiencia-1 | `experiencia-1-pixabay-2940553.jpg` | círculo sobreposto | amigos à mesa (alternativa: 5972490) |
| experiencia-3 | — | não usado | o card "Trabalho e reuniões" usa ícone; se quiser foto: `experiencia-3-pixabay-4222025.jpg` |
| cafe-1 | `cafe-1-pixabay-3767936.jpg` | arco 4:5 | filtro de mão (não é V60 claro; trocar por foto real [CONFIRMAR]) |
| cafe-2 | `cafe-2-pixabay-1341259.jpg` | círculo | grãos torrados |
| cafe-3 | — | não usado | opcional: `cafe-3-pixabay-2929825.jpg` |
| cardapio-1 | `cardapio-1-pixabay-6562091.jpg` | arco 4:5 | brunch com croissant |
| cardapio-2 | `cardapio-2-pixabay-1587090.jpg` | círculo 120px no card de destaque | bolo + café |
| depoimentos-1 | — | não usado | seção condicional; se os depoimentos não vierem, pode virar fundo do FAQ (`depoimentos-1-pixabay-5635015.jpg`) |
| formulario-1 | `formulario-1-pixabay-598316.jpg` | arco 4:5, oculta < 768px | **não usar 7673539 (gerada por IA)** |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` | arco 3:4 | provisória; conferir letreiros e trocar pela fachada real [CONFIRMAR] |
| cta-final-1 | `cta-final-1-pixabay-2235370.jpg` | círculo 300px (200 no mobile) com borda oliva | café sendo servido, fundo escuro |

---

## 6. Pendências e notas para o handoff
- Remover a classe `.confirm` e o selo "Mockup · Opção 5" em produção.
- Mapa: placeholder no mockup. Em produção, carregar o iframe do Google Maps só no clique ("Ver mapa"), por CSP e desempenho; o link "Como chegar" funciona sem iframe.
- Depoimentos: a seção só vai ao ar com 3 depoimentos reais autorizados.
- Horários do select são exemplos; gerar a partir do horário de funcionamento [CONFIRMAR].
