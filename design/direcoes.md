# teste-cafe: 5 direções de UI

Projeto: cafeteria artesanal de cafés especiais em Campinas. Objetivo: **reservas de mesa** (formulário #formulario e WhatsApp).
Público: 25–45 anos. Tom: caloroso, próximo, sem pedantismo, sensorial (aroma, xícara, mesa, luz).
Nome do negócio: **[CONFIRMAR: nome da cafeteria]**. Nenhuma direção usa números, depoimentos ou métodos de preparo como fato antes da confirmação do cliente.

Regras comuns às 5 direções:
- Contraste conferido (WCAG 2.x, fórmula de luminância relativa): todo par texto/fundo listado tem **≥ 4.5:1**.
- O CTA principal "Reservar minha mesa" sempre aponta para #formulario; o WhatsApp é sempre o secundário. Há botão flutuante de WhatsApp no desktop e barra fixa inferior com dois botões no mobile.
- Seção `depoimentos`: só entra com depoimentos reais autorizados. Sem eles, a seção sai e `depoimentos-1` pode ir para outro uso (ex.: fundo do FAQ).
- Uma biblioteca de animação principal por direção. `prefers-reduced-motion` mostra o estado final sem movimento. Só `transform` e `opacity` são animados (sem CLS).
- Fontes: Google Fonts só nos mockups. Em produção, `@fontsource/*` (todas as famílias abaixo existem no Fontsource).

---

## Opção 1: Caderno de Torra (editorial)

**Conceito.** A página funciona como uma revista de café: títulos serifados grandes, colunas assimétricas e fotos com legenda, contando o que há na xícara como uma boa matéria. Passa cuidado e conhecimento sem pose. O formulário aparece como "a próxima página da história".

- **Referências:** revistas independentes de gastronomia (Kinfolk, Cereal), a seção "o café" do Sofá Café (benchmark) e o "da semente à xícara" em etapas do O'Coffee.
- **Grid e ritmo:** 12 colunas com assimetria (texto em 5 colunas, imagem em 7, e o lado alterna a cada seção). Seções altas, muito respiro, números de seção grandes ("01 Experiência", "02 O café"). Os 4 itens de `cafe` formam uma lista numerada editorial com fios finos entre eles.
- **Tratamento das imagens:** fotos naturais, quentes, sem filtro pesado. Legendas pequenas em itálico abaixo das fotos. Cantos retos. Uma foto "sangra" a página por seção.
- **Botões:** retangulares, raio 2px, terracota sólido com texto branco. O secundário é texto sublinhado com seta (→ Reservar pelo WhatsApp).
- **Paleta:**
  | Papel | Hex | Contraste |
  |---|---|---|
  | Fundo (papel creme) | `#F6F0E6` | |
  | Texto principal (café escuro) | `#2B211C` | 13.86:1 sobre o creme |
  | Texto secundário | `#6B5D52` | 5.59:1 sobre o creme |
  | Destaque / CTA (terracota) | `#9A3B1E` | branco sobre ele 6.96:1; como texto sobre o creme 6.14:1 |
  | Fios e divisórias | `#D9CBB8` | decorativo, não usado em texto |
- **Fontes:** títulos em **Fraunces** (opsz variável, 400/600, itálico nas legendas e nos destaques); texto em **Inter** 400/500. Escala ampla: h1 ~72px no desktop e 40px no mobile.
- **Linguagem de movimento:** biblioteca **Motion** (`LazyMotion` + `m`).
  1. H1 do hero entra com `text-reveal` do affectUI (palavra a palavra, saindo do blur). É o único text-reveal da página.
  2. Imagens editoriais se revelam com máscara (`clip-path` inset → 0 com `transform` no wrapper), 600ms, ease-out, ao entrar na tela.
  3. Números de seção e listas numeradas de `cafe` e `como-reservar` entram em stagger (80ms), fade + translateY 12px.
  4. Hover dos links sublinhados: o sublinhado cresce da esquerda (scaleX).
  - **affectUI:** `text-reveal` (hero). `button-clean` e `form-field-clean` só se os tokens couberem; caso contrário, componentes próprios.
  - **Vídeo:** não precisa.
  - **Não anima:** formulário, FAQ (só abre e fecha), localização, rodapé e barra fixa do mobile.
- **Imagens sugeridas (candidatas):** hero-1 `hero-1-pixabay-2608864.jpg` (cappuccino na mesa) · experiencia-1 `experiencia-1-pixabay-2940553.jpg` · cafe-1 `cafe-1-pixabay-3767936.jpg` (filtro de mão) · cafe-2 `cafe-2-pixabay-1341259.jpg` · cardapio-1 `cardapio-1-pixabay-6562091.jpg`.

---

## Opção 2: Balcão Claro (minimalista, movimento contido)

**Conceito.** Limpo como um balcão de café nórdico: muito branco, um único verde profundo, tipografia sem serifa precisa e nada que distraia da reserva. É a direção mais rápida de ler e de carregar, pensada para quem decide no celular em segundos.

- **Referências:** cafeterias escandinavas (Tim Wendelboe, Fuglen), interfaces de reserva simples (Resy) e a faixa curta de benefícios do Coffee Lab (benchmark).
- **Grid e ritmo:** 12 colunas simétricas, container estreito (1120px). Seções curtas e regulares. Hero dividido 50/50: texto e formulário-resumo (data, horário e pessoas) à esquerda, foto à direita. Os passos de `como-reservar` ficam em 3 colunas iguais com ícones de linha.
- **Tratamento das imagens:** recortes quadrados e retangulares com raio 12px, sem sobreposição, ligeiramente dessaturadas (filtro aplicado na otimização, não por CSS em tempo real). Imagens menores, com mais espaço em branco.
- **Botões:** pill (raio 999px), verde sólido com texto branco. O secundário tem contorno verde de 1.5px. Foco visível com anel verde de 3px e offset de 2px.
- **Paleta:**
  | Papel | Hex | Contraste |
  |---|---|---|
  | Fundo | `#FAFAF7` | |
  | Superfície alternada | `#FFFFFF` | |
  | Texto principal | `#111111` | 18.88:1 sobre branco |
  | Texto secundário | `#555555` | 7.46:1 sobre branco |
  | Destaque / CTA (verde café-cereja) | `#2F5D50` | branco sobre ele 7.49:1; como texto sobre o fundo 7.17:1 |
  | Linhas | `#E6E4DE` | decorativo |
- **Fontes:** **Manrope** 400/600/700 em tudo. Títulos 700 com tracking −1%. Escala compacta: h1 ~56px no desktop e 34px no mobile.
- **Linguagem de movimento: contida.** Biblioteca **Motion**, só o essencial.
  1. Fade-in de 250ms das seções ao entrar na tela (opacity apenas, sem deslocamento).
  2. Hover dos cards de `cardapio` e `experiencia`: elevação sutil (sombra + translateY −2px), 150ms.
  3. FAQ com acordeão (altura animada por `layout` do Motion, 200ms).
  - **affectUI:** nenhum item animado. Opcional: `form-field-clean`, `checkbox-clean` e `button-clean` como base do formulário, tematizados pelos tokens `--aui-*`.
  - **Vídeo:** não.
  - **Não anima:** hero (nem o H1, para proteger o LCP), imagens, números e ícones. Nada de parallax nem marquee.
- **Imagens sugeridas:** hero-1 `hero-1-pixabay-2847957.jpg` · experiencia-3 `experiencia-3-pixabay-4222025.jpg` (mesa com notebook) · cafe-3 `cafe-3-pixabay-2929825.jpg` · cardapio-2 `cardapio-2-pixabay-2760064.jpg` · localizacao-1 `localizacao-1-pixabay-1836478.jpg`.

---

## Opção 3: Noite de Torra (premium escuro)

**Conceito.** Um bar de café à meia-luz: fundo quase preto, dourado tostado e fotos em luz baixa, em que o vapor e o brilho do espresso são os protagonistas. A cafeteria se posiciona como programa (encontro, degustação, fim de tarde), não só como parada rápida.

- **Referências:** bares de café e coquetelaria (Drop Coffee, Onyx Coffee Lab), cardápios de degustação e a foto de extração com vapor do `hero-1-pixabay-5055060.jpg`.
- **Grid e ritmo:** layout centralizado com seções em "palco": o hero ocupa 100svh com foto em tela cheia e um gradiente escuro para legibilidade. As seções alternam faixas full-bleed de imagem com blocos de texto estreitos (640px). Os 4 itens de `cafe` ficam num carrossel horizontal com snap no mobile e numa grade de 4 colunas no desktop.
- **Tratamento das imagens:** low key, contraste alto, vinheta suave. Sobreposição `#14100E` a 55% sob qualquer texto (o contraste é medido contra a cor da sobreposição). Cantos retos e moldura fina dourada em detalhes.
- **Botões:** retangulares, raio 0, fundo dourado com texto quase preto e letras em caixa alta com tracking +8%. O secundário tem contorno dourado de 1px.
- **Paleta:**
  | Papel | Hex | Contraste |
  |---|---|---|
  | Fundo | `#14100E` | |
  | Texto principal (creme) | `#F3E9DC` | 15.76:1 |
  | Texto secundário | `#B8A99A` | 8.27:1 |
  | Destaque / CTA (dourado tostado) | `#C9A36A` | texto `#14100E` sobre ele 8.04:1; como texto sobre o fundo 8.04:1 |
  | Superfície de cards | `#1F1915` | (creme sobre ela continua > 13:1) |
- **Fontes:** títulos em **Cormorant Garamond** 500/600 (itálico para palavras-chave, ex.: *moído na hora*); texto e botões em **Inter** 400/500. Formulário em Inter com labels sempre visíveis, nunca só placeholder.
- **Linguagem de movimento:** biblioteca **Motion**.
  1. Hero com vídeo curto em loop (6–8s, `muted playsinline autoplay loop` com `poster` = hero-1). O poster é o LCP; o vídeo carrega depois.
  2. Parallax leve nas faixas de imagem full-bleed (`useScroll` + `useTransform`, deslocamento de no máximo 40px).
  3. Títulos de seção em fade + leve "subida da luz" (opacity 0→1, translateY 16px→0, 500ms).
  4. CTA principal com brilho dourado discreto no hover (gradiente em pseudo-elemento, só `opacity`).
  - **affectUI:** `text-reveal` no H2 do `cta-final` ("O café está passando. Sua mesa está esperando."). Só ali.
  - **Vídeo:** **Remotion**: loop de hero gerado a partir de fotos candidatas (ken burns lento + vapor sutil), MP4 e WebM com até 1.5 MB, em `sites/teste-cafe/assets-src/hero-loop/`. Substituir por vídeo real da casa quando o cliente enviar [CONFIRMAR].
  - **Não anima:** formulário, FAQ (só abre e fecha), localização, textos corridos e preços.
- **Imagens sugeridas:** hero-1 `hero-1-pixabay-5055060.jpg` (extração com vapor) · cafe-3 `cafe-3-pixabay-4901917.jpg` · cta-final-1 `cta-final-1-pixabay-2235370.jpg` · experiencia-2 `experiencia-2-pixabay-2562021.jpg` (casal) · depoimentos-1 `depoimentos-1-pixabay-5635015.jpg`.

---

## Opção 4: Moído na Hora (bold / brutalista)

**Conceito.** Tipografia gigante, blocos de cor chapada e bordas grossas: a energia de uma cafeteria de bairro cheia no sábado de manhã. É direta e divertida, fala com a ponta mais jovem do público (25–35) e foge do "terceira onda" genérico que a concorrência local repete.

- **Referências:** pôsteres tipográficos suíços, identidades de cafeterias urbanas (Blank Street, Black Sheep Coffee) e sites neo-brutalistas (Gumroad).
- **Grid e ritmo:** blocos empilhados em grade rígida com bordas de 3px pretas, sem sombras suaves. O H1 ocupa a largura toda ("CAFÉ ESPECIAL, MOÍDO NA HORA."). As seções alternam fundo creme e laranja. O formulário fica dentro de um "cartão-ticket" com borda grossa e sombra dura (6px 6px 0 #1A1A1A).
- **Tratamento das imagens:** recortes com borda preta de 3px, levemente rotacionados (−1.5° / +1.5°) como fotos coladas num mural. Contraste puxado e saturação um pouco maior.
- **Botões:** blocos com borda de 3px, sombra dura que "afunda" no clique (translate 4px e a sombra vai a 0). Principal: laranja com texto preto. Secundário: creme com texto preto.
- **Paleta:**
  | Papel | Hex | Contraste |
  |---|---|---|
  | Fundo (creme) | `#F2E8D5` | |
  | Texto e bordas | `#1A1A1A` | 14.32:1 sobre o creme |
  | Destaque / CTA (laranja) | `#FF5A1F` | texto `#1A1A1A` sobre ele 5.58:1 (**nunca** texto branco sobre esse laranja) |
  | Laranja para texto pequeno sobre claro | `#C2410C` | branco sobre ele 5.18:1 (uso em selos) |
  | Bloco invertido | `#1A1A1A` com texto `#F2E8D5` | 14.32:1 |
- **Fontes:** títulos em **Archivo Black** (caixa alta, tracking −2%); texto em **Space Grotesk** 400/500/700. Escala extrema: h1 ~120px no desktop e 52px no mobile, com quebra controlada.
- **Linguagem de movimento:** biblioteca **anime.js v5** (a direção depende de texto dividido e de SVG).
  1. H1 do hero entra letra a letra com `splitText` + stagger (30ms por letra, 700ms no total), com leve overshoot. É o único texto dividido da página.
  2. Selo circular em SVG ("Reserve em 1 minuto"), com texto num path girando devagar (rotate infinito, 20s). Para com `prefers-reduced-motion`.
  3. Botões: o "afundar" no `:active` é feito em CSS puro, sem lib.
  4. Faixa marquee de palavras entre seções ("moído na hora · torra fresca · brunch · sua mesa garantida"), com termos genéricos e nenhum método ou dado não confirmado.
  - **affectUI:** `logo-marquee` (estilo classic) para a faixa de palavras, se aceitar conteúdo textual; senão, marquee próprio em anime.js. Um item animado por área.
  - **Vídeo:** não. Um GIF para redes (gifenc) com o H1 animado é opcional.
  - **Não anima:** formulário, FAQ, localização e imagens (as rotações são estáticas).
- **Imagens sugeridas:** hero-1 `hero-1-pixabay-2306471.jpg` (café + caderno) · experiencia-1 `experiencia-1-pixabay-2606316.jpg` (grupo à mesa, **tem nome de outro estabelecimento visível na fachada: recortar ou trocar**) · cafe-1 `cafe-1-pixabay-2592338.jpg` · cardapio-1 `cardapio-1-pixabay-3394433.jpg` · formulario-1 `formulario-1-pixabay-598316.jpg`.

---

## Opção 5: Mesa de Domingo (orgânico / acolhedor)

**Conceito.** Tons de terra, oliva e linho, formas arredondadas e pequenas ilustrações de traço, como um caderno de receitas sobre a mesa do brunch. É a direção mais calorosa e familiar, boa para grupos, casais e famílias que querem "um lugar para ficar".

- **Referências:** padarias de fermentação natural e cafés de bairro com jardim, papelaria artesanal, e o tema "ambiente arborizado e aconchegante" das avaliações locais (Café Container, guia PDG Campinas).
- **Grid e ritmo:** fluxo mais solto. Imagens em formas orgânicas (arco no topo, raio 200px 200px 16px 16px), cards com raio 24px e seções separadas por ondas SVG suaves. `experiencia` vira um mosaico de 4 cards com ícones desenhados à mão. `como-reservar` mostra 3 passos ligados por uma linha pontilhada desenhada.
- **Tratamento das imagens:** quentes e luminosas, recortes em arco e círculo, com uma pequena folha ou grão em traço sobreposto em alguns cantos (decorativo, `aria-hidden`).
- **Botões:** raio 16px, marrom-café sólido com texto branco. O secundário é oliva com texto branco. Ícone de WhatsApp em traço dentro do botão secundário.
- **Paleta:**
  | Papel | Hex | Contraste |
  |---|---|---|
  | Fundo (linho) | `#EFE6DA` | |
  | Texto principal | `#3D2B22` | 10.85:1 sobre o linho |
  | Texto secundário | `#7A5A44` | 5.04:1 sobre o linho |
  | CTA principal (café) | `#3D2B22` | branco sobre ele 13.40:1 |
  | CTA secundário / destaque (oliva) | `#4A5A3C` | branco sobre ele 7.45:1; como texto sobre o linho 6.03:1 |
  | Oliva claro (só decoração) | `#5E6B4E` | 4.61:1 sobre o linho, no limite: **não usar em texto pequeno** |
- **Fontes:** títulos em **Young Serif** 400 (serifada suave e arredondada); texto em **Nunito Sans** 400/600/700. Raios e pesos generosos combinam com a tipografia.
- **Linguagem de movimento:** biblioteca **anime.js v5** (depende de traço SVG desenhado).
  1. Ícones de traço (xícara, vapor, folha, calendário) se "desenham" ao entrar na tela (`createDrawable`, 900ms, ease in-out).
  2. A linha pontilhada que liga os 3 passos de `como-reservar` é desenhada conforme a rolagem (`onScroll` sincronizado).
  3. Vapor em SVG sobre a xícara do hero ondula devagar em loop (3 paths, opacity e translateY). Para com `prefers-reduced-motion`.
  4. Cards de `cardapio` com leve inclinação no hover (rotate 1°, 200ms).
  - **affectUI:** nenhum item animado (os ícones desenhados já ocupam as áreas). Opcional: `checkbox` e `form-field` estilo classic, tematizados.
  - **Vídeo:** não. Uma animação Lottie fica descartada para não somar uma segunda biblioteca.
  - **Não anima:** fotos, formulário, FAQ, localização e rodapé.
- **Imagens sugeridas:** hero-1 `hero-1-pixabay-2608864.jpg` · experiencia-2 `experiencia-2-pixabay-2562021.jpg` · cardapio-1 `cardapio-1-pixabay-6562091.jpg` (croissant) · cardapio-2 `cardapio-2-pixabay-1587090.jpg` · localizacao-1 `localizacao-1-pixabay-6919896.jpg` (fachada com plantas).

---

## Quadro comparativo

| | 1 Caderno de Torra | 2 Balcão Claro | 3 Noite de Torra | 4 Moído na Hora | 5 Mesa de Domingo |
|---|---|---|---|---|---|
| Estilo | Editorial | Minimalista | Premium escuro | Bold / brutalista | Orgânico / acolhedor |
| Fundo | Creme | Branco | Quase preto | Creme + laranja | Linho |
| Tipografia | Fraunces + Inter | Manrope | Cormorant + Inter | Archivo Black + Space Grotesk | Young Serif + Nunito Sans |
| Botões | Retos, terracota | Pill, verde | Retos, dourado, caixa alta | Blocos com sombra dura | Arredondados, café/oliva |
| Biblioteca | Motion | Motion (mínimo) | Motion + vídeo Remotion | anime.js | anime.js |
| Intensidade de movimento | Média | **Baixa** | Média-alta | Alta | Média |

---

## Imagens candidatas

Pasta: `sites/teste-cafe/design/assets/candidatas/` (63 arquivos, todos do Pixabay, Pixabay Content License: uso comercial permitido, atribuição não obrigatória mas registrada em `credits.json`).

| Slot | Candidatas | Observação |
|---|---|---|
| hero-1 | 2608864, 2306471, 5055060, 2847957 | Boas. 5055060 (extração com vapor) é a mais forte para a Opção 3. |
| experiencia-1 | 2940553, 2606316, 5972490, 2714970, 6878196, 6843675, 8279448 | Fraco: poucas mostram grupo à mesa. 2606316 tem nome de outro estabelecimento na fachada (recortar ou trocar). 6843675 e 8279448 são selfies na rua (descartar). |
| experiencia-2 | 2562021, 563800, 8342636, 3759005 | 2562021 é o casal. As outras são só xícaras. |
| experiencia-3 | 2583442, 4222025, 4591173, 5705180, 7131604, 9098975, 8575521 | 2583442 e 4222025 servem. 8575521 (praia) e 5705180 (waffles) fogem do tema. |
| cafe-1 | 3767936, 2139592, 2139481, 2592338, 2594770, 2344797, 869203 | 3767936, 2139592 e 2139481 mostram filtro de mão. Não há V60 claro: buscar foto real da casa [CONFIRMAR]. |
| cafe-2 | 1341259, 10434457, 6464307, 7897414 | Boas (7897414 tem canela e anis, menos neutra). |
| cafe-3 | 2929825, 4901917, 5804736, 8208012, 4334647, 206142, 4618043 | 2929825 é a extração. 8208012 é um wallpaper genérico (evitar). |
| cardapio-1 | 6562091, 3394433, 2569257, 3916504 | 3916504 tem tags sem sentido: conferir visualmente antes de usar. |
| cardapio-2 | 2760064, 1587090, 6023991, 3314554 | Boas. |
| depoimentos-1 | 5635015, 1869656, 1915019 | Interiores sem rostos em destaque. |
| formulario-1 | 598316, 3047528, 2538516, 7673539 | **7673539 está marcada como "generated by ai": não usar.** |
| localizacao-1 | 6919896, 1836478, 2562316, 5899078, 4472312 | Provisórias. Substituir pela fachada real [CONFIRMAR]. Conferir letreiros de outras marcas. |
| cta-final-1 | 2235370, 4388065, 7291236 | 7291236 é chá em bule (evitar). 2235370 é a melhor para fundo escuro. |

Pendência para todas as direções: fotos reais da casa (fachada, interior, equipe, cardápio) substituem as de banco assim que o cliente enviar [CONFIRMAR].
