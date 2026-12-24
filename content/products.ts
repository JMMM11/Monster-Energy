import type { T } from '../lib/i18n.ts'

/* Every figure below was read on the page given in `source` (24 Dec 2026). Markets are never mixed:
   a Spanish 500 ml can and a US 16 fl oz can are two different facts. Missing data stays missing. */

export const FAMILIES = {
  monster: { es: 'Monster Energy', en: 'Monster Energy' },
  ultra: { es: 'Monster Ultra', en: 'Monster Ultra' },
  juiced: { es: 'Juiced y Punch', en: 'Juice and Punch' },
  java: { es: 'Java Monster', en: 'Java Monster' },
  rehab: { es: 'Rehab Monster', en: 'Rehab Monster' },
} satisfies Record<string, T>
export type Family = keyof typeof FAMILIES

export const TASTES = {
  classic: { es: 'Clásico', en: 'Classic' },
  citrus: { es: 'Cítrico', en: 'Citrus' },
  tropical: { es: 'Tropical', en: 'Tropical' },
  berry: { es: 'Frutos rojos', en: 'Berry' },
  coffee: { es: 'Café', en: 'Coffee' },
  tea: { es: 'Té', en: 'Tea' },
} satisfies Record<string, T>
export type Taste = keyof typeof TASTES

export const HUES = {
  green: { es: 'Verde', en: 'Green', css: '#7cc21a' },
  black: { es: 'Negro', en: 'Black', css: '#161814' },
  white: { es: 'Blanco', en: 'White', css: '#dfe4e8' },
  blue: { es: 'Azul', en: 'Blue', css: '#1897d6' },
  orange: { es: 'Naranja', en: 'Orange', css: '#e8761c' },
  red: { es: 'Rojo', en: 'Red', css: '#d2333a' },
  pink: { es: 'Rosa', en: 'Pink', css: '#dfa6bf' },
  gold: { es: 'Dorado', en: 'Gold', css: '#d9a531' },
  violet: { es: 'Violeta', en: 'Violet', css: '#7b4fc0' },
} satisfies Record<string, T & { css: string }>
export type Hue = keyof typeof HUES

/** Nutrition as printed for one market and one pack. `per` says what the figures refer to. */
export type Facts = {
  market: 'ES' | 'US'
  can: string
  per: T
  kcal?: number; fat?: number; saturated?: number; carbs?: number; sugars?: number; protein?: number; sodium?: number; caffeine?: number
  source: string
}

export type Stage = {
  /** colour of the wall behind the can, measured on the render: flat areas and picture meet without a seam */
  stage: string
  /** colour of the floor in front of it, where the picture ends */
  floor: string
  ink: string; muted: string
  /** call to action and highlights */
  accent: string; accentInk: string
  /** tone for figures on black, when neither the wall nor the accent does the job */
  hot?: string
  /** true when the header and text over the stage must be dark */
  light?: boolean
}

export type Layout = 'left' | 'right' | 'center' | 'tilt'

export type Product = {
  slug: string
  name: string
  /** two headline lines */
  title: [string, string]
  family: Family
  tastes: Taste[]
  hue: Hue
  sugarFree: boolean
  /** flavour profile, worded from the official page */
  flavour: T
  description: T
  /** what the set around the can is made of, and why */
  set: T
  stage: Stage
  /** composition of the product page opening */
  layout: Layout
  /** false when no freely licensed photograph of the can was found */
  photo: boolean
  sizes: string[]
  facts: Facts[]
  ingredients?: T
  source: string
}

const ES = 'https://www.monsterenergy.com/es-es/energy-drinks/'
const US = 'https://www.monsterenergy.com/en-us/energy-drinks/'
const FDC = (id: number) => `https://fdc.nal.usda.gov/food-details/${id}/nutrients`
const CAN_US: T = { es: 'por lata de 473 ml', en: 'per 473 ml can' }
const CAN_ES: T = { es: 'por lata de 500 ml', en: 'per 500 ml can' }
const PER_240: T = { es: 'por ración de 240 ml', en: 'per 240 ml serving' }
const es = (path: string, caffeine: number, sugars: number): Facts => ({ market: 'ES', can: '500 ml', per: CAN_ES, caffeine, sugars, source: ES + path })

const dark = (stage: string, floor: string, accent: string, accentInk = '#0b0d08'): Stage => ({ stage, floor, ink: '#f3f5ee', muted: '#c3c9b8', accent, accentInk })
const light = (stage: string, floor: string, accent: string, accentInk = '#ffffff', ink = '#0d0f0c', muted = '#23271f'): Stage => ({ stage, floor, ink, muted, accent, accentInk, light: true })

export const PRODUCTS: Product[] = [
  {
    slug: 'original-green', name: 'Original Green', title: ['Original', 'Green'], family: 'monster', tastes: ['classic'], hue: 'black', sugarFree: false,
    flavour: { es: 'Dulce y salado', en: 'Sweet and salty' },
    description: {
      es: 'La lata negra con la garra verde. Salió el 18 de abril de 2002 en California y sigue siendo la primera de la lista de favoritos en España.',
      en: 'The black can with the green claw. It came out on 18 April 2002 in California and still tops the fan favourites list in Spain.',
    },
    set: { es: 'Hormigón oscuro, hielo y tiras de aluminio cortadas de lata.', en: 'Dark concrete, ice and strips of aluminium cut from a can.' },
    stage: dark('#1f3400', '#0c1800', '#95d600'), layout: 'left', photo: true, sizes: ['500 ml (ES)', '12, 16, 19.2 y 24 fl oz (US)'],
    facts: [
      es('monster-energy/original-green/', 160, 55),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 230, fat: 0, carbs: 58, sugars: 54, protein: 0, sodium: 370, caffeine: 160, source: FDC(2568239) },
    ],
    ingredients: { es: 'Agua carbonatada, azúcar, glucosa, ácido cítrico, aromas, taurina, extracto de ginseng, L-carnitina, cafeína, vitaminas B2, B3, B6 y B12.', en: 'Carbonated water, sugar, glucose, citric acid, natural flavours, taurine, panax ginseng extract, L-carnitine L-tartrate, caffeine, vitamins B2, B3, B6 and B12.' },
    source: ES + 'monster-energy/original-green/',
  },
  {
    slug: 'ultra-white', name: 'Ultra White', title: ['Ultra', 'White'], family: 'ultra', tastes: ['citrus'], hue: 'white', sugarFree: true,
    flavour: { es: 'Toques cítricos', en: 'Light refreshing citrus' },
    description: {
      es: 'La blanca. Cítrica, ligera y con cero azúcares. En Estados Unidos la piden como «White Monster».',
      en: 'The white one. Citrus, light and zero sugar. In the United States people just ask for the “White Monster”.',
    },
    set: { es: 'Hielo tallado sobre un fondo casi blanco, frío como el metal de la lata.', en: 'Cut ice on an almost white set, as cold as the metal of the can.' },
    stage: light('#d7e6f6', '#ccd9e6', '#0d1013'), layout: 'right', photo: true, sizes: ['500 ml (ES)', '16 fl oz (US)'],
    facts: [
      es('monster-ultra/zero-ultra-white/', 150, 0),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, fat: 0, carbs: 6, sugars: 0, protein: 0, sodium: 370, caffeine: 150, source: FDC(2597762) },
    ],
    ingredients: { es: 'Agua carbonatada, ácido cítrico, eritritol, taurina, aromas, L-carnitina, cafeína, sucralosa, acesulfamo potásico, vitaminas B3, B5, B6 y B12.', en: 'Carbonated water, citric acid, erythritol, taurine, natural and artificial flavours, L-carnitine L-tartrate, caffeine, sucralose, acesulfame potassium, vitamins B3, B5, B6 and B12.' },
    source: ES + 'monster-ultra/zero-ultra-white/',
  },
  {
    slug: 'mango-loco', name: 'Mango Loco', title: ['Mango', 'Loco'], family: 'juiced', tastes: ['tropical'], hue: 'blue', sugarFree: false,
    flavour: { es: 'Zumo de mango', en: 'Mango juice' },
    description: {
      es: 'Una lata azul llena de esqueletos y flores, con zumo de mango dentro. La más vestida de la familia Juiced.',
      en: 'A blue can covered in skeletons and flowers, with mango juice inside. The best dressed of the Juice family.',
    },
    set: { es: 'Mango en dados y pétalos de cempasúchil, la flor del Día de Muertos.', en: 'Diced mango and marigold petals, the Day of the Dead flower.' },
    stage: light('#e55f0a', '#d55c00', '#0a2433', '#ffffff', '#160800', '#241002'), layout: 'tilt', photo: true, sizes: ['500 ml (ES)', '16 fl oz (US)'],
    facts: [
      es('juiced-monster/mango-loco/', 160, 56),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 240, fat: 0, carbs: 60, sugars: 55, protein: 0, sodium: 80, caffeine: 150, source: FDC(2568238) },
    ],
    ingredients: { es: 'Agua carbonatada, azúcar, zumo de mango, puré de guayaba, zumos de uva blanca, manzana, piña y naranja, taurina, cafeína, vitaminas B2, B3, B6 y B12.', en: 'Carbonated water, sugar, mango juice, guava purée, white grape, apple, pineapple and orange juice concentrates, taurine, caffeine, vitamins B2, B3, B6 and B12.' },
    source: ES + 'juiced-monster/mango-loco/',
  },
  {
    slug: 'pipeline-punch', name: 'Pipeline Punch', title: ['Pipeline', 'Punch'], family: 'juiced', tastes: ['tropical'], hue: 'pink', sugarFree: false,
    flavour: { es: 'Fruta de la pasión, naranja y guayaba', en: 'Passion fruit, orange and guava' },
    description: {
      es: 'Ponche hawaiano con el nombre de la ola más famosa de Oahu. Está en el catálogo de Estados Unidos, no en el de España.',
      en: 'Hawaiian punch named after the most famous wave on Oahu. It is in the US range, not in the Spanish one.',
    },
    set: { es: 'Atardecer de Oahu: una naranja, lichis y hojas de helecho a contraluz.', en: 'An Oahu sunset: an orange, lychees and fern leaves against the light.' },
    stage: light('#ee4c36', '#c93f29', '#3b0d12', '#ffffff', '#160302', '#240504'), layout: 'center', photo: true, sizes: ['16 fl oz (US)'],
    facts: [{ market: 'US', can: '16 fl oz', per: CAN_US, kcal: 190, fat: 0, carbs: 48, sugars: 46, protein: 0, sodium: 80, caffeine: 160, source: FDC(2568230) }],
    ingredients: { es: 'Agua carbonatada, azúcar, glucosa, zumos de manzana, naranja, piña y maracuyá, puré de guayaba, taurina, cafeína, L-carnitina, vitaminas B3, B6 y B12.', en: 'Carbonated water, sugar, glucose, apple, orange, pineapple and passion fruit juice concentrates, guava purée, taurine, caffeine, L-carnitine L-tartrate, vitamins B3, B6 and B12.' },
    source: US + 'juice-monster/pipeline-punch/',
  },
  {
    slug: 'ultra-paradise', name: 'Ultra Paradise', title: ['Ultra', 'Paradise'], family: 'ultra', tastes: ['citrus', 'tropical'], hue: 'green', sugarFree: true,
    flavour: { es: 'Kiwi y lima con un toque de pepino', en: 'Kiwi and lime with a hint of cucumber' },
    description: {
      es: 'La verde clara. Kiwi, lima y un punto de pepino, sin azúcares. No la confundas con la Original: aquí la garra es de plata.',
      en: 'The light green one. Kiwi, lime and a touch of cucumber, zero sugar. Not to be mixed up with the Original: here the claw is silver.',
    },
    set: { es: 'Kiwis, limas y helechos, los sabores que declara la lata y su selva.', en: 'Kiwis, limes and ferns: the flavours the can declares, and their jungle.' },
    stage: dark('#1f4401', '#132401', '#b8f05a'), layout: 'left', photo: true, sizes: ['500 ml (ES)', '16 fl oz (US)'],
    facts: [
      es('monster-ultra/zero-ultra-paradise/', 150, 0),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, fat: 0, carbs: 3, sugars: 0, protein: 0, sodium: 310, source: FDC(2597756) },
    ],
    source: ES + 'monster-ultra/zero-ultra-paradise/',
  },
  {
    slug: 'ultra-gold', name: 'Ultra Gold', title: ['Ultra', 'Gold'], family: 'ultra', tastes: ['tropical'], hue: 'gold', sugarFree: true,
    flavour: { es: 'Piña refrescante', en: 'Refreshing pineapple' },
    description: {
      es: 'Piña sin azúcares en una lata que parece lingote.',
      en: 'Zero sugar pineapple in a can that looks like a gold bar.',
    },
    set: { es: 'Bolas y tiras de latón pulido, como el metal de la lata.', en: 'Balls and strips of polished brass, like the metal of the can.' },
    stage: dark('#422901', '#33250c', '#e8b53a'), layout: 'right', photo: true, sizes: ['500 ml (ES)', '16 fl oz (US)'],
    facts: [
      es('monster-ultra/zero-ultra-gold/', 150, 0),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, fat: 0, carbs: 5, sugars: 0, protein: 0, sodium: 200, source: FDC(2597758) },
    ],
    source: ES + 'monster-ultra/zero-ultra-gold/',
  },
  {
    slug: 'ultra-red', name: 'Ultra Red', title: ['Ultra', 'Red'], family: 'ultra', tastes: ['berry'], hue: 'red', sugarFree: true,
    flavour: { es: 'Mezcla de frutos rojos', en: 'Crisp mixed berry' },
    description: {
      es: 'Frutos rojos, cero azúcares y el color de una luz de freno.',
      en: 'Mixed berries, zero sugar and the colour of a brake light.',
    },
    set: { es: 'Metal al rojo y chispas que salen disparadas de lado, como en una caída.', en: 'Red hot metal and sparks flying sideways, like in a crash.' },
    stage: dark('#440202', '#2c0400', '#ff5a5f', '#1c0306'), layout: 'tilt', photo: true, sizes: ['500 ml (ES)', '16 fl oz (US)'],
    facts: [
      es('monster-ultra/zero-ultra-red/', 150, 0),
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, sugars: 0, caffeine: 140, source: US + 'zero-sugar/ultra-red/' },
    ],
    source: ES + 'monster-ultra/zero-ultra-red/',
  },
  {
    slug: 'java-mean-bean', name: 'Java Mean Bean', title: ['Java', 'Mean Bean'], family: 'java', tastes: ['coffee'], hue: 'gold', sugarFree: false,
    flavour: { es: 'Café con nata y vainilla', en: 'Coffee and cream with vanilla bean' },
    description: {
      es: 'Café de verdad con nata y vainilla, y 8 g de proteína por envase de 15 fl oz.',
      en: 'Real coffee with cream and vanilla, and 8 g of protein per 15 fl oz pack.',
    },
    set: { es: 'Granos de café tostado cayendo delante de la lata, casi a oscuras.', en: 'Roasted coffee beans falling around the can, almost in the dark.' },
    stage: dark('#331a01', '#1c0d01', '#e0c08a'), layout: 'center', photo: true, sizes: ['11 y 15 fl oz (US)'],
    facts: [
      { market: 'US', can: '15 fl oz', per: { es: 'por envase de 444 ml', en: 'per 444 ml pack' }, kcal: 220, protein: 8, caffeine: 200, source: US + 'java-monster/mean-bean/' },
      { market: 'US', can: '15 fl oz', per: PER_240, kcal: 120, fat: 2, saturated: 1, carbs: 19, sugars: 19, protein: 5, sodium: 240, source: FDC(2531218) },
    ],
    ingredients: { es: 'Café, leche desnatada condensada, azúcar, nata, glucosa, taurina, aromas, extracto de ginseng, cafeína, vitaminas B2, B3, B6 y B12. Contiene leche.', en: 'Brewed coffee, condensed skim milk, sugar, heavy cream, glucose, taurine, natural flavours, panax ginseng extract, caffeine, vitamins B2, B3, B6 and B12. Contains milk.' },
    source: US + 'java-monster/mean-bean/',
  },
  {
    slug: 'ultra-watermelon', name: 'Ultra Watermelon', title: ['Ultra', 'Watermelon'], family: 'ultra', tastes: ['tropical'], hue: 'red', sugarFree: true,
    flavour: { es: 'Sandía refrescante', en: 'Refreshing watermelon' },
    description: { es: 'Sandía de agosto, cero azúcares.', en: 'August watermelon, zero sugar.' },
    set: { es: 'Dados de sandía y hielo sobre el mismo rojo.', en: 'Diced watermelon and ice on the same red.' },
    stage: { stage: '#d21a08', floor: '#b51708', ink: '#ffffff', muted: '#fff0ed', accent: '#ffffff', accentInk: '#7a0d03', hot: '#ff5443' }, layout: 'left', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('monster-ultra/zero-ultra-watermelon/', 150, 0)], source: ES + 'monster-ultra/zero-ultra-watermelon/',
  },
  {
    slug: 'ultra-fiesta-mango', name: 'Ultra Fiesta Mango', title: ['Ultra', 'Fiesta'], family: 'ultra', tastes: ['tropical'], hue: 'green', sugarFree: true,
    flavour: { es: 'Mango', en: 'Mango' },
    description: { es: 'El mango de la familia Ultra: el mismo sabor que Mango Loco, pero sin azúcares.', en: 'The Ultra take on mango: same fruit as Mango Loco, zero sugar.' },
    set: { es: 'Mango en dados y pétalos naranjas sobre verde agua.', en: 'Diced mango and orange petals on sea green.' },
    stage: dark('#015a4a', '#0a3026', '#ffb03a'), layout: 'right', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('monster-ultra/zero-ultra-fiesta-mango/', 150, 0)], source: ES + 'monster-ultra/zero-ultra-fiesta-mango/',
  },
  {
    slug: 'ultra-strawberry-dreams', name: 'Ultra Strawberry Dreams', title: ['Strawberry', 'Dreams'], family: 'ultra', tastes: ['berry'], hue: 'pink', sugarFree: true,
    flavour: { es: 'Fresa dulce y ácida a la vez', en: 'Strawberry, sweet and sour at once' },
    description: { es: 'Fresas, nubes y arcoíris en una lata rosa. Dulce y ácida, sin azúcares.', en: 'Strawberries, clouds and rainbows on a pink can. Sweet and sour, zero sugar.' },
    set: { es: 'Bolas de acero rosadas y hielo, como el sueño dibujado en la lata.', en: 'Pink-lit steel balls and ice, like the dream drawn on the can.' },
    stage: light('#ef95ba', '#e18eb0', '#4a1030', '#ffffff', '#1e0713', '#311021'), layout: 'center', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('monster-ultra/ultra-strawberry-dreams/', 150, 0)], source: ES + 'monster-ultra/ultra-strawberry-dreams/',
  },
  {
    slug: 'khaotic', name: 'Khaotic', title: ['Khaotic', 'Juiced'], family: 'juiced', tastes: ['citrus', 'tropical'], hue: 'orange', sugarFree: false,
    flavour: { es: 'Naranja cítrica', en: 'Citrus orange' },
    description: { es: 'Naranja con zumo y 39 g de azúcares, por debajo de Mango Loco (56 g) y Monarch (52 g).', en: 'Orange with juice and 39 g of sugars, below Mango Loco (56 g) and Monarch (52 g).' },
    set: { es: 'Naranjas enteras y hielo sobre naranja quemado.', en: 'Whole oranges and ice on burnt orange.' },
    stage: dark('#601f00', '#3f1600', '#ff9a3d'), layout: 'left', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('juiced-monster/khaotic/', 160, 39)], source: ES + 'juiced-monster/khaotic/',
  },
  {
    slug: 'monarch', name: 'Monarch', title: ['Monarch', 'Juiced'], family: 'juiced', tastes: ['tropical'], hue: 'orange', sugarFree: false,
    flavour: { es: 'Zumo con melocotón y nectarina', en: 'Juice with peach and nectarine' },
    description: { es: 'Melocotón y nectarina bajo un enjambre de mariposas monarca.', en: 'Peach and nectarine under a swarm of monarch butterflies.' },
    set: { es: 'Pétalos naranjas en el aire, a la altura de las mariposas de la lata.', en: 'Orange petals in the air, level with the butterflies on the can.' },
    stage: dark('#551900', '#371706', '#f59a5c'), layout: 'right', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('juiced-monster/monarch/', 160, 52)], source: ES + 'juiced-monster/monarch/',
  },
  {
    slug: 'pacific-punch', name: 'Pacific Punch', title: ['Pacific', 'Punch'], family: 'juiced', tastes: ['tropical', 'berry'], hue: 'gold', sugarFree: false,
    flavour: { es: 'Ponche de frutas clásico', en: 'Classic fruit punch' },
    description: { es: 'Ponche de frutas con dibujo de tatuaje clásico: una pin-up y una ola enorme. Solo consta en el catálogo de Estados Unidos.', en: 'Fruit punch dressed in old school tattoos: a pin-up and a huge wave. Listed in the US range only.' },
    set: { es: 'Granadas y hielo sobre el color de la lona de un barco.', en: 'Pomegranates and ice on the colour of sailcloth.' },
    stage: light('#c39d5a', '#b08f55', '#6d1414', '#ffffff', '#140d03', '#261a08'), layout: 'tilt', photo: true, sizes: ['16 fl oz (US)'],
    facts: [{ market: 'US', can: '16 fl oz', per: CAN_US, kcal: 210, caffeine: 160, source: US + 'juice-monster/pacific-punch/' }], source: US + 'juice-monster/pacific-punch/',
  },
  {
    slug: 'reserve-white-pineapple', name: 'Reserve White Pineapple', title: ['White', 'Pineapple'], family: 'monster', tastes: ['tropical'], hue: 'black', sugarFree: false,
    flavour: { es: 'Monster Energy con piña blanca', en: 'Monster Energy with white pineapple' },
    description: { es: 'La mezcla clásica con piña blanca Sugarloaf y 30 g de azúcares.', en: 'The classic blend with white Sugarloaf pineapple and 30 g of sugars.' },
    set: { es: 'Hielo bajo una luz amarilla, sobre negro.', en: 'Ice under yellow light, on black.' },
    stage: dark('#312b00', '#161400', '#d9d24a'), layout: 'left', photo: true, sizes: ['500 ml (ES)'],
    facts: [es('monster-energy/reserve-white-pineapple/', 160, 30)], source: ES + 'monster-energy/reserve-white-pineapple/',
  },
  {
    slug: 'rehab-tea-lemonade', name: 'Rehab Tea + Lemonade', title: ['Rehab', 'Tea + Lemon'], family: 'rehab', tastes: ['tea', 'citrus'], hue: 'gold', sugarFree: false,
    flavour: { es: 'Té y limonada', en: 'Brewed tea and lemonade' },
    description: {
      es: 'Té frío con limonada, sin gas. La ficha española se contradice: da 160 mg de cafeína en la tabla y 150 mg en el texto; aquí va la de la tabla.',
      en: 'Iced tea with lemonade, no bubbles. The Spanish page contradicts itself: 160 mg of caffeine in the table and 150 mg in the text; the table figure is used here.',
    },
    set: { es: 'Limones y hielo sobre amarillo de avispa.', en: 'Lemons and ice on wasp yellow.' },
    stage: light('#da9d01', '#ad8318', '#17140a', '#ffffff', '#151002', '#241c04'), layout: 'right', photo: true, sizes: ['500 ml (ES)', '15.5 y 18.6 fl oz (US)'],
    facts: [
      es('rehab-monster/iced-tea-lemonade/', 160, 11),
      { market: 'US', can: '15.5 fl oz', per: { es: 'por lata de 458 ml', en: 'per 458 ml can' }, kcal: 25, sodium: 230, caffeine: 160, source: US + 'rehab-monster/tea-lemonade/' },
    ],
    source: ES + 'rehab-monster/iced-tea-lemonade/',
  },
  {
    slug: 'nitro-super-dry', name: 'Nitro Super Dry', title: ['Nitro', 'Super Dry'], family: 'monster', tastes: ['citrus'], hue: 'green', sugarFree: false,
    flavour: { es: 'Cítrico, seco y de burbuja fina', en: 'Citrus with a light, dry, champagne-like texture' },
    description: { es: 'La mezcla de siempre cargada con nitrógeno: burbuja más fina y final seco. Catálogo de Estados Unidos.', en: 'The usual blend charged with nitrogen: finer bubbles and a dry finish. US range.' },
    set: { es: 'Bolas de acero suspendidas, como burbujas de nitrógeno.', en: 'Hanging steel balls, like nitrogen bubbles.' },
    stage: dark('#294300', '#172800', '#c4e639'), layout: 'center', photo: true, sizes: ['16 fl oz (US)'],
    facts: [{ market: 'US', can: '16 fl oz', per: CAN_US, kcal: 220, caffeine: 160, source: US + 'monster-energy/nitro-super-dry/' }], source: US + 'monster-energy/nitro-super-dry/',
  },
  {
    slug: 'ultra-blue', name: 'Ultra Blue', title: ['Ultra', 'Blue'], family: 'ultra', tastes: ['citrus', 'berry'], hue: 'blue', sugarFree: true,
    flavour: { es: 'Cítrico ligero con frambuesa azul', en: 'Light citrus and berry' },
    description: { es: 'Frambuesa azul bien fría y cero azúcares. Catálogo de Estados Unidos.', en: 'Ice-cold blue raspberry, zero sugar. US range.' },
    set: { es: 'Hielo y copos en el aire, con luz de alta montaña.', en: 'Ice and flakes in the air, in high mountain light.' },
    stage: { ...dark('#03559f', '#053d73', '#6fc4ff'), muted: '#dbe9f7' }, layout: 'left', photo: false, sizes: ['16 fl oz (US)'],
    facts: [
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, sugars: 0, caffeine: 150, source: US + 'zero-sugar/ultra-blue/' },
      { market: 'US', can: '16 fl oz', per: PER_240, kcal: 0, fat: 0, carbs: 2, sugars: 0, protein: 0, sodium: 180, source: FDC(2680586) },
    ],
    source: US + 'zero-sugar/ultra-blue/',
  },
  {
    slug: 'ultra-violet', name: 'Ultra Violet', title: ['Ultra', 'Violet'], family: 'ultra', tastes: ['citrus', 'berry'], hue: 'violet', sugarFree: true,
    flavour: { es: 'Cítrico ligero con uva', en: 'Light citrus and grape' },
    description: { es: 'Uva y cítricos con luz negra de discoteca. Catálogo de Estados Unidos.', en: 'Grape and citrus under club black light. US range.' },
    set: { es: 'Bolas cromadas bajo luz ultravioleta, de noche.', en: 'Chrome balls under ultraviolet light, at night.' },
    stage: dark('#2d0179', '#1d0051', '#c69bff'), layout: 'right', photo: false, sizes: ['16 fl oz (US)'],
    facts: [
      { market: 'US', can: '16 fl oz', per: CAN_US, kcal: 10, sugars: 0, caffeine: 150, source: US + 'zero-sugar/ultra-violet/' },
      { market: 'US', can: '16 fl oz', per: PER_240, kcal: 0, fat: 0, carbs: 2, sugars: 0, protein: 0, sodium: 190, source: FDC(2680579) },
    ],
    source: US + 'zero-sugar/ultra-violet/',
  },
]

export const product = (slug: string) => PRODUCTS.find(p => p.slug === slug)
export const caffeine = (p: Product) => p.facts.find(f => f.caffeine != null)
export const sugars = (p: Product) => p.facts.find(f => f.sugars != null)
