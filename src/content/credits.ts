// Créditos das fotos usadas na landing page (gerado a partir de public/images/credits.json).
// Todas são Pixabay Content License: uso comercial permitido, atribuição não obrigatória (mas exibida por cortesia).
// Se entrar alguma foto CC BY / CC BY-SA, `attributionRequired` deve ser true e o rodapé precisa exibi-la.

export type ImageCredit = {
  slot: string
  author: string
  authorUrl: string
  source: string
  pageUrl: string
  license: string
  licenseUrl: string
  attributionRequired: boolean
}

export const imageCredits: ImageCredit[] = [
  { slot: 'hero-1', author: 'Engin_Akyurt', authorUrl: 'https://pixabay.com/users/Engin_Akyurt-3656355/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/coffee-cup-cappuccino-latte-2608864/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'experiencia-1', author: 'alda2', authorUrl: 'https://pixabay.com/users/alda2-669158/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/conversation-restaurant-pair-girls-1077974/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'experiencia-2', author: 'StockSnap', authorUrl: 'https://pixabay.com/users/StockSnap-894430/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/people-woman-man-date-coffee-2562021/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'cafe-1', author: 'Kaffeetastisch', authorUrl: 'https://pixabay.com/users/Kaffeetastisch-9929515/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/filter-coffee-hand-filter-coffee-3767936/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'cafe-2', author: '51581', authorUrl: 'https://pixabay.com/users/51581-51581/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/coffee-beans-coffee-beans-roasting-1341259/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'cardapio-1', author: '9nails', authorUrl: 'https://pixabay.com/users/9nails-20062995/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/croissant-bread-pastry-breakfast-6562091/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'cardapio-2', author: 'katjasv', authorUrl: 'https://pixabay.com/users/katjasv-67498/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/cakes-plum-cake-streusel-cake-1587090/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'formulario-1', author: 'SnapwireSnaps', authorUrl: 'https://pixabay.com/users/SnapwireSnaps-692569/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/coffee-cappuccino-latte-cup-drink-598316/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'localizacao-1', author: 'Bernhard_Schuermann', authorUrl: 'https://pixabay.com/users/Bernhard_Schuermann-20992548/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/bench-facade-garden-ivy-6919896/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
  { slot: 'cta-final-1', author: 'coyot', authorUrl: 'https://pixabay.com/users/coyot-2009089/', source: 'Pixabay', pageUrl: 'https://pixabay.com/photos/coffee-cup-cup-of-coffee-drink-2235370/', license: 'Pixabay Content License', licenseUrl: 'https://pixabay.com/service/license-summary/', attributionRequired: false },
]

/** Fotos cuja licença exige atribuição visível (CC BY / CC BY-SA). Hoje: nenhuma. */
export const requiredAttributions = imageCredits.filter((c) => c.attributionRequired)
