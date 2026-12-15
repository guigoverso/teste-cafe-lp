import images from '../content/images.json'

export type ImageEntry = {
  src: string
  srcset?: string
  sizes?: string
  width: number
  height: number
  alt: string
}

// O images.json é gerado pelo Buscador (contrato em design/handoff.md, seção 6).
// O tipo é aberto (string) para não quebrar o build se slots não usados saírem do arquivo.
const catalogo = images as unknown as Record<string, ImageEntry | undefined>

export type ImgSlot = string

type Props = {
  slot: ImgSlot
  priority?: boolean
  className?: string
  /** Sobrescreve o `sizes` do images.json para este uso. */
  sizes?: string
}

// Placeholder neutro (data: é permitido pela CSP em img-src) enquanto o Buscador não entrega a foto.
function placeholder(width: number, height: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#e4d9ca"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// Os caminhos do images.json são absolutos ("/images/..."). Com base diferente de "/"
// (ex.: GitHub Pages em /teste-cafe-lp/), prefixa cada URL com import.meta.env.BASE_URL.
const BASE = import.meta.env.BASE_URL
const comBase = (url: string) => (url.startsWith('/') && BASE !== '/' ? BASE + url.slice(1) : url)
const srcsetComBase = (srcset: string) =>
  srcset
    .split(',')
    .map((parte) => parte.trim().replace(/^\S+/, (u) => comBase(u)))
    .join(', ')

export function Img({ slot, priority = false, className, sizes }: Props) {
  const img = catalogo[slot]
  if (!img) return null
  const temFoto = typeof img.src === 'string' && img.src.trim() !== ''
  const temSrcset = temFoto && typeof img.srcset === 'string' && img.srcset.trim() !== ''

  return (
    <img
      className={className}
      src={temFoto ? comBase(img.src) : placeholder(img.width, img.height)}
      srcSet={temSrcset ? srcsetComBase(img.srcset!) : undefined}
      sizes={temSrcset ? (sizes ?? img.sizes) : undefined}
      width={img.width}
      height={img.height}
      alt={img.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
