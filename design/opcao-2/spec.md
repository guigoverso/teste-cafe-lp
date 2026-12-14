# Opção 2: Balcão Claro (minimalista, movimento contido): spec

Mockup: `sites/teste-cafe/design/opcao-2/index.html` (abrir por um servidor local para as imagens de `../assets/candidatas/` carregarem). Conferido em 375, 768 e 1440 px, sem rolagem horizontal.

**Conceito.** Um balcão nórdico: muito branco, um único verde profundo, só Manrope, botões pill. A reserva fica no centro desde o hero, que traz um resumo de 3 escolhas (data, horário, pessoas). É a direção mais rápida de ler e de carregar, para quem decide no celular em segundos.

---

## 1. Tokens

### Cores
| Token | Hex | Uso | Contraste (WCAG 2.x) |
|---|---|---|---|
| `--color-bg` | `#FAFAF7` | fundo da página | |
| `--color-surface` | `#FFFFFF` | seções alternadas, cards, campos | |
| `--color-text` | `#111111` | texto principal | 18.88:1 sobre branco |
| `--color-text-2` | `#555555` | texto secundário, legendas, hints | 7.46:1 sobre branco · 7.13:1 sobre `#FAFAF7` · 6.65:1 sobre o tint |
| `--color-accent` | `#2F5D50` | CTA, links, ícones, eyebrows, faixa do CTA final | branco sobre ele 7.49:1 · como texto 7.49:1 sobre branco e 7.17:1 sobre o fundo |
| `--color-accent-hover` | `#244A40` | hover do botão principal | branco sobre ele 9.87:1 |
| `--color-accent-tint` | `#EEF3F1` | selos do hero, fundo de ícones, hover do secundário, caixa lateral do formulário | verde sobre ele 6.68:1 |
| `--color-line` | `#E6E4DE` | divisórias e bordas de cards | decorativo |
| `--color-input-border` | `#8A8780` | borda de campos e checkbox | 3.58:1 sobre branco (≥ 3:1 para componente de UI) |
| `--color-error` | `#B42318` | borda e mensagem de erro | 6.57:1 sobre branco · 6.29:1 sobre o fundo |
| Erro (fundo do alerta) | `#FDF0EF` | caixa de falha de envio | texto `#111` sobre ele > 15:1 |
| Texto claro na faixa verde | `#DCE8E3` | subtítulo do `cta-final` | 5.96:1 sobre `#2F5D50` |
| `--color-confirm-bg` | `#FFF4CC` | **só no mockup**: marcação dos `[CONFIRMAR]` | `#111` sobre ele 17.14:1 |

Regra: um único acento. Nada de segunda cor de destaque; o WhatsApp usa o mesmo verde (sem o verde da marca do WhatsApp).

### Tipografia
- Família única: **Manrope** 400 / 600 / 700. Produção: `@fontsource/manrope` (pesos 400, 600, 700, subset latin). Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`.
- Títulos 700 com `letter-spacing: -0.01em` e `line-height: 1.15`. Texto 400 com `line-height: 1.6`.

| Token | Mobile → desktop | Peso | Uso |
|---|---|---|---|
| `--fs-h1` | 34 → 56 px (`clamp(2.125rem, 1.4rem + 3vw, 3.5rem)`) | 700 | H1 do hero |
| `--fs-h2` | 26 → 36 px (`clamp(1.625rem, 1.3rem + 1.4vw, 2.25rem)`) | 700 | títulos de seção |
| `--fs-h3` | 18 px | 700 | cards, passos, itens |
| `--fs-lead` | 17 → 20 px | 400 | subtítulos de seção e do hero |
| `--fs-body` | 16 px | 400 | corpo; campos de formulário (16 px evita zoom no iOS) |
| `--fs-small` | 14 px | 600 | labels, botões compactos, selos, navegação |
| `--fs-xs` | 13 px | 600 | eyebrow (caixa alta, tracking +0.08em), mensagens de erro, hints |

### Espaçamento (base 4)
`--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 96 px.
- Seção vertical: `--section-y: clamp(56px, 4rem + 3vw, 96px)`.
- Container: `--container: 1120px`, padding lateral 20 px (mobile) e 32 px (≥ 768).
- Gaps de grade: 16 px entre cards, 32–64 px entre colunas de texto e mídia.

### Raios
`--radius-sm` 8 px (campos) · `--radius-md` 12 px (imagens, cards, passos) · `--radius-lg` 20 px (cartão do formulário e resumo do hero) · `--radius-pill` 999 px (botões, selos, tags).

### Sombras (poucas e leves)
- `--shadow-sm`: `0 1px 2px rgba(17,17,17,.06)` (resumo de reserva do hero).
- `--shadow-md`: `0 8px 24px -8px rgba(17,17,17,.14)` (hover dos cards, botão flutuante).
- Anel de foco `--ring`: `0 0 0 2px #FFF, 0 0 0 5px #2F5D50` (3 px de verde com 2 px de offset). Na faixa verde do CTA final, o anel inverte: `0 0 0 2px #2F5D50, 0 0 0 5px #FFF`.

### Ícones
Ícones de linha próprios em SVG, 24 px de viewBox, `stroke-width 1.75`, pontas arredondadas, cor `currentColor` (verde). Em produção: `lucide-react` com o mesmo stroke é aceitável, ou os SVGs do mockup como componentes. Fundo do ícone: quadrado 40 px, raio 10 px, `--color-accent-tint`.

---

## 2. Componentes

### Botões (pill, altura mínima 48 px, padding 12×24, Manrope 600 16 px)
| Estado | Principal | Secundário |
|---|---|---|
| Normal | fundo `#2F5D50`, texto branco | transparente, borda 1.5 px `#2F5D50`, texto verde |
| Hover | fundo `#244A40` (150 ms, só cor) | fundo `#EEF3F1` |
| Focus-visible | anel `--ring` | anel `--ring` |
| Carregando | texto "Enviando...", `aria-busy="true"`, `disabled`, opacidade .75, cursor `progress` | |
| Na faixa verde (`cta-final`) | fundo branco, texto verde; hover `#EEF3F1` | borda e texto brancos; hover fundo `#244A40` |

Variante compacta (header, mensagens de status): altura 40 px, 14 px. Botões com WhatsApp levam o ícone (20 px) à esquerda. Sem `scale` em hover/clique: o movimento é contido.

### Header
Sticky, 64 px, fundo `rgba(250,250,247,.92)` com blur 8 px e fio inferior. Logo (círculo verde com xícara + nome `[CONFIRMAR]`), navegação de 5 âncoras (≥ 1024) e botão compacto "Reservar minha mesa" (≥ 768; no mobile a barra inferior cumpre esse papel).

### Selos do hero
Pill `#EEF3F1`, texto verde 14/600, ícone 16 px. Quebram em linhas no mobile.

### Resumo da reserva (hero)
Cartão branco, borda `--color-line`, raio 20, padding 20, `--shadow-sm`. Título "Sua reserva em 3 escolhas". Campos: Data (date), Horário (select), Pessoas (select, padrão 2). Grade: data em linha inteira + 2 colunas no mobile e 3 colunas (1.3fr 1fr 1fr) a partir de 1024. Botões "Reservar minha mesa" (submit) e "Reservar pelo WhatsApp".
- Comportamento: o submit **não envia nada**; copia data, horário e pessoas para o formulário completo, rola até `#formulario` e põe o foco em "Nome". Em produção: estado compartilhado (contexto ou query string `?data=&horario=&pessoas=`), sem POST.

### Cards (`experiencia`, `cardapio`)
Branco, borda 1 px `--color-line`, raio 12, padding 20. Hover: sombra `--shadow-md` (CSS, 150 ms) + `translateY(-2px)` (Motion, 150 ms). Cards de cardápio: imagem 4:3 no topo, nome + preço na mesma linha (preço 700), descrição em `--color-text-2`, tags pill com borda (`sem glúten`, `sem lactose`, `vegano`), só as confirmadas.

### Lista numerada (`cafe`)
Itens com fio superior, número "01–04" em verde 14/700 numa coluna de 40 px, título h3 e texto secundário.

### Passos (`como-reservar`)
3 colunas iguais (≥ 768), cartão com fundo `#FAFAF7`, borda e raio 12, ícone de linha, rótulo "Passo N" (eyebrow) e texto.

### FAQ (acordeão)
Lista com fios entre itens. Pergunta é um `<button aria-expanded aria-controls>` dentro de `<h3>`, 17/600; ícone "+" num círculo de 28 px que gira 45° (vira "×") e ganha fundo tint quando aberto. Resposta em `role="region"` com `aria-labelledby`, texto secundário até 60ch. Itens começam fechados.

### Campos de formulário
| Estado | Estilo |
|---|---|
| Normal | altura 48, padding 12×14, fundo branco, borda 1.5 px `#8A8780`, raio 8, texto 16 px |
| Hover | borda `#555555` |
| Focus-visible | borda `#2F5D50` + halo `0 0 0 3px rgba(47,93,80,.25)` |
| Erro | borda `#B42318`, halo vermelho no foco, mensagem 13/600 vermelha com ícone de alerta abaixo, `aria-invalid="true"`, ligada por `aria-describedby` |
| Opcional | "(opcional)" em 400 cinza ao lado do label |
| Hint | 13 px `--color-text-2` abaixo do campo |

- Labels sempre visíveis acima do campo (o placeholder só mostra o formato do WhatsApp).
- Select com seta SVG própria; textarea com 104 px de altura mínima.
- Checkbox LGPD: 22 px, borda 1.5 px, raio 6; marcado = fundo verde com check branco; erro = borda vermelha + mensagem.
- Validação: ao sair do campo (blur) quando já preenchido e no envio; no envio, o foco vai para o primeiro campo inválido. Regras do briefing (nome 2–80 letras, WhatsApp 10–11 dígitos com máscara `(XX) XXXXX-XXXX`, e-mail opcional ≤ 120, data entre hoje e +60 dias [CONFIRMAR], horário e pessoas obrigatórios, LGPD obrigatório, honeypot oculto).
- Mensagens de status abaixo do formulário: sucesso (`role="status"`, fundo tint, borda verde) e erro de envio (`role="alert"`, fundo `#FDF0EF`, borda vermelha), as duas com botão de WhatsApp. Textos exatamente como no briefing.

### WhatsApp fixo
- ≥ 768: botão circular 56 px verde no canto inferior direito (24 px das bordas), ícone 28 px, `aria-label="Reservar pelo WhatsApp"`, `--shadow-md`.
- < 768: barra inferior fixa, fundo branco 96%, fio superior, dois botões lado a lado: "Reservar" (principal, `#formulario`) e "WhatsApp" (secundário). Respeita `env(safe-area-inset-bottom)`. O rodapé tem 120 px de padding inferior no mobile para a barra não cobrir conteúdo.

---

## 3. Layout por seção

| id | Mobile (375) | Tablet (768) | Desktop (1440, container 1120) |
|---|---|---|---|
| `hero` | H1 → sub → selos → resumo de reserva → foto 16:10 | 50/50: texto e resumo à esquerda, foto 4:5 à direita | 1.12fr / .88fr, foto 4:5 até 600 px de altura |
| `experiencia` (fundo branco) | 1 foto 16:9 + 2 quadradas; 4 cards empilhados | 3 fotos (2fr 1fr 1fr); cards 2×2 | cards em 4 colunas |
| `cafe` | 2 fotos quadradas lado a lado; lista 01–04 | igual | 5fr / 6fr, fotos sticky (top 96 px) |
| `cardapio` (fundo branco) | 1 coluna | 2 colunas | 4 colunas |
| `como-reservar` | passos empilhados | 3 colunas | 3 colunas |
| `depoimentos` | **fora da página** até haver 3 depoimentos reais autorizados [CONFIRMAR]. Quando entrar: 3 cards brancos (citação, nome/iniciais, fonte), estilo dos cards de `experiencia`, sem animação | | |
| `faq` (fundo branco) | título + botão de WhatsApp, depois a lista | igual | 4fr / 7fr |
| `formulario` | cartão do formulário (1 coluna) → caixa de horários de reserva → WhatsApp; foto oculta | campos em 2 colunas | 7fr / 4fr: formulário + coluna lateral com foto 4:5, caixa tint e WhatsApp |
| `localizacao` (fundo branco) | lista (endereço, horários, estacionamento, acessibilidade) → foto 16:10 → mapa | igual | 5fr / 6fr |
| `cta-final` | faixa verde `#2F5D50`, texto centralizado, botões invertidos | | |
| `rodape` | 1 coluna | 4 colunas (2fr 1fr 1fr 1fr) | igual |

Seções alternam `#FAFAF7` e `#FFFFFF` com fios `#E6E4DE`; nenhuma imagem de fundo e nenhuma sobreposição de texto sobre foto.

---

## 4. Movimento (contido)

Biblioteca: **Motion** (`motion/react` com `LazyMotion` + `domAnimation`, `MotionConfig reducedMotion="user"`). No mockup: `animate`, `inView` e `hover` de `https://cdn.jsdelivr.net/npm/motion/+esm`.

| Elemento | Efeito | Gatilho | Duração / easing | `prefers-reduced-motion` |
|---|---|---|---|---|
| Seções abaixo da dobra (`[data-fade]`) | `opacity` 0 → 1, **sem deslocamento** | in-view, uma vez, 15% visível | 250 ms, easeOut | aparecem já visíveis |
| Cards de `experiencia` e `cardapio` | `translateY` 0 → −2 px (+ sombra em CSS) | hover | 150 ms, easeOut | só a sombra (CSS) |
| Respostas do FAQ | altura 0 → auto + opacity | clique | 200 ms (easeOut abrindo, easeIn fechando) | abre e fecha sem animação |
| Ícone "+" do FAQ | rotate 45° | clique | 200 ms (CSS) | sem transição |

- **Não anima:** hero inteiro (H1, foto, selos e resumo; protege o LCP), imagens, números, ícones, formulário, localização, rodapé e barras fixas. Sem parallax, marquee, stagger, contadores nem text-reveal.
- O fade nunca esconde conteúdo que já está na primeira dobra, e o conteúdo fica visível se o JS falhar.
- Em React, o FAQ usa `AnimatePresence` (modo padrão ou `"wait"`, não `"popLayout"`, por causa da CSP) com `m.div` `initial={{height:0,opacity:0}}` → `animate={{height:"auto",opacity:1}}`. `domAnimation` já basta; não é preciso `domMax`.
- **affectUI:** nenhum item animado. Opcional como base do formulário: `form-field-clean`, `checkbox-clean` e `button-clean`, tematizados pelos tokens `--aui-*` com os valores acima (se adotados, rodar o procedimento de hashes de CSP da ficha).
- **Vídeo/GIF:** nenhum.
- Orçamento: só Motion (`LazyMotion`), bem abaixo de 60 kB gz.

---

## 5. Imagens por slot

Todas de `sites/teste-cafe/design/assets/candidatas/` (Pixabay Content License, registradas em `credits.json`). Tratamento: levemente dessaturadas (no mockup, `filter: saturate(.85)` só para prévia; em produção a dessaturação é aplicada na otimização da imagem, sem filtro CSS), raio 12 px, sem sobreposição.

| Slot | Arquivo | Recorte | Exibição máx. | Carregamento | Observação |
|---|---|---|---|---|---|
| hero-1 | `hero-1-pixabay-2847957.jpg` (1280×853) | 4:5 no desktop/tablet (foco na xícara, à direita); 16:10 no mobile | ~500×600 px | **LCP**: eager, `fetchpriority="high"`, preload | xícara branca + caderno, tons frios que combinam com o branco |
| experiencia-1 | `experiencia-1-pixabay-5972490.jpg` (1280×854) | 16:9 (mobile) / alta (desktop) | ~540 px larg. | lazy | mulher lendo à mesa; cobre "tarde de foco/sem pressa". Ainda falta foto de grupo de amigos (candidatas fracas) |
| experiencia-2 | `experiencia-2-pixabay-2562021.jpg` (853×1280) | 1:1 | ~270 px | lazy | casal à mesa com prensa francesa |
| experiencia-3 | `experiencia-3-pixabay-4222025.jpg` (947×1280) | 1:1 | ~270 px | lazy | caneca e notebook sobre mesa clara (combina com a paleta) |
| cafe-3 | `cafe-3-pixabay-2929825.jpg` (1280×960) | 1:1 | ~230 px | lazy | extração de espresso |
| cafe-1 | `cafe-1-pixabay-3767936.jpg` (1280×958) | 1:1 | ~230 px | lazy | café coado (não é V60 claro: ok porque o texto não nomeia o método) |
| cardapio-1 | `cardapio-1-pixabay-6562091.jpg` (1280×853) | 4:3, recortar no croissant | ~260 px | lazy | **recortar** o pote com rótulo "PURE…" ao fundo |
| cardapio-2 | `cardapio-2-pixabay-1587090.jpg` (1280×853) | 4:3 | ~260 px | lazy | troquei a sugerida em `direcoes.md` (2760064) porque a xícara dela tem logotipo de marca |
| formulario-1 | `formulario-1-pixabay-598316.jpg` (960×1280) | 4:5 | ~330 px | lazy, só ≥ 1024 | cappuccinos com latte art vistos de cima |
| localizacao-1 | `localizacao-1-pixabay-6919896.jpg` (1280×822) | 16:10 | ~600 px | lazy | troquei a sugerida (1836478) porque **mostra a fachada de outra marca de café** (letreiro legível). Provisória até a fachada real [CONFIRMAR] |
| cafe-2, depoimentos-1, cta-final-1 | não usadas | | | | a direção usa menos imagens; o `cta-final` é uma faixa verde lisa |

Pendência: fotos reais da casa (fachada, interior, grupo à mesa, cardápio) substituem as de banco quando o cliente enviar [CONFIRMAR].

---

## 6. Conteúdo e pendências visíveis no mockup
- Todo `[CONFIRMAR: ...]` do briefing aparece realçado em amarelo `#FFF4CC` (só no mockup; em produção sai o realce e fica o dado confirmado).
- Links `wa.me/55` estão sem número [CONFIRMAR: DDD+número]; mensagens prontas como no briefing.
- Horários do select (08:00–11:00) são exemplo; as opções reais saem do horário de funcionamento [CONFIRMAR].
- Mapa: espaço reservado (16:7); em produção, iframe do Google Maps carregado só ao clicar ou ao entrar na tela (CSP e desempenho).
- Mockup de estados do formulário: enviar vazio mostra os erros; preenchido mostra sucesso; nome "erro" mostra a falha de envio.
