#!/usr/bin/env node
// Gera as imagens finais da LP a partir das fotos escolhidas no handoff (design/handoff.md, seção 6).
//
// Para cada slot: recorta na proporção de exibição, gera WebP nas larguras do srcset (sem ampliar
// além do recorte original) em public/images/<slot>-<largura>.webp, e atualiza:
//   - src/content/images.json   (contrato com o componente Img)
//   - public/images/credits.json (autor, fonte, licença de cada foto usada)
// Também gera public/images/og-hero-1.jpg (1200x630) para Open Graph.
//
// Uso (na pasta do site):  node scripts/optimize-images.mjs
// As fotos de origem ficam em design/assets/ (candidatas do Design e buscas extras do Buscador).

import sharp from 'sharp';
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(root, 'public', 'images');
const QUALITY = 75;

// crop = { left, top, width, height } em pixels da imagem de origem (1280 px no lado maior).
const SLOTS = [
  {
    id: 'hero-1',
    file: 'candidatas/hero-1-pixabay-2608864.jpg',
    crop: { left: 184, top: 0, width: 683, height: 854 }, // 4:5
    widths: [480, 683],
    sizes: '(min-width: 1024px) 500px, (min-width: 768px) 440px, calc(100vw - 40px)',
    alt: 'Xícara de cappuccino com latte art sobre mesa de madeira; ao fundo, uma mão escreve num caderno',
  },
  {
    id: 'experiencia-1',
    file: 'finais/experiencia-1-pixabay-1077974.jpg',
    crop: { left: 309, top: 0, width: 853, height: 853 }, // 1:1, as duas amigas e a mesa
    widths: [300, 600],
    sizes: '(min-width: 1024px) 220px, 46vw',
    alt: 'Duas amigas conversam a uma mesa de madeira junto à janela de uma cafeteria, com bebidas e petiscos',
  },
  {
    id: 'experiencia-2',
    file: 'candidatas/experiencia-2-pixabay-2562021.jpg',
    crop: { left: 0, top: 60, width: 853, height: 1137 }, // 3:4
    widths: [480, 853],
    sizes: '(min-width: 1024px) 470px, (min-width: 600px) 420px, calc(100vw - 40px)',
    alt: 'Casal à mesa perto da janela, com prensa francesa e xícaras de café',
  },
  {
    id: 'cafe-1',
    file: 'candidatas/cafe-1-pixabay-3767936.jpg',
    crop: { left: 257, top: 0, width: 766, height: 958 }, // 4:5 central
    widths: [400, 766],
    sizes: '(min-width: 1024px) 360px, (min-width: 600px) 360px, 82vw',
    alt: 'Água quente sendo despejada num filtro de mão para preparar café coado',
  },
  {
    id: 'cafe-2',
    file: 'candidatas/cafe-2-pixabay-1341259.jpg',
    crop: { left: 213, top: 0, width: 853, height: 853 }, // 1:1 central
    widths: [300, 600],
    sizes: '(min-width: 1024px) 220px, 48vw',
    alt: 'Grãos de café torrados em close',
  },
  {
    id: 'cardapio-1',
    file: 'candidatas/cardapio-1-pixabay-6562091.jpg',
    crop: { left: 150, top: 0, width: 682, height: 853 }, // 4:5, deslocado para manter o croissant inteiro
    widths: [480, 682],
    sizes: '(min-width: 1024px) 470px, (min-width: 600px) 420px, calc(100vw - 40px)',
    alt: 'Café da manhã à mesa, com croissant, framboesas e xícara de café sobre toalha florida',
  },
  {
    id: 'cardapio-2',
    file: 'candidatas/cardapio-2-pixabay-1587090.jpg',
    crop: { left: 290, top: 0, width: 853, height: 853 }, // 1:1, bolo + xícara
    widths: [240, 360],
    sizes: '(min-width: 600px) 120px, 88px',
    alt: 'Fatia de bolo ao lado de uma xícara de café',
  },
  {
    id: 'formulario-1',
    file: 'candidatas/formulario-1-pixabay-598316.jpg',
    crop: { left: 0, top: 40, width: 960, height: 1200 }, // 4:5
    widths: [400, 760],
    sizes: '(min-width: 1024px) 380px, 45vw',
    alt: 'Mãos segurando duas xícaras de cappuccino com latte art, vistas de cima sobre mesa de madeira',
  },
  {
    id: 'localizacao-1',
    file: 'candidatas/localizacao-1-pixabay-6919896.jpg',
    crop: { left: 442, top: 0, width: 616, height: 822 }, // 3:4, banco + plantas
    widths: [320, 616],
    sizes: '(min-width: 1024px) 280px, calc(50vw - 28px)',
    alt: 'Entrada com banco de madeira e muitas plantas junto à parede',
  },
  {
    id: 'cta-final-1',
    file: 'candidatas/cta-final-1-pixabay-2235370.jpg',
    crop: { left: 80, top: 0, width: 853, height: 853 }, // 1:1, fio de café caindo na caneca (sem o rótulo do saco ao lado)
    widths: [300, 600],
    sizes: '(min-width: 768px) 300px, 200px',
    alt: 'Café sendo despejado de uma cafeteira italiana numa caneca, com vapor subindo',
  },
];

const OG = {
  file: 'candidatas/hero-1-pixabay-2608864.jpg',
  crop: { left: 0, top: 160, width: 1280, height: 672 }, // 1200:630, xícara à esquerda do centro
  out: 'og-hero-1.jpg',
};

async function loadCredits() {
  const all = [];
  for (const dir of ['candidatas', 'finais']) {
    try {
      const list = JSON.parse(await readFile(path.join(root, 'design', 'assets', dir, 'credits.json'), 'utf8'));
      for (const c of list) all.push({ ...c, dir });
    } catch { /* pasta sem credits.json */ }
  }
  return all;
}

const kb = n => `${(n / 1024).toFixed(1)} KB`;

async function main() {
  await mkdir(OUT, { recursive: true });
  const imagesPath = path.join(root, 'src', 'content', 'images.json');
  const images = JSON.parse(await readFile(imagesPath, 'utf8'));
  const credits = await loadCredits();
  const usedCredits = [];

  for (const s of SLOTS) {
    const srcPath = path.join(root, 'design', 'assets', s.file);
    const { width: srcW, height: srcH } = await sharp(srcPath).metadata();
    const c = s.crop;
    if (c.left + c.width > srcW || c.top + c.height > srcH) throw new Error(`${s.id}: recorte fora da imagem (${srcW}x${srcH})`);

    const ratio = c.height / c.width;
    const widths = [...new Set(s.widths.map(w => Math.min(w, c.width)))].sort((a, b) => a - b); // nunca amplia
    const made = [];
    for (const w of widths) {
      const h = Math.round(w * ratio);
      const name = `${s.id}-${w}.webp`;
      await sharp(srcPath)
        .extract(c)
        .resize(w, h, { fit: 'cover' })
        .webp({ quality: QUALITY, effort: 6 })
        .toFile(path.join(OUT, name));
      const { size } = await stat(path.join(OUT, name));
      made.push({ w, h, name, size });
      console.log(`${name.padEnd(26)} ${w}x${h}  ${kb(size)}`);
    }
    const big = made[made.length - 1];
    images[s.id] = {
      src: `/images/${big.name}`,
      srcset: made.map(m => `/images/${m.name} ${m.w}w`).join(', '),
      sizes: s.sizes,
      width: big.w,
      height: big.h,
      alt: s.alt,
    };

    const base = path.basename(s.file);
    const meta = credits.find(x => x.file === base);
    if (!meta) throw new Error(`${s.id}: sem metadados de licença para ${base}`);
    usedCredits.push({
      slot: s.id,
      files: made.map(m => `/images/${m.name}`),
      source: meta.source,
      id: meta.id,
      author: meta.author,
      authorUrl: meta.authorUrl,
      pageUrl: meta.pageUrl,
      license: meta.license,
      licenseUrl: meta.licenseUrl,
      attributionRequired: meta.attributionRequired,
      attribution: meta.attribution,
    });
  }

  // Open Graph
  const ogPath = path.join(OUT, OG.out);
  await sharp(path.join(root, 'design', 'assets', OG.file))
    .extract(OG.crop)
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(ogPath);
  console.log(`${OG.out.padEnd(26)} 1200x630  ${kb((await stat(ogPath)).size)}`);
  usedCredits.find(c => c.slot === 'hero-1').files.push(`/images/${OG.out}`);

  await writeFile(imagesPath, JSON.stringify(images, null, 2) + '\n');
  await writeFile(path.join(OUT, 'credits.json'), JSON.stringify(usedCredits, null, 2) + '\n');
  console.log(`\nimages.json e public/images/credits.json atualizados (${usedCredits.length} fotos).`);
}

main().catch(e => { console.error(e); process.exit(1); });
