import type { T } from '../lib/i18n.ts'

/* Opening slider. Figures come from content/products.ts (Spanish 500 ml can). */
export type HeroSlide = {
  slug: string
  pill: T
  title: [string, string]
  body: [T, T]
  alt: T
  /** second button: the whole range on the brand slide, the can's own page on the others */
  more: T
  all?: boolean
  vars: Record<'--stage' | '--top' | '--ink' | '--muted' | '--pill' | '--fill' | '--fillInk' | '--line' | '--lineInk' | '--navInk', string>
}
const see: T = { es: 'Ver la lata', en: 'See the can' }

export const HERO: HeroSlide[] = [
  {
    slug: 'original-green', pill: { es: 'Original Green', en: 'Original Green' }, title: ['Unleash', 'The Beast'], all: true,
    body: [
      { es: 'La lata negra de la garra verde, en la calle desde 2002.', en: 'The black can with the green claw, on the street since 2002.' },
      { es: 'Dulce, salada y con 160 mg de cafeína en 500 ml.', en: 'Sweet, salty and 160 mg of caffeine in 500 ml.' },
    ],
    more: { es: 'Explorar bebidas', en: 'Explore the drinks' },
    alt: { es: 'Lata negra de Monster Energy con la garra verde junto a un vaso alto con hielo, entre esquirlas de metal', en: 'Black Monster Energy can with the green claw beside a tall iced glass, among shards of metal' },
    vars: { '--stage': '#000000', '--top': '#0b1300', '--ink': '#eef3e6', '--muted': '#c3cbb8', '--pill': '#95d600', '--fill': '#95d600', '--fillInk': '#0b0d08', '--line': '#95d600', '--lineInk': '#ffffff', '--navInk': '#ffffff' },
  },
  {
    slug: 'ultra-white', pill: { es: 'Sin azúcares', en: 'Zero sugar' }, title: ['Ultra', 'White'], more: see,
    body: [
      { es: 'Cítrica, ligera y fría como el metal de su lata.', en: 'Citrus, light and as cold as the metal of its can.' },
      { es: 'Cero azúcares, 150 mg de cafeína.', en: 'Zero sugar, 150 mg of caffeine.' },
    ],
    alt: { es: 'Lata blanca de Monster Ultra White junto a un vaso alto con hielo, entre cubitos y rodajas de limón', en: 'White Monster Ultra White can beside a tall iced glass, among ice cubes and lemon slices' },
    vars: { '--stage': '#a3abb4', '--top': '#c7d3de', '--ink': '#0a0d10', '--muted': '#1d2429', '--pill': '#1c2328', '--fill': '#0d1013', '--fillInk': '#ffffff', '--line': '#0a0d10', '--lineInk': '#0a0d10', '--navInk': '#0a0d10' },
  },
  {
    slug: 'mango-loco', pill: { es: 'Con zumo', en: 'With juice' }, title: ['Mango', 'Loco'], more: see,
    body: [
      { es: 'Zumo de mango y una lata llena de calaveras y flores.', en: 'Mango juice and a can covered in skulls and flowers.' },
      { es: 'La más vestida de la familia Juiced.', en: 'The best dressed of the Juiced family.' },
    ],
    alt: { es: 'Lata azul de Monster Mango Loco con calaveras y flores junto a un vaso de zumo con hielo, entre trozos de mango', en: 'Blue Monster Mango Loco can with skulls and flowers beside a glass of juice with ice, among pieces of mango' },
    vars: { '--stage': '#a54e0e', '--top': '#cd5c00', '--ink': '#ffffff', '--muted': '#fff0df', '--pill': '#ffffff', '--fill': '#25b4ea', '--fillInk': '#06131a', '--line': '#ffffff', '--lineInk': '#ffffff', '--navInk': '#160800' },
  },
]
