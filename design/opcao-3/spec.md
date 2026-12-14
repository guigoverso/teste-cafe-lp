# Opção 3: Noite de Torra (premium escuro) — spec

Mockup: `sites/teste-cafe/design/opcao-3/index.html`. Abra com `npx http-server sites/teste-cafe/design -p 5180`, em `/opcao-3/`. Configuração já está em `.claude/launch.json` como `teste-cafe-design`.
Conceito: um bar de café à meia-luz. Fundo quase preto, creme e dourado tostado, fotos low key com vapor e espresso em primeiro plano. A casa aparece como programa (encontro, degustação, fim de tarde).
Nome do negócio: **[CONFIRMAR: nome da cafeteria]**. Todo dado do cliente segue marcado com `[CONFIRMAR: ...]`.

Conferido no navegador em 375, 768 e 1440 px: sem rolagem horizontal, sem imagens quebradas, sem erros no console, validação do formulário funcionando.

---

## 1. Tokens

### Cores

| Token | Hex | Uso | Contraste (WCAG 2.x) |
|---|---|---|---|
| `--color-bg` | `#14100E` | Fundo da página | — |
| `--color-surface` | `#1F1915` | Cards, formulário, faixa de `como-reservar` | creme 14.49:1 · secundário 7.60:1 · dourado 7.39:1 |
| `--color-surface-2` | `#2A211C` | Destaque dentro de cards (aviso de grupo) | creme 13.13:1 · secundário 6.89:1 |
| `--color-input` | `#1A1512` | Fundo dos campos | creme 15.09:1 · secundário 7.91:1 |
| `--color-text` | `#F3E9DC` | Texto principal (creme) | 15.76:1 sobre o fundo |
| `--color-text-muted` | `#B8A99A` | Texto secundário, legendas e respostas do FAQ | 8.27:1 sobre o fundo |
| `--color-gold` | `#C9A36A` | CTA, eyebrows, numerais, links, palavras em itálico | `#14100E` sobre ele 8.04:1; como texto sobre o fundo 8.04:1 |
| `--color-gold-hover` | `#D9B77F` | Hover do CTA | `#14100E` sobre ele 9.94:1 |
| `--color-line` | `#3A2F28` | Fios e divisórias | decorativo, nunca em texto |
| `--color-border-input` | `#7A6A5C` | Borda dos campos | 3.35:1 sobre a superfície (≥ 3:1 para componente de UI) |
| `--color-error` | `#E8907E` | Borda e mensagem de erro | 7.22:1 sobre a superfície · 7.86:1 sobre o fundo |
| `--color-success` | `#8FBF8F` | Título da mensagem de sucesso | 8.29:1 sobre a superfície |
| `--color-whatsapp` | `#25D366` | Botão flutuante | ícone `#14100E` sobre ele 9.54:1 |

**Sobreposição sobre fotos.** A direção fixa uma camada `#14100E` a 55% (`--overlay`) como mínimo em qualquer foto. Atenção: medi o pior caso (pixel branco embaixo da camada) e 55% **não** basta para texto (creme 3.46:1). Por isso, **sob texto a camada vai a 88%** (`--overlay-strong`, `rgba(20,16,14,.88)`). No hero isso vem como gradiente: no desktop, 92% → 88% na coluna do texto e 35% → 20% do lado da foto; no mobile, 88% → 100% no terço de baixo, onde o texto fica. No `cta-final` é um radial com 88% no centro. Com 72% o creme já passa (6.36:1), mas o dourado não (3.25:1). Por isso o mínimo sob texto dourado é 88%.

### Tipografia

| Token | Família | Pesos |
|---|---|---|
| `--font-display` | **Cormorant Garamond** | 500 (títulos), 600 (h3, perguntas do FAQ, logo), itálico 500 (palavras-chave em dourado: *moído na hora*, *na sua xícara*) |
| `--font-body` | **Inter** | 400 (texto), 500 (botões, labels, eyebrows), 600 (reserva) |

Produção: `@fontsource/cormorant-garamond` (500, 600, 500-italic) e `@fontsource/inter` (400, 500). Google Fonts só no mockup.

| Papel | Tamanho | Altura de linha | Observação |
|---|---|---|---|
| h1 | `clamp(2.75rem, 1.6rem + 5vw, 5.5rem)` (44 → 88px) | 1.08 | Cormorant 500, tracking −0.01em |
| h2 | `clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)` (36 → 56px) | 1.08 | No `cta-final`: `clamp(2.5rem, 1.6rem + 4vw, 4.75rem)` |
| h3 | `clamp(1.375rem, 1.2rem + .6vw, 1.75rem)` (22 → 28px) | 1.2 | Cormorant 600 |
| lead | `clamp(1.0625rem, 1rem + .3vw, 1.25rem)` (17 → 20px) | 1.65 | Inter 400, cor secundária (creme no hero) |
| body | 16px | 1.65 | Inter 400 |
| small | 14px | 1.5 | legendas, labels |
| eyebrow | 12px, caixa alta, tracking +0.18em | — | Inter 500 dourado, com fio de 28px antes (e depois, quando centralizado) |
| botão | 13px, caixa alta, tracking +0.08em | 1 | Inter 500 |
| numerais | Cormorant itálico 20–40px, dourado | 1 | "i.–iv." nas ocasiões, "01–04" nos cards de café e nos passos |

### Espaçamento, grid e forma

- Escala: `--space-1..10` = 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Seção: `--section-y: clamp(4.5rem, 3rem + 6vw, 8rem)` (72 → 128px) em cima e embaixo.
- Container 1200px. Bloco de texto estreito 640px (`--narrow`), centralizado. Margem lateral mínima 20px.
- Breakpoints: base 375 · 480 (botões deixam de ocupar 100%) · 768 · 1024 · 1200.
- Raio: **0** em botões, cards e imagens. Campos: 2px. O botão de WhatsApp flutuante é o único elemento redondo.
- Sombras: `--shadow-card: 0 24px 48px -24px rgba(0,0,0,.7)`. `--shadow-gold: 0 0 0 1px rgba(201,163,106,.35), 0 12px 40px -12px rgba(201,163,106,.35)` (só no hover do CTA).
- Moldura dourada (`.gold-frame`): fio de 1px `rgba(201,163,106,.45)` recuado 10px para dentro da foto. Usada no casal (experiencia-2), na foto do formulário e no mapa.
- Vinheta nas faixas full-bleed: radial transparente → 70% `#14100E` nas bordas, com fade de 18% para o fundo em cima e embaixo.
- Easing padrão: `cubic-bezier(.22, 1, .36, 1)`.

---

## 2. Componentes

### Botões
| | Repouso | Hover | Focus | Outros |
|---|---|---|---|---|
| **Primário** | Fundo `#C9A36A`, texto `#14100E`, caixa alta, raio 0, altura 52px (42px no header, 48px na barra mobile) | Fundo `#D9B77F`, `--shadow-gold` e brilho radial (pseudo-elemento `::after`, só `opacity` 0 → .9, 350ms) | Contorno 2px `#F3E9DC`, offset 3px | `aria-busy="true"`: opacidade .75 e texto "Enviando..." |
| **Secundário** | Transparente, contorno 1px dourado, texto dourado; ícone do WhatsApp à esquerda quando leva ao WhatsApp | Fundo `rgba(201,163,106,.1)`, texto e contorno `#D9B77F` | Igual ao primário | — |
| **Flutuante WhatsApp** | Círculo de 60px `#25D366`, ícone `#14100E`, canto inferior direito (24px). Só a partir de 768px. `aria-label="Reservar pelo WhatsApp"` | scale 1.06 | Contorno dourado | — |
| **Barra mobile** | Fixa embaixo (< 768px): primário "Reservar" + secundário "WhatsApp", lado a lado, com `safe-area-inset-bottom`. O body recebe 72px de padding inferior | — | — | — |

Abaixo de 480px, os botões de cada grupo ocupam 100% da largura e ficam empilhados.

### Header
Fixo, transparente sobre o hero. Depois de 40px de rolagem: fundo `rgba(20,16,14,.92)` + `backdrop-filter: blur(10px)` + fio inferior. Logo em Cormorant 600 com subtítulo "Café especial · Campinas" em eyebrow. A navegação aparece a partir de 1024px e o CTA do header a partir de 768px. No mobile, o CTA fica na barra inferior.

### Cards
- **Ocasião** (`experiencia`): grade de células separadas por fio de 1px (`gap: 1px` sobre fundo `--color-line`). 1 coluna → 2 colunas (768) → 4 colunas (1200). Numeral romano em itálico dourado.
- **Café** (`cafe`): superfície `#1F1915`, borda `--color-line` que vira dourado 55% no hover, mídia 4:3, numeral 40px. No mobile e no tablet é um **carrossel horizontal com scroll-snap** (82% / 46% da largura) com a dica "Deslize para ver as 4 etapas →". A partir de 1200px vira grade de 4 colunas. O card 02 (torra) não tem foto: leva o ícone de grão até haver foto real da torra [CONFIRMAR].
- **Item de cardápio**: linha com nome (Cormorant 22px), preço à direita (Cormorant dourado), descrição e selos (`sem glúten`, `vegano`, `sem lactose`: caixa alta 11px, contorno dourado).
- **Depoimento**: contorno tracejado dourado de propósito, para mostrar que é *placeholder*. Em produção o contorno é sólido `--color-line`.

### Formulário
- Labels sempre visíveis acima do campo (nunca só placeholder). Obrigatório = `*` dourado; opcional = "(opcional)" em cor secundária.
- Campo: fundo `#1A1512`, borda 1px `#7A6A5C`, raio 2px, altura mínima 48px, `color-scheme: dark` (calendário nativo escuro). Select com seta dourada desenhada em CSS.
- **Hover**: borda `#B8A99A`. **Focus**: borda `#C9A36A` + anel `0 0 0 3px rgba(201,163,106,.3)`. **Erro**: borda `#E8907E`, anel vermelho no focus, mensagem de 13px `#E8907E` abaixo do campo, `aria-invalid="true"` e `aria-describedby` ligado à mensagem. O foco vai para o primeiro campo com erro.
- Validação no blur e no envio (regras do briefing: nome 2–80 letras, WhatsApp com 10 ou 11 dígitos e máscara `(XX) XXXXX-XXXX`, e-mail opcional, data de hoje até +60 dias [CONFIRMAR], horário obrigatório, pessoas de 1 a 8 [CONFIRMAR], LGPD obrigatório). "Mais de 8" mostra o aviso "Para grupos maiores, fale pelo WhatsApp" com link.
- Contador de caracteres das observações (0/500). Honeypot `site` fora da tela.
- Sucesso: caixa com borda `#8FBF8F`, título verde e botão secundário do WhatsApp, `role="status"`, recebe foco. Erro de envio: borda `#E8907E`, `role="alert"`, com botão do WhatsApp. No mockup, Shift + clique em "Solicitar reserva" simula o erro.
- Grade: 1 coluna no mobile e 2 a partir de 768px (nome, observações e LGPD ocupam a linha inteira). No desktop (≥ 1024), a coluna da esquerda (5/12) tem título, aviso de dias e horários e a foto `formulario-1` com moldura dourada. A foto some abaixo de 1024px.

### FAQ
`<details>/<summary>` nativo, sem animação de altura. Pergunta em Cormorant 600 22px, "+" dourado que gira 45° (`transform`) quando aberto. Fios entre itens. Respostas com no máximo 60ch, em cor secundária.

---

## 3. Layout por seção

| Seção | Mobile (375) | Tablet (768) | Desktop (1440) |
|---|---|---|---|
| hero | 100svh, foto em tela cheia, texto ancorado embaixo sobre gradiente escuro, CTAs empilhados | Igual, CTAs lado a lado | Texto à esquerda (máx. 620px) e centralizado na vertical, gradiente lateral. Etiqueta "loop de vídeo" só no mockup, e um fio dourado indica a rolagem |
| experiencia | Título centralizado 640px → faixa full-bleed (280px) com parallax → 4 ocasiões empilhadas → 2 fotos verticais 4:5 empilhadas, com legenda em itálico → CTA | Ocasiões 2×2, fotos lado a lado | Faixa de 560px, ocasiões em 4 colunas |
| cafe | Fundo em gradiente sutil (`#14100E` → `#1A1512`). Carrossel com snap + dica de deslizar + nota "não toma café?" + CTA | Carrossel com 2 cards visíveis | Grade de 4 colunas |
| cardapio | Título → par de fotos (3:2 colunas) → lista de itens → CTAs | Igual | Duas colunas 5/12 (título e fotos) + 7/12 (lista) |
| como-reservar | Fundo `--color-surface`. 3 passos empilhados, com fio no topo, numeral "01" em itálico sobre o fio e ícone de traço | 3 colunas | 3 colunas |
| depoimentos | **Condicional.** Foto `depoimentos-1` a 55% de brilho + camada de 88%. 3 citações empilhadas | 3 colunas | 3 colunas |
| faq | Coluna estreita de 640px | Igual | Igual |
| formulario | Título → aviso → formulário | Formulário em 2 colunas | 5/12 título + foto, 7/12 formulário |
| localizacao | Lista de definições (endereço, horários, estacionamento, acessibilidade) → CTAs → mapa | Igual | 5/12 dados + 7/12 mapa 4:3 com moldura |
| cta-final | Foto `cta-final-1` em tela cheia com parallax, radial 88% no centro, H2 grande com text-reveal, CTAs | Igual | Igual, padding vertical até 176px |
| rodape | Empilhado | 3 colunas (2fr 1fr 1fr) | Igual. Créditos de imagem na última linha |

**Mapa:** em produção, só carregar o iframe do Google Maps depois de um clique em "Ver mapa" (fachada estática primeiro), por causa da CSP (`frame-src`) e do desempenho. No mockup ele aparece como placeholder sobre a foto provisória.

---

## 4. Movimento (Motion)

Biblioteca: **Motion** (mockup: `https://cdn.jsdelivr.net/npm/motion/+esm`, JS puro; produção: `motion/react` com `LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`). Só `transform` e `opacity`. Os estados iniciais escondidos só valem quando o JS carregou e o movimento é permitido (classe `motion-ok` no `<html>`). Sem JS ou com `prefers-reduced-motion: reduce`, tudo aparece no estado final.

| # | Elemento | Gatilho | Animação | Fallback reduzido |
|---|---|---|---|---|
| 1 | Hero: vídeo em loop (Remotion) | load (autoplay) | `<video autoplay muted loop playsinline preload="metadata" poster>`, 6–8s. **O poster (`hero-1`) é o LCP.** O texto do hero **não** anima. No mockup, o loop é simulado com um ken burns no poster (scale 1 → 1.08, x 0 → −12px, 8s, ida e volta) | Só o poster, sem `<video>` (não renderizar a tag ou pausar no load) |
| 2 | Faixa full-bleed de `experiencia` e fundo do `cta-final` | scroll (`scroll()` / `useScroll` + `useTransform`) | y +20px → −20px (40px no total) ao atravessar a viewport; a imagem tem 48px a mais de altura para não mostrar borda | Imagem parada |
| 3 | Títulos e blocos (`[data-reveal]`) | in-view, 30%, uma vez | opacity 0 → 1, y 16 → 0, 500ms, ease `(.22,1,.36,1)` ("subida da luz") | Visível |
| 4 | Grupos (ocasiões, cards do café, cardápio, passos, depoimentos) | in-view, 20%, uma vez | stagger de 80ms, opacity 0 → 1, y 12 → 0, 450ms | Visível |
| 5 | CTA primário | hover | brilho dourado: `::after` radial, opacity 0 → .9, 350ms (CSS) + `--shadow-gold` | Sem mudança (só a cor) |
| 6 | H2 do `cta-final` | in-view, 60%, uma vez | **affectUI `text-reveal`** (imitado no mockup: palavra a palavra, opacity + y .4em → 0, 600ms, stagger 90ms). O H2 recebe `aria-label` com o texto completo. Único text-reveal da página | Texto inteiro visível |

**Não anima:** formulário, FAQ (só abre e fecha, nativo), localização, textos corridos e preços, rodapé, barra mobile e header (só troca de fundo).

**Asset de vídeo a gerar (Remotion):** `sites/teste-cafe/assets-src/hero-loop/`. Composição de 6–8s em 1280×720 (e 720×1280 para retrato, se o peso couber), feita a partir de `hero-1-pixabay-5055060.jpg` (ken burns lento + camada de vapor sutil) e opcionalmente `cafe-3-pixabay-4901917.jpg` (extração) em crossfade. Saída: `hero.webm` + `hero.mp4` (≤ 1.5 MB cada) e `hero-poster.webp` (`npx remotion still`). Licença do Remotion: confirmar se o cliente/estúdio se enquadra na licença gratuita (até 3 pessoas) [CONFIRMAR] e registrar em Pendências do briefing. Substituir por vídeo real da casa quando o cliente enviar [CONFIRMAR].

---

## 5. Imagens por slot

Todas em `sites/teste-cafe/design/assets/candidatas/` (Pixabay Content License; autores em `credits.json`). Tratamento geral: low key, `saturate(.9) contrast(1.05)` nas faixas, vinheta nas bordas, cantos retos.

| Slot | Arquivo escolhido | Alternativa | Proporção / recorte | Exibição máx. | Carregamento | Observação |
|---|---|---|---|---|---|---|
| hero-1 | `hero-1-pixabay-5055060.jpg` (café coado em taças, com vapor) | `hero-1-pixabay-2847957.jpg` | 16:9 no desktop, retrato 9:16 recortado em `object-position: 60% 50%` no mobile | 100vw × 100svh | **LCP**: `fetchpriority="high"` + preload; também é o poster do vídeo | Imagem-chave da direção |
| experiencia-1 | `experiencia-1-pixabay-6878196.jpg` (mesa à meia-luz) | `experiencia-1-pixabay-2940553.jpg` | Faixa full-bleed ~21:9 (280–560px de altura) | 100vw | lazy | Sem pessoas. O slot pedia grupo à mesa, e nenhuma candidata low key mostra isso. Trocar por foto real da casa [CONFIRMAR] |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` (casal à janela) | — | 4:5 | 580px | lazy | Com moldura dourada |
| experiencia-3 | `experiencia-3-pixabay-7131604.jpg` (pessoa à janela, meia-luz) | `experiencia-3-pixabay-2583442.jpg` | 4:5 | 580px | lazy | Não mostra notebook. Se o "trabalho remoto" precisar ficar explícito, usar a alternativa (mais clara, escurecer 15%) |
| cafe-1 | `cafe-1-pixabay-2344797.jpg` (barista com chaleira de bico) | `cafe-1-pixabay-3767936.jpg` | 4:3 | 300px (card) | lazy | Não é V60 explícito. Foto real da casa [CONFIRMAR] |
| cafe-2 | `cafe-2-pixabay-1341259.jpg` (grãos torrados) | `cafe-2-pixabay-6464307.jpg` | 4:3 | 300px | lazy | — |
| cafe-3 | `cafe-3-pixabay-4901917.jpg` (extração de espresso) | `cafe-3-pixabay-2929825.jpg` | 4:3 recortado de retrato (`object-position: 50% 60%`) | 300px | lazy | Também serve como segundo plano do vídeo |
| cardapio-1 | `cardapio-1-pixabay-3394433.jpg` (mesa de madeira escura vista de cima) | `cardapio-1-pixabay-6562091.jpg` | 3:4 (recorte `30% 50%`) | 300px | lazy | — |
| cardapio-2 | `cardapio-2-pixabay-6023991.jpg` (bolo e café) | `cardapio-2-pixabay-1587090.jpg` | 3:4 | 200px | lazy | Clara demais para a direção: `brightness(.8)`. Preferir foto real do cardápio [CONFIRMAR] |
| como-reservar | — | — | — | — | — | Só ícones de traço (calendário, mensagem, xícara) |
| depoimentos-1 | `depoimentos-1-pixabay-5635015.jpg` (salão vazio, madeira) | `depoimentos-1-pixabay-1869656.jpg` | Fundo full-bleed | 100vw | lazy | `brightness(.55)` + camada de 88%. **A seção só entra com depoimentos reais autorizados.** Sem eles, sai inteira (a foto pode virar fundo do FAQ) |
| formulario-1 | `formulario-1-pixabay-598316.jpg` (cappuccino com latte art nas mãos) | `formulario-1-pixabay-3047528.jpg` | Retrato, preenche a coluna (mín. 420px) | 480px | lazy, só ≥ 1024px | **Não usar 7673539 (marcada como gerada por IA)** |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` (entrada com plantas e banco) | `localizacao-1-pixabay-2562316.jpg` | 4:3 | 700px | lazy | `brightness(.6)`. As outras candidatas mostram letreiros de outras marcas (1836478, 4472312, 5899078): evitar. Substituir pela fachada real [CONFIRMAR] |
| cta-final-1 | `cta-final-1-pixabay-2235370.jpg` (café sendo servido) | `cta-final-1-pixabay-4388065.jpg` | Fundo full-bleed com 80px de folga para o parallax | 100vw | lazy | `brightness(.7) contrast(1.1)` + radial de 88%. Não usar 7291236 (chá) |

---

## 6. Pendências específicas desta opção

- Vídeo do hero: licença do Remotion [CONFIRMAR] e, de preferência, vídeo real da casa (extração ou serviço com vapor) [CONFIRMAR].
- O conceito de "programa" (degustação, fim de tarde) depende do horário de funcionamento: se a casa fecha cedo, ajustar as legendas "Fim de tarde..." [CONFIRMAR: horários].
- Fotos reais com luz baixa (interior à noite, balcão, extração) são o que mais valoriza esta direção. As de banco claras (cardapio-2, localizacao-1) foram escurecidas por filtro só como paliativo.
