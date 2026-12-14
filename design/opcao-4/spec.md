# Opção 4: Moído na Hora (bold / brutalista): spec

Mockup: `index.html` (autossuficiente; Google Fonts e anime.js via CDN só no mockup). Conferido em 375, 768 e 1440 px, sem rolagem horizontal.
Conceito: tipografia gigante, blocos chapados creme/laranja/preto, bordas de 3px e sombras duras. É a energia de uma cafeteria cheia no sábado, pensada para a ponta mais jovem do público (25–35).
Todo dado não confirmado aparece como `[CONFIRMAR: ...]` (marcador `.tbc`: fundo `#1A1A1A` e texto creme; nas seções escuras, o inverso).

## 1. Tokens

### Cores
| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `--color-creme` | `#F2E8D5` | Fundo principal, cards, inputs em seção laranja | |
| `--color-tinta` | `#1A1A1A` | Texto, bordas, sombras e seções invertidas | 14.32:1 sobre o creme |
| `--color-laranja` | `#FF5A1F` | Seções alternadas, CTA principal, números, marquee | `#1A1A1A` sobre ele: 5.58:1. **Nunca texto branco ou creme sobre o laranja.** Laranja como texto sobre `#1A1A1A`: 5.58:1 (marquee 1) |
| `--color-laranja-escuro` | `#C2410C` | Tags de dieta ("sem glúten" etc.), ícone "!" de erro, sombra do campo com erro | branco sobre ele: 5.18:1 |
| `--color-branco` | `#FFFFFF` | Fundo dos inputs, texto das tags | `#1A1A1A` sobre branco: 17.4:1 |

Proibido: laranja como texto sobre o creme (≈2.6:1). Texto secundário também é `#1A1A1A`; a hierarquia vem de peso e tamanho, não de cinza.

Ritmo de fundos (de cima para baixo): hero creme → faixa preta → experiencia laranja → cafe creme → cardapio preto → como-reservar laranja → (depoimentos oculta) → faq creme → formulario laranja → localizacao creme → faixa laranja → cta-final preto → rodape preto. Toda seção abre com `border-top: 3px solid #1A1A1A`.

### Tipografia
| Papel | Família | Peso | Tamanho (375 → 1440) | Line-height | Detalhe |
|---|---|---|---|---|---|
| H1 | Archivo Black | 400 (único) | `clamp(2.75rem, 11.4vw, 7.5rem)`: 44 → 88 (768) → 120px | 0.9 | Caixa alta, tracking −0.02em. Linha 2 ("Sua mesa, garantida.") num bloco laranja com borda e sombra |
| H2 | Archivo Black | 400 | `clamp(2.25rem, 6.4vw, 4.5rem)`: 36 → 72 | 0.95 | Caixa alta, −0.02em |
| H2 do cta-final | Archivo Black | 400 | `clamp(2.5rem, 7.6vw, 6.25rem)`: 40 → 100 | 0.95 | |
| H3 | Archivo Black | 400 | `clamp(1.375rem, 2.4vw, 1.875rem)`: 22 → 30 | 1.05 | Caixa alta |
| Números (01–04, 1–3) | Archivo Black | 400 | 48–88 / 72 | 0.8 | Em bloco laranja com borda |
| Marquee | Archivo Black | 400 | `clamp(1.5rem, 3.4vw, 2.75rem)` | 1 | Caixa alta |
| Lead / subtítulo | Space Grotesk | 500 | `clamp(1.125rem, 1.6vw, 1.375rem)` | 1.55 | máx. 46ch |
| Corpo | Space Grotesk | 400 | 17px | 1.55 | |
| Botão, label, etiqueta | Space Grotesk | 700 | 17–19px / 15px / 14px | 1.1–1.3 | Etiqueta: caixa alta, tracking +0.08em |
| Pequeno (ajuda, erro, créditos) | Space Grotesk | 400/700 | 14px | 1.4 | |

Produção: `@fontsource/archivo-black` (400) e `@fontsource/space-grotesk` (400, 500, 700). Nada de Google Fonts. Fallback: `"Arial Black", Impact, sans-serif` e `system-ui`.

Ajuste em relação a `direcoes.md`: o H1 previsto de 52px no mobile não cabe em 375px ("ESPECIAL," e "GARANTIDA." estouram a linha). Ficou 44px em 375px, cresce com a viewport e chega a 120px a partir de ~1050px.

### Espaçamento, raios e sombras
- Escala: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` (`--space-1` … `--space-10`).
- Container: 1280px; gutter `clamp(20px, 4vw, 48px)`. Seções: 96px vertical (cta-final: 128px).
- Raio: **0 em tudo**: botões, cards, inputs e fotos.
- Borda padrão: `3px solid #1A1A1A` (nas seções pretas, borda e sombra creme).
- Sombras duras, sem blur: `--sombra-sm: 4px 4px 0` (botões, FAQ), `--sombra: 6px 6px 0` (cards, fotos, bloco do H1), `--sombra-lg: 10px 10px 0` (cartão-ticket do formulário, lista do café).
- Fotos: borda 3px, sombra 6px, rotação estática de −1.5° ou +1.5° (alternando). Contraste +8% e saturação +15% (no mockup por CSS; **em produção, aplicar na otimização da imagem**, não por `filter`).

## 2. Componentes

### Botões (`.btn`)
- Base: altura mínima 52px (`--lg`: 60px), padding 12×22, borda 3px, raio 0, Space Grotesk 700, `box-shadow: 4px 4px 0 #1A1A1A`.
- **Principal**: fundo laranja, texto `#1A1A1A`. **Secundário** (`--sec`): fundo creme, texto `#1A1A1A`. **Tinta** (`--tinta`): fundo `#1A1A1A`, texto creme (WhatsApp sobre laranja em como-reservar).
- Hover: `translate(-2px,-2px)` e sombra 6px (80ms).
- Active ("afunda"): `translate(4px,4px)` e sombra 0. **CSS puro**, sem biblioteca.
- Focus-visible: `outline 3px solid #1A1A1A`, offset 3px (creme nas seções pretas).
- Carregando (`disabled`, "Enviando..."): listras diagonais laranja, cursor `progress`.
- Ícone do WhatsApp (22px, `currentColor`) à esquerda nos botões de WhatsApp.
- Em seção preta: borda e sombra creme.

### Cards
- `.cartao` (experiencia): creme, borda 3px, sombra 6px, padding 24px, ícone de traço 48×48 num quadrado laranja com borda.
- `.cafe__lista`: um bloco único com sombra 10px; os itens são separados por fios de 3px e trazem o número 01–04 num bloco laranja.
- `.prato` (cardapio, sobre fundo preto): creme com sombra **laranja** de 6px; nome em H3, preço em Archivo Black (`R$ [—]`), tags `#C2410C` com texto branco só quando confirmadas.
- `.passo` (como-reservar): creme sobre laranja, número de 72px.
- `.nota`: borda tracejada de 3px, para avisos e pendências (não vai para produção como está).

### Formulário (cartão-ticket)
- Contêiner: creme, borda 3px, sombra 10px. Cabeçalho "Pedido de reserva / Confirmado pela equipe" com divisória tracejada (efeito de canhoto). O texto deixa claro que é **solicitação**.
- Layout: 1 coluna até 699px e 2 colunas a partir de 700px (Nome, Observações e LGPD ocupam a linha toda). Ao lado (≥1024px) ou abaixo: foto formulario-1, bloco preto de informações e botão de WhatsApp.
- **Input/select/textarea**: fundo branco, borda 3px, raio 0, altura mínima 52px, Space Grotesk 500 16px (evita zoom no iOS). Label sempre visível acima (700, 15px); placeholder só como exemplo.
  - Hover: sombra 4px.
  - Focus: fundo `#FFF8EC`, sombra 4px, `translate(-2px,-2px)` e outline laranja de 3px no `:focus-visible`.
  - Erro: borda **tracejada** com sombra `#C2410C`, mensagem abaixo com ícone "!" (quadrado `#C2410C`, texto branco) e texto `#1A1A1A` 700. Também `aria-invalid="true"` e `aria-describedby` → id da mensagem. O erro não depende só da cor: muda o estilo da borda e tem ícone e texto.
  - Select: seta desenhada em CSS, padding-direito 44px.
- Checkbox LGPD: 28×28, borda 3px; marcado = fundo laranja com check preto.
- Pessoas: opções 1–8 e "Mais de 8", que mostra o aviso "Para grupos maiores, fale pelo WhatsApp" (máximo [CONFIRMAR]).
- Horários: opções de exemplo no mockup (`[CONFIRMAR]`). Data com `min` = hoje e `max` = +60 dias ([CONFIRMAR]).
- Máscara do WhatsApp: `(XX) XXXXX-XXXX`. Contador de 500 caracteres em Observações. Honeypot `site` fora da tela.
- Mensagens de sucesso (bloco laranja) e de erro (bloco creme tracejado), as duas com botão de WhatsApp e `role="status"` / `role="alert"`. No mockup, o envio é simulado; segure Shift ao clicar para ver o erro.

### FAQ
`<details>/<summary>` nativos: borda 3px e sombra 4px; o botão "+"/"−" é um quadrado laranja de 40px. Abre e fecha sem animação.

### Header, WhatsApp fixo e barra mobile
- Header sticky creme, borda inferior de 3px, altura de 72px. Logo `[CONFIRMAR: nome]` num bloco laranja. Menu a partir de 1024px. CTA "Reservar minha mesa" sempre visível.
- ≥768px: botão flutuante de WhatsApp (bloco laranja com sombra dura), no canto inferior direito, com `aria-label="Reservar pelo WhatsApp"`.
- <768px: barra fixa inferior creme com "Reservar" (laranja) e "WhatsApp" (creme); o body ganha `padding-bottom: 76px`.

### Selo SVG ("Reserve em 1 minuto")
Círculo laranja com borda preta, texto em `textPath` (Space Grotesk 700, `#1A1A1A`) e miolo creme com ícone de xícara (fixo). Tem 120–168px e sobrepõe o canto inferior esquerdo da foto do hero. É decorativo (`aria-hidden`), porque a frase já está no texto do hero. Em produção, converter o texto do selo em path, ou garantir que a fonte já esteja carregada antes de exibir.

## 3. Movimento (anime.js v5)

| # | Elemento | Como | Gatilho | Duração / easing | Reduced motion |
|---|---|---|---|---|---|
| 1 | H1 do hero, letra a letra | `splitText(linha, { chars: true })` em cada linha; `animate(chars, { y: ['0.55em','0em'], opacity: [0,1], rotate: ['-6deg','0deg'] })` com `stagger(passo)`, em que `passo = min(30ms, 420 / (n−1))` | load | 280ms por letra, `outBack` (overshoot leve). Entrada total ≈ 700ms | Texto estático, sem split |
| 2 | Selo SVG | `animate('.selo__anel', { rotate: '1turn', duration: 20000, ease: 'linear', loop: true })` (o miolo não gira) | load | 20s por volta, infinito | Parado |
| 3 | Botões "afundar" | CSS `:hover` / `:active` (transform + box-shadow) | hover / clique | 80ms ease-out | Sem transição (estado aplicado direto) |
| 4 | Faixas marquee (2: preta após o hero, laranja antes do cta-final, em sentido inverso) | trilho com o grupo de palavras clonado (clones `aria-hidden`); `animate(trilho, { x: [0, -larguraDoGrupo], loop: true, ease: 'linear' })`. No hover, `anim.speed = 0.3` (imita o **affectUI `logo-marquee`**, estilo classic) | load | ≈22ms por px (velocidade constante) | Faixa estática mostrando o primeiro grupo |

- Ajuste em relação a `direcoes.md`: 30ms por letra × ~42 letras daria 1.3s. O intervalo agora é calculado para a entrada inteira caber em ~700ms, com 30ms como teto.
- Palavras do marquee: "Moído na hora · Torra fresca · Brunch · Sua mesa garantida". São termos genéricos, sem método, pontuação ou origem.
- Acessibilidade do split: o `splitText` do anime.js v5 insere uma cópia visualmente oculta do texto original (`accessible: true`, padrão), e o `<h1>` também tem `aria-label` com a frase inteira.
- Regra "um item animado por área": hero (H1 + selo, em pontos diferentes do bloco), faixas (marquee). O resto **não anima**: formulário, FAQ, localização, imagens (as rotações são estáticas), cards e rodapé.
- Só `transform` e `opacity`, sem CLS. Se a biblioteca não carregar, a página fica no estado final (o JS nunca esconde nada antes de importar a lib).
- Produção (React): `npm i animejs`; imports `animejs` (ou subcaminhos `animejs/animation`, `animejs/text`), tudo dentro de `createScope({ root })` com `scope.revert()` no unmount, e checagem de `matchMedia('(prefers-reduced-motion: reduce)')`. LCP: o H1 começa com opacity 0 por ~700ms. Medir no Lighthouse; se o LCP piorar, iniciar a animação com a primeira linha já visível. Sem vídeo. Opcional: um GIF do H1 para redes sociais (gifenc).

## 4. Layout por seção (ids do briefing)

| Seção | 375 | 768 | 1440 |
|---|---|---|---|
| hero | H1 em 4+2 linhas; sub; 2 CTAs empilhados; selos; foto 3:2 com selo | H1 grande; CTAs lado a lado; foto abaixo | H1 na largura toda; abaixo, grade 5fr/6fr (texto + CTAs + selos \| foto com selo). CTA principal acima da dobra em 1440×900 |
| experiencia | 4 cards empilhados; fotos empilhadas | cards 2×2; foto 1 na largura toda e fotos 2 e 3 lado a lado | cards em 4 colunas; fotos 2fr/1fr/1fr |
| cafe | lista 01–04; nota "Não toma café?"; 3 fotos (1 larga e 2 quadradas) | igual | 7fr lista / 5fr fotos |
| cardapio (preto) | 2 fotos; 6 cards de item `[CONFIRMAR]` | 2 colunas | 3 colunas; fotos 3fr/2fr |
| como-reservar (laranja) | 3 passos empilhados; nota da política; 2 CTAs | igual | 3 colunas |
| depoimentos | **Oculta** até haver depoimentos reais autorizados (o mockup mostra só um aviso tracejado) | | |
| faq | 10 `details` | igual | coluna de até 960px |
| formulario (laranja) | ticket em 1 coluna; foto, informações e WhatsApp abaixo | ticket em 2 colunas | 7fr ticket / 4fr lateral |
| localizacao | dados empilhados (rótulo sobre valor); mapa; foto | dados em 2 colunas (130px + valor) | 1fr / 1fr (dados + CTAs \| mapa + foto) |
| cta-final (preto) | H2 enorme; 2 CTAs; foto | igual | 3fr / 2fr |
| rodape (preto) | empilhado | igual | 2fr / 1fr / 1fr + créditos na largura toda |

## 5. Imagens por slot (candidatas em `../assets/candidatas/`)

| Slot | Arquivo | Proporção no layout | Observação |
|---|---|---|---|
| hero-1 | `hero-1-pixabay-2306471.jpg` (cappuccino em xícara azul + caderno; Engin_Akyurt) | 3:2 | **LCP**: `fetchpriority="high"`, sem lazy |
| experiencia-1 | `experiencia-1-pixabay-2606316.jpg` (grupo à mesa na calçada; StockSnap) | **16:7, ancorada embaixo** | **Recorte obrigatório**: a fachada mostra o letreiro "KLIPPKROOG" e o número do prédio. O 16:7 ancorado embaixo (y ≥ 42% da altura) tira os dois. Em produção, recortar o arquivo de origem, não só por CSS. Se o recorte ficar baixo demais no mobile, trocar por foto real da casa [CONFIRMAR] |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` (casal; StockSnap) | 4:5 | lazy |
| experiencia-3 | `experiencia-3-pixabay-4222025.jpg` (notebook + café; monicore) | 4:5 | lazy |
| cafe-1 | `cafe-1-pixabay-2592338.jpg` (barista com filtrados no balcão; StockSnap) | 16:9 | lazy. Não é V60 claro: foto real da casa [CONFIRMAR] |
| cafe-2 | `cafe-2-pixabay-1341259.jpg` (grãos torrados; 51581) | 1:1 | lazy |
| cafe-3 | `cafe-3-pixabay-2929825.jpg` (extração de espresso; hoho86) | 1:1 | lazy |
| cardapio-1 | `cardapio-1-pixabay-3394433.jpg` (mesa de café da manhã vista de cima; StephanieAlbert) | 3:2 | lazy. Os itens da foto não representam o cardápio real [CONFIRMAR] |
| cardapio-2 | `cardapio-2-pixabay-2760064.jpg` (bolo + café; pixel2013) | 3:2, foco 30% 50% | lazy. O original é muito panorâmico (6000×2321) |
| depoimentos-1 | — | — | Seção oculta |
| formulario-1 | `formulario-1-pixabay-598316.jpg` (dois cappuccinos com latte art, vista de cima; SnapwireSnaps) | 4:5 | lazy |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` (entrada com banco e plantas; Bernhard_Schuermann) | 3:2 | lazy. **Provisória**: tem guirlanda de Natal e não é fachada de café. Substituir pela fachada real [CONFIRMAR] |
| cta-final-1 | `cta-final-1-pixabay-2235370.jpg` (café servido com vapor, fundo escuro; coyot) | 4:3 | lazy |

Todas são do Pixabay (Pixabay Content License, uso comercial permitido), registradas em `../assets/candidatas/credits.json`. O rodapé do mockup cita os autores.

## 6. Pendências específicas desta direção
- Links de WhatsApp, cardápio, Maps, Instagram e política apontam para âncoras `#confirmar-*` até o cliente enviar os dados (`wa.me/55[CONFIRMAR: DDD+número]?text=Ol%C3%A1!%20Quero%20reservar%20uma%20mesa.`).
- A frase do selo, "Reserve em 1 minuto", vem do próprio briefing ("menos de um minuto"); não é dado do cliente.
- Seção `depoimentos` fora até haver depoimentos reais autorizados.
