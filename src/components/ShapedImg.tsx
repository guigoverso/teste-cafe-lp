import { Img } from './Img'
import type { ImgSlot } from './Img'

type Props = {
  slot: ImgSlot
  shape: 'arch' | 'round'
  /** Classe do wrapper (aspect-ratio, largura e posição ficam no CSS da seção). */
  className?: string
  priority?: boolean
}

// Wrapper com a forma (arco ou círculo). O aspect-ratio vai no wrapper para reservar o espaço.
export function ShapedImg({ slot, shape, className, priority }: Props) {
  return (
    <div className={[shape, className ?? ''].filter(Boolean).join(' ')}>
      <Img slot={slot} priority={priority} />
    </div>
  )
}
