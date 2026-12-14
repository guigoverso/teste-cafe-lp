import images from '../content/images.json'

export type ImageEntry = {
  src: string
  srcset?: string
  sizes?: string
  width: number
  height: number
  alt: string
}

const catalogo = images as Record<string, ImageEntry>

export type ImgSlot = keyof typeof images

type Props = {
  slot: ImgSlot
  priority?: boolean
  className?: string
  /** Sobrescreve o `sizes` do images.json para este uso. */
  sizes?: string
}

// Placeholder neutro (data: é permitido pela CSP em img-src) enquanto o Buscador não entrega a foto.
function placeholder(width: number, height: number): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#d9d4cc"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export function Img({ slot, priority = false, className, sizes }: Props) {
  const img = catalogo[slot]
  if (!img) return null
  const temFoto = img.src.trim() !== ''

  return (
    <img
      className={className}
      src={temFoto ? img.src : placeholder(img.width, img.height)}
      srcSet={temFoto && img.srcset ? img.srcset : undefined}
      sizes={temFoto && img.srcset ? (sizes ?? img.sizes) : undefined}
      width={img.width}
      height={img.height}
      alt={img.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
