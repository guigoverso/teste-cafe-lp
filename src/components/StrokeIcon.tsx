// Ícones de traço da Opção 5 (paths copiados do mockup design/opcao-5/index.html).
// Sempre decorativos (aria-hidden). Com `draw`, recebem a classe .draw usada por useDrawOnView.

const ICONES = {
  xicara: [
    'M10 20h24v8a12 12 0 0 1-12 12a12 12 0 0 1-12-12z',
    'M34 23h3a5 5 0 0 1 0 10h-4',
    'M6 44h32',
    'M18 8c-2 3 2 5 0 8',
    'M25 6c-2 3 2 5 0 8',
  ],
  grao: ['M24 6c9 0 14 8 14 18s-5 18-14 18S10 34 10 24 15 6 24 6z', 'M24 8c-5 6 5 12 0 16s5 12 0 16'],
  filtro: ['M10 14h28l-8 14H18z', 'M20 28v4h8v-4', 'M12 40h24', 'M24 6v4'],
  calendarioCheck: ['M8 12h32v28H8z', 'M8 20h32', 'M16 6v10', 'M32 6v10', 'M17 30l5 5 9-9'],
  calendario: ['M8 12h32v28H8z', 'M8 20h32', 'M16 6v10', 'M32 6v10', 'M16 28h4', 'M26 28h4', 'M16 34h4'],
  prato: [
    'M24 8a16 16 0 1 1 0 32a16 16 0 1 1 0-32z',
    'M24 18a6 6 0 1 1 0 12a6 6 0 1 1 0-12z',
    'M4 16v16',
    'M44 16v16',
  ],
  coracao: ['M24 40s-14-8-14-18a7 7 0 0 1 14-3a7 7 0 0 1 14 3c0 10-14 18-14 18z'],
  grupo: [
    'M16 20a5 5 0 1 0 0-10a5 5 0 1 0 0 10z',
    'M32 20a5 5 0 1 0 0-10a5 5 0 1 0 0 10z',
    'M6 38c0-7 4-12 10-12s10 5 10 12',
    'M22 38c0-7 4-12 10-12s10 5 10 12',
  ],
  notebook: ['M10 12h28v18H10z', 'M4 36h40l-3 4H7z'],
  chama: ['M24 42c-8 0-13-6-13-13 0-9 9-12 9-22 6 4 9 9 9 14 2-2 3-4 3-7 4 4 5 9 5 14 0 8-5 14-13 14z'],
  relogio: ['M24 6a18 18 0 1 1 0 36a18 18 0 1 1 0-36z', 'M24 14v10l7 5'],
  folha: ['M10 38C10 18 24 8 40 8c0 18-12 30-30 30z', 'M10 38L28 20'],
  mensagemCheck: ['M8 10h32v22H20l-8 8v-8H8z', 'M16 21l5 5 10-10'],
  pin: ['M24 44s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z', 'M24 14a6 6 0 1 1 0 12a6 6 0 1 1 0-12z'],
  estacionamento: ['M8 40V8h32v32z', 'M18 34V14h8a6 6 0 0 1 0 12h-8'],
  acessibilidade: ['M24 6a4 4 0 1 1 0 8a4 4 0 1 1 0-8z', 'M10 18h28', 'M24 18v12l-6 12', 'M24 30l6 12'],
  whatsapp: [
    'M24 6a18 18 0 0 0-15.6 27L6 42l9.3-2.4A18 18 0 1 0 24 6z',
    'M18 16c0 8 6 14 14 14l2-4-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z',
  ],
} as const

export type IconName = keyof typeof ICONES

type Props = {
  name: IconName
  className?: string
  /** Marca o ícone para a animação de "desenhar" o traço. */
  draw?: boolean
}

export function StrokeIcon({ name, className, draw = false }: Props) {
  const cls = ['ico', draw ? 'draw' : '', className ?? ''].filter(Boolean).join(' ')
  return (
    <svg className={cls} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {ICONES[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
