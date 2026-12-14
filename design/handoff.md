# Handoff de design: Opção 5, "Mesa de Domingo"

- **Projeto:** `sites/teste-cafe`
- **Opção escolhida:** `design/opcao-5/` (orgânico / acolhedor: linho, café e oliva, fotos em arco, ícones de traço que se desenham)
- **Referência visual para o QA:** `design/opcao-5/index.html` (abrir em 375 / 768 / 1440 px). Detalhes de tokens e estados: `design/opcao-5/spec.md`.
- **Ajustes pedidos na escolha:** nenhum. O visual é o do mockup. A única correção no mockup foi o `alt` de `experiencia-1` (a foto não mostra amigos; ver Mapa de imagens).
- **Copy:** já está em `src/content/copy.ts` (do briefing). Tudo o que depende do cliente continua `[CONFIRMAR: ...]`. Em produção **não** existe a classe `.confirm` nem o selo "Mockup · Opção 5": os `[CONFIRMAR]` ficam como texto normal até o cliente responder, e o QA os lista como pendência.

---

## 1. Tokens

Cole no topo de `src/index.css` (substitui o reset "modo base", mantendo `.visually-hidden`).

```css
:root {
  /* Cores */
  --color-linen: #EFE6DA;        /* fundo base */
  --color-paper: #F8F3EC;        /* seções alternadas, cards sobre linho */
  --color-sage: #DCE3D1;         /* faixa de como-reservar, selos de dieta, sucesso */
  --color-coffee: #3D2B22;       /* texto principal, CTA principal (10.85:1 sobre linho; branco sobre ele 13.40:1) */
  --color-coffee-700: #2E2019;   /* hover do CTA principal, rodapé */
  --color-brown: #7A5A44;        /* texto secundário: SÓ sobre linen/paper (5.04:1 / 5.64:1) */
  --color-olive: #4A5A3C;        /* CTA secundário, eyebrows, preço, anel de foco (branco sobre ele 7.45:1) */
  --color-olive-700: #3B4830;    /* hover do secundário */
  --color-olive-deco: #5E6B4E;   /* SÓ traços decorativos; nunca texto pequeno (4.61:1) */
  --color-sand: #D9C7B0;         /* texto secundário sobre café (8.13:1) */
  --color-line: #D8CAB6;         /* bordas e divisórias (decorativo) */
  --color-input-border: #8E7660; /* borda de campo (4.28:1 sobre branco) */
  --color-error: #9B2C1F;        /* 6.86:1 sobre paper */
  --color-error-bg: #FFF8F6;     /* fundo de campo inválido */
  --color-white: #FFFFFF;

  /* Fontes */
  --font-display: "Young Serif", Georgia, serif;
  --font-body: "Nunito Sans Variable", "Nunito Sans", system-ui, -apple-system, "Segoe UI", sans-serif;

  /* Escala tipográfica */
  --fs-h1: clamp(2.25rem, 1.6rem + 3.2vw, 4rem);       /* 36 → 64px */
  --fs-h2: clamp(1.75rem, 1.35rem + 1.9vw, 2.75rem);   /* 28 → 44px */
  --fs-h3: clamp(1.25rem, 1.15rem + .5vw, 1.5rem);     /* 20 → 24px */
  --fs-lead: clamp(1.0625rem, 1rem + .3vw, 1.25rem);   /* 17 → 20px */
  --fs-body: 1rem;
  --fs-label: .9375rem;
  --fs-small: .875rem;
  --fs-tag: .75rem;
  --lh-tight: 1.12;
  --lh-body: 1.6;

  /* Espaçamento (base 4/8) */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px; --space-10: 128px;
  --container: 1200px;
  --gutter: 20px;                 /* container = min(100% - 40px, 1200px) */
  --header-h: 72px;

  /* Raios */
  --radius-sm: 10px;              /* campos */
  --radius-md: 16px;              /* botões, FAQ, avisos */
  --radius-lg: 24px;              /* cards */
  --radius-pill: 999px;           /* selos, tags */
  --radius-arch: 200px 200px 16px 16px; /* fotos em arco */

  /* Sombras e foco */
  --shadow-sm: 0 1px 2px rgba(61,43,34,.06), 0 2px 8px rgba(61,43,34,.06);
  --shadow-md: 0 4px 12px rgba(61,43,34,.08), 0 12px 32px rgba(61,43,34,.10);
  --focus-ring: 0 0 0 3px var(--color-linen), 0 0 0 6px var(--color-olive);
  --focus-ring-dark: 0 0 0 3px var(--color-coffee), 0 0 0 6px var(--color-linen); /* sobre fundo café */

  /* Movimento */
  --dur-fast: 150ms;
  --dur-base: 200ms;
  --dur-nav: 250ms;
  --ease-base: ease;
}
```

Base global (igual ao mockup): `body { background: var(--color-linen); color: var(--color-coffee); font: 400 var(--fs-body)/var(--lh-body) var(--font-body); -webkit-font-smoothing: antialiased; }`; `h1,h2,h3 { font-family: var(--font-display); font-weight: 400; line-height: var(--lh-tight); letter-spacing: -.01em; margin: 0 }`; `html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-h) + 16px) }` (com `auto` em `prefers-reduced-motion`). `section { padding-block: var(--space-9) }`, `var(--space-8)` abaixo de 768px.

**CSP:** a política é `style-src 'self'` sem `unsafe-inline`. Nada de `style="..."` no JSX para cores ou fundos (no mockup as ondas usam `style="background:..."`; em produção, use classes como `.wave--from-paper`). O anime.js escreve estilos via CSSOM, o que a CSP permite.

---

## 2. Fontes

Sem Google Fonts em produção. Instale:

```bash
npm i @fontsource/young-serif @fontsource-variable/nunito-sans
```

Em `src/main.tsx`:

```ts
import '@fontsource/young-serif/400.css'
import '@fontsource-variable/nunito-sans/wght.css'
```

- Young Serif: só o peso 400 (H1, H2, H3, citações, números decorativos, nome da marca).
- Nunito Sans: variável, pesos usados 400 / 600 / 700. Não use itálico.
- Subset: os pacotes já separam `latin` e `latin-ext` por `unicode-range`; mantenha os dois (acentos do pt-BR ficam em `latin`).
- `font-display: swap` já vem nos pacotes. Opcional: `<link rel="preload" as="font" type="font/woff2" crossorigin>` só para o arquivo `latin` da Young Serif (H1 é o LCP de texto no mobile).

---

## 3. Componentes globais

### Botões (`src/components/CtaLink.tsx` + classes)
Base `.btn`: `display:inline-flex; align-items:center; justify-content:center; gap:10px; min-height:48px; padding:12px 24px; border-radius:var(--radius-md); font:700 1rem/1.2 var(--font-body); border:2px solid transparent; text-decoration:none; transition: background-color .2s, transform .2s, box-shadow .2s`. Ícone 22px, traço `currentColor`, `stroke-width 1.75`, `round`.

| Variante | Normal | Hover | Focus-visible | Active / disabled |
|---|---|---|---|---|
| `.btn-primary` | fundo `--color-coffee`, texto branco | fundo `--color-coffee-700`, `translateY(-1px)`, `--shadow-md` | `box-shadow: var(--focus-ring)`, sem outline | `translateY(1px)` · `[disabled]` opacity .6, `cursor: progress` |
| `.btn-secondary` (WhatsApp) | fundo `--color-olive`, texto branco, ícone WhatsApp de traço à esquerda | fundo `--color-olive-700`, sobe 1px, sombra | idem | idem |
| `.btn-ghost` (links externos: cardápio, Google, Maps) | transparente, borda 2px café, texto café | fundo café, texto branco | idem | — |
| `.btn-light` (só no `cta-final`) | fundo linho, texto café | fundo branco, sobe 1px | `--focus-ring-dark` | — |

- `prefers-reduced-motion`: hover só troca cor (sem `transform`).
- Links de WhatsApp: `target` mesma aba ou `_blank` com `rel="noopener noreferrer"`; texto visível sempre diz "WhatsApp".
- Mobile (< 768px): botões do hero, do formulário e do `cta-final` com `flex: 1 1 100%`.

### Ícones de traço (`src/components/StrokeIcon.tsx`, novo)
SVG inline, `viewBox="0 0 48 48"`, só `<path>`, `fill:none; stroke:currentColor; stroke-width:1.75; stroke-linecap:round; stroke-linejoin:round`, cor `--color-olive`, `aria-hidden="true"`. Copie os paths do mockup (xícara, grão, filtro, calendário, casal, grupo, notebook, relógio, pin, carro, acessibilidade etc.). Prop `draw` adiciona a classe `.draw` usada pela animação. Badge `.ico-badge`: círculo 72px, fundo linho (paper dentro de seções linho), borda 1.5px tracejada `--color-olive-deco`.

### Foto em arco e foto redonda (`src/components/ShapedImg.tsx`, novo, envolve `Img`)
- `.arch`: `border-radius: var(--radius-arch); overflow:hidden; background: var(--color-paper); box-shadow: var(--shadow-md); aspect-ratio` por uso (4/5 ou 3/4); `img { width:100%; height:100%; object-fit:cover }`.
- `.round`: `aspect-ratio:1; border-radius:50%; overflow:hidden; border:6px solid <cor da seção>; box-shadow: var(--shadow-md)`.
- O `aspect-ratio` fica no wrapper: reserva o espaço e evita CLS mesmo antes da foto chegar (o placeholder do `Img` continua valendo).

### Ondas divisórias (`src/components/Wave.tsx`, novo)
`<svg class="wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true" focusable="false">`, `display:block; width:100%; height:56px; margin-bottom:-1px`. Duas formas alternadas:
- crista: `M0 32c160-28 320-28 480 0s320 28 480 0 320-28 480 0v24H0z`
- vale: `M0 24c240 32 480 32 720 0s480-32 720 0v32H0z`

Props `from` (fundo do svg = cor da seção anterior) e `to` (fill = cor da próxima), via classes. Sequência (igual ao mockup):

| Entre | from → to | Forma |
|---|---|---|
| hero → experiencia | linen → paper | crista |
| experiencia → cafe | paper → linen | vale |
| cafe → cardapio | linen → paper | crista |
| cardapio → como-reservar | paper → sage | vale |
| como-reservar → depoimentos (ou faq) | sage → linen | crista |
| depoimentos → faq | linen → paper | vale |
| faq → formulario | paper → linen | crista |
| formulario → localizacao | linen → paper | vale |
| localizacao → cta-final | paper → coffee | crista |

Se `depoimentos` não for publicada, a onda após `como-reservar` vai de sage → **paper** (o `faq` é paper) e a seguinte (`depoimentos → faq`) some. Implemente as ondas dentro de `App.tsx` com essa condição.

### Container e cabeçalho de seção
`.container { width: min(100% - 40px, var(--container)); margin-inline: auto }`. `.section-head`: `max-width:640px; display:grid; gap:12px; margin-bottom:48px`; variante `.center` centraliza. Eyebrow: Nunito 700, 14px, caixa alta, `letter-spacing:.08em`, cor oliva. Lead: `--fs-lead`, cor `--color-brown`.

---

## 4. Seções (ids do briefing)

Breakpoints: **mobile < 768**, **tablet 768–1023**, **desktop ≥ 1024**. Alguns grids caem para 1 coluna em **< 600**.

### Header (fixo, `Header.tsx`)
- Sticky, `top:0`, `z-index:40`, altura 72px, fundo `rgba(239,230,218,.92)` + `backdrop-filter: saturate(1.2) blur(8px)`, borda inferior `rgba(216,202,182,.7)`.
- Esquerda: marca = ícone xícara (36px, `draw`) + nome em Young Serif 20px + "Café especial · Campinas" (Nunito 600 12px, brown).
- Centro: nav (`aria-label="Seções"`): O lugar, O café, Cardápio, Como reservar, Onde estamos. Sublinhado oliva 2px que cresce da esquerda (`scaleX` 0→1, 250ms) no hover e no `:focus-visible`.
- Direita: `.btn-primary` "Reservar minha mesa" → `#formulario`.
- < 1024: nav oculta (sem menu hambúrguer; a página é linear). < 768: botão do header oculto (a barra inferior assume).

### hero
- **Desktop:** grid `1.05fr .95fr`, gap 64, alinhado ao centro, `padding-block: 64px 96px`. Coluna de texto (gap 24): eyebrow "Cafeteria artesanal · Campinas", H1 com a segunda frase "Sua mesa, garantida." em `<em>` sem itálico e cor oliva, lead, lista de 3 selos, linha com 2 CTAs (primário + WhatsApp).
- **Selos:** `<ul aria-label="Destaques">`, pills paper com borda `--color-line`, padding `8px 14px 8px 8px`, ícone 28px (`draw`), texto 14px 600.
- **Visual:** largura `min(100%, 500px)` alinhado à direita; `.arch` 4:5 com `hero-1`; etiqueta oliva "Reserve em menos de 1 minuto" (branco 14px 700, raio 16, `rotate(3deg)`, `top:36px; right:-12px`, sombra md); badge redondo 156px paper com borda tracejada oliva-deco, posicionado `left:-40px; bottom:48px`, com a xícara de traço 96px (café, `stroke-width 2.2`) e 3 paths de vapor (`--color-olive-deco`); folha decorativa 64px no canto inferior direito (`right:-20px; bottom:-28px`, `draw`). Badge, folha e vapor: `aria-hidden`.
- **Tablet:** 1 coluna, gap 48; visual centralizado com 440px de largura máxima, abaixo do texto.
- **Mobile:** `padding-top:32px`; arco 4:4.4; badge 118px em `left:-8px; bottom:-24px` (xícara 72px); etiqueta `right:-4px; top:20px`; CTAs 100%.
- Garanta que nada sobreposto (badge, folha) gere scroll horizontal: `overflow-x: clip` no `body` ou na seção.
- **LCP:** `hero-1` com `priority` (`fetchpriority="high"`, sem `loading="lazy"`). Sem animação de entrada no texto nem na foto.

### experiencia (fundo paper)
- **Desktop:** grid `5fr 7fr`, gap 48. Esquerda: `.arch` 3:4 com `experiencia-2` + `.round` (46% da largura, borda 6px paper) com `experiencia-1` sobreposta em `right:-24px; bottom:-32px`. Direita: section-head (eyebrow "O lugar", H2, lead) + grade 2×2 de cards + CTA primário "Escolher data e horário" (margin-top 32).
- **Card:** fundo linho, raio 24, padding 32, gap 12; badge de ícone 72px (`draw`) + H3 + texto brown. Hover: borda `--color-line` + `--shadow-sm` (sem mover). Os 4 cards: Café da manhã e brunch, Encontros a dois, Amigos e família, Trabalho e reuniões (o "Trabalho" usa ícone, sem foto).
- **Tablet:** 1 coluna; fotos centralizadas (max 420px) acima dos cards; cards 2×2.
- **< 600:** cards em 1 coluna; `.round` em `right:-4px`.

### cafe (fundo linho)
- **Desktop:** grid `7fr 5fr`, gap 64, alinhado ao centro. Esquerda: section-head (eyebrow, H2 "O que tem de especial na sua xícara", lead) + `<ol>` de 4 cards 2×2 (fundo paper, raio 24, padding 32; número "01"–"04" via `counter`, Young Serif 32px cor `--color-line`, canto superior direito, decorativo) + nota "Não toma café?" (caixa com borda 1.5px tracejada oliva-deco, raio 16, ícone 32px + texto com `[CONFIRMAR]`) + CTA "Reservar e provar".
- Direita: `.arch` 4:5 a 82% da coluna com `cafe-1` + `.round` 48% (borda 6px linho) com `cafe-2`, em `right:0; bottom:0`; padding-bottom 48 no wrapper.
- **Tablet:** 1 coluna, fotos acima (`order:-1`), max 440px; cards 2×2. **< 600:** cards em 1 coluna.

### cardapio (fundo paper)
- **Desktop:** grid `5fr 7fr`, gap 48. Esquerda: `.arch` 4:5 com `cardapio-1`. Direita: section-head + grade de cards 2 colunas + ações (`.btn-ghost` "Ver cardápio completo" → `[CONFIRMAR: URL]` e `.btn-primary` "Reservar minha mesa").
- **Card de item:** fundo linho, raio 24, padding 24, gap 8. Linha de topo: nome (H3) + preço (oliva 700, `white-space:nowrap`; omitir se não houver). Descrição brown 15px. Tags de dieta: pills sage, 12px 700, texto café ("sem glúten", "sem lactose", "vegano"; só as confirmadas).
- **Card de destaque:** ocupa as 2 colunas, grid `120px 1fr`, com `cardapio-2` redonda 120px (88px em < 600).
- **Hover:** `rotate(1deg)` (pares `rotate(-1deg)`) + `--shadow-md`, 200ms ease, só CSS. Reduced motion: só a sombra.
- **Tablet:** 1 coluna, foto acima (max 420px). **< 600:** cards em 1 coluna.

### como-reservar (fundo sage)
- section-head centralizado (eyebrow, H2 "Reservar leva menos de um minuto", lead "Escolha o canal que preferir.").
- `<ol class="steps">` 3 colunas, gap 32. Cada passo: badge 96px fundo paper, borda 2px sólida oliva, ícone 52px (`draw`) · número "1/2/3" em Young Serif 18px oliva · H3 · texto (max 32ch). Centralizado.
- **Linha pontilhada:** SVG absoluto atrás dos badges (`z-index:0`, `pointer-events:none`, `aria-hidden`), `left:16%; width:68%; top:20px; height:60px`, path `M10 50C150 0 250 0 400 30S650 60 790 10`, `stroke` oliva 3px, `stroke-dasharray: 0 12`, ponta redonda. Um `<mask>` com o mesmo path em branco (14px) revela a linha (ver Movimento #2). IDs de `<mask>` únicos via `useId()`.
- Observação de política de reservas centralizada (max 720px, margin-top 48) + linha de CTAs centralizada (formulário + WhatsApp).
- **Mobile:** passos empilhados (gap 48), cada um em grid `96px 1fr` (badge à esquerda, texto à esquerda); linha vertical `left:24px; top:48px; height: calc(100% - 96px); width:48px`, path `M24 0C44 100 4 200 24 260S44 360 24 400`; a horizontal some.

### depoimentos (fundo linho, condicional)
- Só renderiza com `depoimentos.publicar === true` (já está em `App.tsx`). Sem depoimentos reais autorizados, a seção não existe. **Nunca** usar textos de exemplo.
- section-head centralizado; 3 cards em linha (gap 16): fundo paper, raio 24, padding 32; `<blockquote>` Young Serif 18px/1.45; `<footer>` com nome/iniciais e fonte, brown 14px 600. Opcional: nota média e total `[CONFIRMAR]` acima dos cards. CTA ghost "Ver avaliações no Google".
- O aviso tracejado vermelho do mockup ("seção condicional") **não** vai para produção.
- **< 1024:** 1 coluna.

### faq (fundo paper)
- section-head centralizado; lista com max 820px, gap 12.
- `<details>/<summary>` nativos. Fechado: fundo linho, raio 16. Aberto: fundo branco + borda `--color-line`. Summary: padding `16px 24px`, Nunito 700, `list-style:none` (esconder marcador WebKit), indicador circular 28px com borda 1.5px oliva com "+" / "−" via `::before`; aberto = preenchido oliva com sinal branco. Resposta: padding `0 24px 24px`, brown.
- Sem animação de altura. CTA WhatsApp centralizado abaixo ("Ainda tem dúvida? Fale no WhatsApp", mensagem de dúvida).

### formulario (fundo linho)
- **Desktop:** section-head (eyebrow, H2 "Reserve sua mesa", lead com link para WhatsApp) + grid `7fr 5fr`, gap 48.
- **Card do formulário:** paper, raio 24, padding 48, `--shadow-sm`. Grid 2 colunas (gap 24 vertical / 16 horizontal). Ordem: Nome | WhatsApp · E-mail (opcional) | Data · Horário | Pessoas · Ocasião (opcional) | Observações (full) · LGPD (full). Honeypot fora da tela.
- **Campo:** label sempre visível acima (700, 15px; "(opcional)" 400 brown); input/select/textarea `min-height:48px; padding:12px 14px; border:1.5px solid var(--color-input-border); border-radius:var(--radius-sm); background:#fff; color: var(--color-coffee); font: 400 1rem/1.4 var(--font-body)`; textarea min 110px, `resize: vertical`. Hint 14px brown ligado por `aria-describedby`.
  - Hover: borda brown. Focus-visible: borda oliva + `--focus-ring`.
  - Erro: borda `--color-error`, fundo `--color-error-bg`, mensagem 14px 700 `--color-error` abaixo (ligada por `aria-describedby`), `aria-invalid="true"`; no submit, foco no primeiro campo inválido.
- **Checkbox LGPD:** 22px, `accent-color: var(--color-olive)`, texto 15px com link "Política de privacidade".
- **Ações:** `.btn-primary` "Solicitar reserva" (enviando: `disabled`, texto "Enviando...", opacity .6, `aria-busy`) + `.btn-secondary` WhatsApp. Abaixo, texto curto reforçando que é **solicitação** de reserva.
- **Mensagens** (`role="status"`, `aria-live="polite"`): sucesso = caixa sage, raio 16, padding `16px 24px`, texto do briefing + botão WhatsApp. Erro de envio = mesma caixa com fundo paper e borda 1.5px `--color-error`, texto do briefing + botão WhatsApp.
- Máscara `(XX) XXXXX-XXXX`; data com `min` = hoje e `max` = hoje + `[CONFIRMAR]` dias; horários gerados de `regrasReserva` (exemplos até o cliente confirmar); "Mais de 8" em pessoas mostra "Para grupos maiores, fale pelo WhatsApp" com link.
- **Aside (direita):** `.arch` 4:5 (max 380px) com `formulario-1` + info-box (paper, raio 24, padding 24, ícone relógio + "Reservas de [CONFIRMAR]... Grupos acima de [CONFIRMAR]: fale pelo WhatsApp").
- **Tablet:** 1 coluna; aside abaixo em 2 colunas (foto | info-box). **Mobile:** card padding 24, campos em 1 coluna, botões 100%; foto oculta (`display:none`, e por ser `loading="lazy"` não baixa), só a info-box.

### localizacao (fundo paper)
- **Desktop:** grid `1fr 1fr`, gap 48, alinhado ao centro. Esquerda: section-head (eyebrow, H2 "Onde estamos", lead com bairro) + lista com ícones 36px (`draw`) em grid `40px 1fr`: Endereço, Horários, Estacionamento, Acessibilidade (rótulo em `<strong>`, valor `[CONFIRMAR]`) + CTAs (`.btn-ghost` "Como chegar" → link do Maps, `target="_blank" rel="noopener noreferrer"`; `.btn-primary` "Reservar minha mesa").
- Direita: grid 2 colunas, alinhado embaixo: `.arch` 3:4 com `localizacao-1` + bloco do mapa 1:1 (raio 24, borda tracejada oliva-deco, fundo linho com grade sutil em `repeating-linear-gradient`).
- **Mapa:** a CSP não libera iframes de terceiros (`default-src 'self'`, sem `frame-src`). Recomendação: **sem iframe**; o bloco vira um cartão "Ver no Google Maps" (link) com o endereço. Se o cliente quiser o mapa embutido, carregar o iframe só no clique ("Ver mapa") e pedir à Segurança `frame-src https://www.google.com` — decisão fora do design.
- **< 1024:** 1 coluna (foto e mapa continuam lado a lado).

### cta-final (fundo café)
- Grid `auto 1fr`, gap 64, alinhado ao centro. `.round` 300px com borda 6px oliva e `cta-final-1`; à direita H2 linho "O café está passando. Sua mesa está esperando.", lead sand, CTAs `.btn-light` "Reservar minha mesa" + `.btn-secondary` "Chamar no WhatsApp". Foco: `--focus-ring-dark`.
- **Mobile:** 1 coluna centralizada, foto 200px, CTAs 100%.

### rodape (fundo café-700)
- Padding `64px 0 calc(48px + 72px)` (o extra evita que a barra fixa mobile cubra o conteúdo). 3 colunas `2fr 1fr 1fr`: marca + endereço + horários · Contato (Instagram, WhatsApp, e-mail) · Informações (Política de privacidade, Créditos das imagens, CNPJ opcional). H3 linho 18px; texto sand 15px; links linho com foco `0 0 0 3px` linho.
- Linha legal (borda superior `rgba(217,199,176,.25)`, 14px): "© {ano atual} [CONFIRMAR: nome]. Todos os direitos reservados." + crédito das fotos. "Créditos das imagens" aponta para uma lista gerada de `credits.json` (autor, fonte, licença) — pode ser uma rota/âncora simples.
- **Mobile:** 1 coluna.

### Fixos (`Fixos.tsx`)
- **≥ 768:** botão flutuante WhatsApp, círculo 64px oliva, `right:24px; bottom:24px; z-index:50`, `--shadow-md`, ícone 32px; `aria-label="Reservar pelo WhatsApp"`. Hover: olive-700 + `scale(1.05)` (sem scale em reduced motion).
- **< 768:** flutuante oculto; barra inferior `<nav aria-label="Reserva rápida">` com 2 botões lado a lado (gap 8): "Reservar" (primário → `#formulario`) e "WhatsApp" (secundário); fundo `rgba(239,230,218,.96)`, borda superior `--color-line`, sombra `0 -6px 20px rgba(61,43,34,.08)`, padding `10px 12px calc(10px + env(safe-area-inset-bottom))`. Requer `viewport-fit=cover` no meta viewport.

---

## 5. Movimento

**Biblioteca principal: anime.js v5** (a direção depende de traço SVG desenhado). Não instalar Motion. Nenhum item animado do affectUI (os ícones desenhados já ocupam as áreas; regra de um item animado por área). Sem vídeo, sem GIF, sem Lottie.

```bash
npm i animejs
```

Imports nomeados (o pacote é ESM e o Vite faz tree-shaking; confira o peso no build, alvo bem abaixo de 60 kB gz). Se o bundle ficar grande, troque pelos subcaminhos listados em `knowledge/ui-libs/animejs.md` (`animejs/animation`, `animejs/svg`, `animejs/events`...), conferindo no `package.json` do pacote quais existem:

```ts
import { animate, stagger, createDrawable, onScroll, createScope } from 'animejs'
```

**Regras de implementação**
- Um hook `useDrawOnView(ref)` e um `useReducedMotion()` (lê `matchMedia('(prefers-reduced-motion: reduce)')` e escuta mudanças). Com redução: **nenhuma** chamada de anime.js; ícones e linha aparecem completos.
- Tudo dentro de `createScope({ root })` em `useEffect`, com `scope.revert()` no cleanup (StrictMode monta duas vezes).
- **Estado inicial:** o HTML sempre traz os ícones completos (sem JS ou com redução, ficam assim). O "apagar" (`draw: '0 0'`, `duration: 0`) é feito por JS no mount, imediatamente seguido da animação para os ícones acima da dobra e do IntersectionObserver para os demais. Se aparecer piscada visível nos selos do hero ou na marca, deixe esses ícones estáticos (a xícara do badge continua animando).
- Só `transform`, `opacity` e traço SVG. Sem CLS.

| # | Seção | Elemento | Lib / item | Gatilho | Duração / easing | Reduced motion |
|---|---|---|---|---|---|---|
| 1 | header | Ícone da marca (xícara) | anime.js `createDrawable` + `draw: ['0 0','0 1']` | load | 900ms, `inOutQuad`, `stagger(120)` entre paths | ícone completo |
| 2 | hero | Ícones dos 3 selos | idem | load (estão acima da dobra) | 900ms, `inOutQuad`, `stagger(120)` | completos |
| 3 | hero | Xícara do badge (3 paths) | idem | load | 1100ms, `inOutQuad`, `stagger(150, { start: 200 })` | completa |
| 4 | hero | Vapor (3 paths) | `animate` com keyframes `y` 0→−6→0, `x` 0→2→−1, `opacity` 1→.35→1 | load, `loop: true` | 2800ms por ciclo (1400 + 1400), `inOutSine`, `stagger(450)` | parado. Pausar o loop quando o hero sai da tela (IntersectionObserver → `.pause()` / `.play()`) |
| 5 | hero | Folha decorativa | draw | load | 900ms, `inOutQuad` | completa |
| 6 | experiencia | Ícones dos 4 cards | draw | in-view (IntersectionObserver, `threshold: .4`, uma vez) | 900ms, `inOutQuad`, `stagger(120)` | completos |
| 7 | cafe | Ícones dos 4 cards + ícone da nota | draw | in-view (.4, uma vez) | 900ms, `inOutQuad`, `stagger(120)` | completos |
| 8 | como-reservar | Ícones dos 3 passos | draw | in-view (.4, uma vez) | 900ms, `inOutQuad`, `stagger(120)` | completos |
| 9 | como-reservar | Linha pontilhada (path `.reveal` dentro do `<mask>`; horizontal ≥ 768, vertical < 768) | `createDrawable` + `onScroll({ target: <lista .steps>, enter: 'bottom top', leave: 'center bottom', sync: true })` | scroll sincronizado | `ease: 'linear'` (progresso = rolagem) | linha inteira visível (não aplicar `draw: '0 0'`) |
| 10 | cardapio | Cards de item | CSS puro | hover | `rotate(±1deg)` + `--shadow-md`, 200ms ease | só a sombra |
| 11 | header | Sublinhado dos links | CSS puro | hover / focus-visible | `scaleX` 0→1, 250ms | troca instantânea |
| 12 | global | Botões | CSS puro | hover | cor + `translateY(-1px)` + sombra, 200ms | só a cor |
| 13 | localizacao | Ícones da lista | draw | in-view (.4, uma vez) | 900ms, `inOutQuad`, `stagger(120)` | completos |

**Não anima:** fotos, textos e títulos (sem fade-in de seção), formulário (nem mensagens), FAQ (abre/fecha nativo, sem altura animada), depoimentos, mapa, cta-final, rodapé, barra fixa e flutuante (exceto hover).

**Assets de vídeo/GIF:** nenhum.

---

## 6. Mapa de imagens

Fonte: `design/assets/candidatas/` (Pixabay Content License; autor e link em `credits.json`, que segue para o rodapé). As candidatas têm 1280 px no lado maior. O Buscador deve tentar a versão de maior resolução do mesmo ID; se não conseguir, gere só até o tamanho da fonte (não amplie).

**Formato de entrega:** recortar já na proporção de exibição (o CSS ainda usa `object-fit: cover`, então pequenas diferenças são toleradas). WebP, qualidade ~75, e larguras abaixo. `width`/`height` no JSON = os da maior versão. LCP só o `hero-1`; todas as outras `loading="lazy"` + `decoding="async"`.

| Slot | Arquivo escolhido | Recorte / proporção | Foco do recorte (na imagem 1280 px) | Exibição máx. (CSS px) | Larguras (`srcset`) | `sizes` | Carregamento | `alt` |
|---|---|---|---|---|---|---|---|---|
| hero-1 | `hero-1-pixabay-2608864.jpg` | 4:5 (arco; no mobile o CSS corta para 4:4.4) | x 184–867, altura toda (xícara inteira + mão com caneta) | 500 × 625 | 480, 683 (+ 960, 1000 se houver original maior) | `(min-width: 1024px) 500px, (min-width: 768px) 440px, calc(100vw - 40px)` | **LCP**: `fetchpriority="high"`, sem lazy; `<link rel="preload" as="image" imagesrcset imagesizes>` no `index.html` | Xícara de cappuccino com latte art sobre mesa de madeira; ao fundo, uma mão escreve num caderno |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` | 3:4 (arco) | x 0–853, y 60–1197 | 470 × 627 | 480, 853 | `(min-width: 1024px) 470px, (min-width: 600px) 420px, calc(100vw - 40px)` | lazy | Casal à mesa perto da janela, com prensa francesa e xícaras de café |
| experiencia-1 | `experiencia-1-pixabay-2940553.jpg` (provisória) | 1:1 (redonda) | x 380–1233, altura toda (poltrona e mesinha) | 220 × 220 | 300, 600 | `(min-width: 1024px) 220px, 46vw` | lazy | Pessoa sentada numa poltrona junto à janela de uma cafeteria, ao lado de uma mesinha com xícara e doce |
| cafe-1 | `cafe-1-pixabay-3767936.jpg` | 4:5 (arco) | central | 360 × 450 | 400, 766 | `(min-width: 1024px) 360px, (min-width: 600px) 360px, 82vw` | lazy | Café coado sendo preparado em filtro de mão |
| cafe-2 | `cafe-2-pixabay-1341259.jpg` | 1:1 (redonda) | central | 220 × 220 | 300, 600 | `(min-width: 1024px) 220px, 48vw` | lazy | Grãos de café torrados em close |
| cardapio-1 | `cardapio-1-pixabay-6562091.jpg` | 4:5 (arco) | central (conferir que o croissant fique dentro) | 470 × 588 | 480, 682 | `(min-width: 1024px) 470px, (min-width: 600px) 420px, calc(100vw - 40px)` | lazy | Mesa de brunch vista de cima, com café, croissant e frutas |
| cardapio-2 | `cardapio-2-pixabay-1587090.jpg` | 1:1 (redonda) | no bolo + xícara | 120 × 120 | 240, 360 | `(min-width: 600px) 120px, 88px` | lazy | Fatia de bolo ao lado de uma xícara de café |
| formulario-1 | `formulario-1-pixabay-598316.jpg` | 4:5 (arco) | x 0–960, y 40–1240 | 380 × 475 | 400, 760 | `(min-width: 1024px) 380px, 45vw` | lazy (oculta < 768, não baixa) | Cappuccino com latte art visto de cima |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` (provisória) | 3:4 (arco) | x 442–1058, altura toda (banco + plantas) | 280 × 373 | 320, 616 | `(min-width: 1024px) 280px, calc(50vw - 28px)` | lazy | Entrada com banco de madeira e muitas plantas junto à parede |
| cta-final-1 | `cta-final-1-pixabay-2235370.jpg` | 1:1 (redonda) | no fio de café caindo na xícara | 300 × 300 | 300, 600 | `(min-width: 768px) 300px, 200px` | lazy | Café sendo servido numa xícara, com vapor, sobre fundo escuro |
| experiencia-3 | — (não usado) | — | — | — | — | — | — | — |
| cafe-3 | — (não usado) | — | — | — | — | — | — | — |
| depoimentos-1 | — (não usado) | — | — | — | — | — | — | — |

Observações para o Buscador:
- **experiencia-1 é fraca:** nenhuma candidata mostra amigos à mesa (2940553 é uma pessoa sozinha na poltrona; 5972490 também é uma pessoa só). Tente novas buscas: `friends cafe table laughing`, `group friends coffee shop`, `friends brunch table`. Se achar uma boa (sem logotipos de outros estabelecimentos, sem rostos em close de selfie), use-a com recorte 1:1 e alt descrevendo o que aparece. Se não achar, fica a 2940553 com o alt acima.
- **cafe-1:** a foto não é um V60 claro; o alt descreve "filtro de mão". Trocar por foto real da casa quando houver `[CONFIRMAR]`.
- **localizacao-1:** tem uma guirlanda natalina no banco; é provisória até a fachada real `[CONFIRMAR]`. Não descrever como "nossa fachada".
- **formulario-1:** nunca usar a 7673539 (gerada por IA).
- Os slots não usados podem sair do `images.json` ou ficar com `src` vazio; o componente `Img` já mostra placeholder.
- `hero-1` também é a imagem Open Graph: gere uma versão 1200×630 (`/images/og-hero-1.jpg`, recorte horizontal com a xícara à esquerda do centro).

### Contrato com o Buscador

As imagens finais ficam em `public/images/` e descritas em `src/content/images.json`, no formato:

```json
{
  "<slot-id>": {
    "src": "/images/<slot-id>-<maior-largura>.webp",
    "srcset": "/images/<slot-id>-480.webp 480w, /images/<slot-id>-683.webp 683w",
    "sizes": "(min-width: 1024px) 500px, (min-width: 768px) 440px, calc(100vw - 40px)",
    "width": 683,
    "height": 854,
    "alt": "..."
  }
}
```

Exemplo `hero-1`: `{ "src": "/images/hero-1-683.webp", "srcset": "/images/hero-1-480.webp 480w, /images/hero-1-683.webp 683w", "sizes": "(min-width: 1024px) 500px, (min-width: 768px) 440px, calc(100vw - 40px)", "width": 683, "height": 854, "alt": "Xícara de cappuccino com latte art sobre mesa de madeira; ao fundo, uma mão escreve num caderno" }`. Use os `sizes` e `alt` da tabela acima. `credits.json` acompanha as finais (autor, URL da página no Pixabay, licença).

---

## 7. Checklist para o QA (contra `design/opcao-5/index.html`)

- Tokens de cor e fontes iguais aos da seção 1; nenhuma requisição a `fonts.googleapis.com` ou CDN.
- Texto `--color-brown` só sobre linho/paper; `--color-olive-deco` nunca em texto.
- Anel de foco duplo visível em todos os links, botões, summaries e campos (invertido no `cta-final`).
- 375 / 768 / 1440 px sem scroll horizontal (badge e folha do hero, foto redonda de `experiencia`).
- `prefers-reduced-motion: reduce`: nenhum movimento, ícones e linha pontilhada completos, hover sem deslocamento.
- `depoimentos` ausente enquanto não houver depoimentos reais; ondas continuam encaixando nas cores.
- Formulário: estados de erro, foco no primeiro inválido, "Enviando...", sucesso e erro de envio com WhatsApp.
- CLS ≈ 0 (wrappers com `aspect-ratio`), LCP = `hero-1` ou H1.
