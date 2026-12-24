import type { T } from '../lib/i18n.ts'
import type { PhotoId } from './photos.ts'

/* Own summaries of official Monster Energy articles (and one independent report), each linked at the end of the piece.
   `caption` says what the photograph really shows: most are archive pictures, not pictures of the event. */

export const TOPICS = {
  racing: { es: 'Motor', en: 'Racing' },
  board: { es: 'Tabla', en: 'Board' },
  bike: { es: 'Bici', en: 'Bike' },
  arena: { es: 'Arena', en: 'Arena' },
  product: { es: 'Producto', en: 'Product' },
} satisfies Record<string, T>
export type Topic = keyof typeof TOPICS

export type Article = {
  slug: string
  date: string
  topic: Topic
  title: T
  lead: T
  body: T[]
  photo: PhotoId | null
  caption?: T
  /** the number the story turns on, printed large */
  figure: { n: T; what: T }
  /** archive pictures shown inside the text, captioned with their own description */
  gallery?: PhotoId[]
  /** the story on the front of the magazine: portrait and the head cut out of it */
  cover?: { photo: PhotoId; cut: string }
  /** flat colour for a story that has no picture */
  tone?: string
  sport?: string
  athletes?: string[]
  source: string
}

const M = 'https://www.monsterenergy.com/en-us/'

export const NEWS: Article[] = [
  {
    slug: 'medina-cuarto-titulo', date: '2026-12-21', topic: 'board', sport: 'surf', athletes: ['gabriel-medina'],
    title: { es: 'Medina gana su cuarto mundial donde ganó el primero', en: 'Medina wins his fourth title where he won his first' },
    lead: { es: 'Necesitaba una serie en Pipeline. La ganó con una ola de 7,83 y otra de 4,67.', en: 'He needed one heat at Pipeline. He won it with a 7.83 and a 4.67.' },
    body: [
      { es: 'Gabriel Medina ya tiene cuatro títulos mundiales, los mismos que Mark Richards. Por delante solo queda Kelly Slater. El brasileño lo cerró el sábado en Pipeline, la ola de Hawái en la que había ganado el primero en 2014.', en: 'Gabriel Medina now has four world titles, level with Mark Richards. Only Kelly Slater has more. The Brazilian closed it on Saturday at Pipeline, the Hawaiian wave where he won his first in 2014.' },
      { es: 'No venía lanzado. Desde su título de 2021 había parado medio año por motivos personales y perdido una temporada por lesión. En 2026 llegó a la final en Margaret River, Peniche y Fiyi sin ganar ninguna, y fue último en Tahití y en Río. Entonces ganó en Filipinas, la penúltima prueba, y llegó a Hawái con opciones: allí los puntos valían una vez y media.', en: 'It had not been a smooth run. Since his 2021 title he had taken half a year off for personal reasons and lost a season to injury. In 2026 he reached the final at Margaret River, Peniche and Fiji without winning any, and came last in Tahiti and Rio. Then he won in the Philippines, the second-to-last event, and arrived in Hawaii with a chance: points there were worth one and a half times as much.' },
      { es: 'La serie decisiva fue contra Ethan Ewing, compañero de equipo. Ewing abrió con un 9. Medina respondió con un 7,83 y buscó una segunda ola, un 4,67 que bastó: 12,50 a 10,27. En la entrevista, todavía sobre la moto de agua, se echó a llorar.', en: 'The deciding heat was against Ethan Ewing, a team mate. Ewing opened with a 9. Medina answered with a 7.83 and went looking for a second wave, a 4.67 that was enough: 12.50 to 10.27. In the interview, still on the back of the jet ski, he cried.' },
    ],
    figure: { n: { es: '12,50', en: '12.50' }, what: { es: 'puntos en la serie que le dio el título. Ethan Ewing se quedó en 10,27.', en: 'points in the heat that gave him the title. Ethan Ewing finished on 10.27.' } }, gallery: ['medina-cutback', 'medina-portrait'], cover: { photo: 'medina-portrait', cut: '/media/cutouts/medina.webp' },
    photo: 'medina-air', caption: { es: 'Medina en Raglan, Nueva Zelanda, en mayo de 2026.', en: 'Medina in Raglan, New Zealand, in May 2026.' }, source: M + 'surf/gabriel-medina-wins-4th-world-title/',
  },
  {
    slug: 'kasel-tres-de-tres-chicago', date: '2026-12-21', topic: 'arena', sport: 'bull-riding',
    title: { es: 'Kasel aguanta tres toros de tres en Chicago', en: 'Kasel goes three for three in Chicago' },
    lead: { es: 'Acaba tercero en el United Center y sube al sexto puesto mundial.', en: 'He finishes third at the United Center and climbs to sixth in the world.' },
    body: [
      { es: 'Dalton Kasel completó sus tres montas del fin de semana en Chicago, entró en la ronda final como el mejor clasificado y terminó tercero. Es su primer puesto entre los cinco primeros de la temporada 2027 de la PBR.', en: 'Dalton Kasel rode all three of his bulls in Chicago, went into the final round as the top rider and finished third. It is his first top five of the 2027 PBR season.' },
      { es: '«He estado entrenando y montando toros de práctica, y me encuentro muy bien», dijo. Con dos pruebas disputadas es sexto en la clasificación mundial y su compañero Kaique Pacheco, décimo.', en: '“I’ve been working out, going and getting on practice bulls and I’m feeling really good,” he said. After two events he is sixth in the world standings and his team mate Kaique Pacheco is tenth.' },
      { es: 'La gira para por las fiestas y vuelve en Boston el 2 de enero. Del 8 al 10 toca el Madison Square Garden de Nueva York.', en: 'The tour stops for the holidays and returns in Boston on 2 January. From the 8th to the 10th it is Madison Square Garden in New York.' },
    ],
    figure: { n: { es: '3 de 3', en: '3 for 3' }, what: { es: 'toros aguantados en el fin de semana de Chicago.', en: 'bulls ridden over the Chicago weekend.' } }, gallery: ['bull'],
    photo: 'pbr-arena', caption: { es: 'La PBR en Anaheim, en 2010.', en: 'The PBR in Anaheim, in 2010.' }, source: M + 'news/pbr/dalton-kasel-climbs-pbr-world-standings/',
  },
  {
    slug: 'harrison-nunes-ufc-334', date: '2026-11-16', topic: 'arena', sport: 'mma', athletes: ['kayla-harrison'],
    title: { es: 'Harrison somete a Nunes y conserva el cinturón', en: 'Harrison submits Nunes and keeps the belt' },
    lead: { es: 'Mataleón a los 89 segundos del cuarto asalto, ante 19.740 personas.', en: 'Rear-naked choke 89 seconds into round four, in front of 19,740 people.' },
    body: [
      { es: 'Kayla Harrison sigue siendo campeona del peso gallo de la UFC. En el UFC 334, en el Madison Square Garden de Nueva York, sometió a Amanda Nunes con un mataleón a 1:29 del cuarto asalto.', en: 'Kayla Harrison is still the UFC bantamweight champion. At UFC 334, at Madison Square Garden in New York, she submitted Amanda Nunes with a rear-naked choke 1:29 into round four.' },
      { es: 'La velada reunió a 19.740 espectadores y le dejó a Harrison un bono de 100.000 dólares. Su récord queda en 20 victorias y 1 derrota.', en: 'The card drew 19,740 people and earned Harrison a $100,000 bonus. Her record stands at 20 wins and 1 loss.' },
    ],
    figure: { n: { es: '1:29', en: '1:29' }, what: { es: 'del cuarto asalto, cuando acabó el combate.', en: 'into round four, when the fight ended.' } }, gallery: ['harrison-walk'],
    photo: 'harrison-arms', caption: { es: 'Harrison celebra su segundo oro olímpico en Río, en 2016.', en: 'Harrison celebrates her second Olympic gold in Rio, in 2016.' }, source: M + 'mma/kayla-harrison-defeats-amanda-nunes-to-retain-womens-bantamweight-championship-at-ufc-334/',
  },
  {
    slug: 'toronto-koi-launch-invitational', date: '2026-11-09', topic: 'arena', sport: 'esports',
    title: { es: 'Toronto KOI gana el primer torneo del nuevo Call of Duty', en: 'Toronto KOI win the first tournament on the new Call of Duty' },
    lead: { es: '4 a 1 en la final del Monster Energy Launch Invitational contra Paris Gentle Mates.', en: '4–1 in the Monster Energy Launch Invitational final against Paris Gentle Mates.' },
    body: [
      { es: 'Los doce equipos de la Call of Duty League y cuatro aspirantes estrenaron Modern Warfare 4 en competición del 6 al 8 de noviembre, a distancia y con 100.000 dólares en juego. El trofeo se fue a Toronto.', en: 'The twelve Call of Duty League teams and four challengers played the first competitive matches of Modern Warfare 4 from 6 to 8 November, online and for $100,000. The trophy went to Toronto.' },
      { es: 'Toronto KOI ganó 4 a 1 a Paris Gentle Mates en la final. OpTic Texas, que defendía título, cayó antes contra Cloud9 New York.', en: 'Toronto KOI beat Paris Gentle Mates 4–1 in the final. OpTic Texas, the defending champions, had gone out to Cloud9 New York.' },
    ],
    figure: { n: { es: '4–1', en: '4–1' }, what: { es: 'en la final contra Paris Gentle Mates.', en: 'in the final against Paris Gentle Mates.' } },
    photo: 'arena', caption: { es: 'Escenario de la LLA en Ciudad de México, en 2023.', en: 'The LLA stage in Mexico City, in 2023.' }, source: 'https://rg.org/news/esports/toronto-koi-beat-paris-gentle-mates-launch-invitational-2027-grand-final',
  },
  {
    slug: 'vanilla-shot', date: '2026-10-06', topic: 'product',
    title: { es: 'La lata verde prueba la vainilla', en: 'The green can tries vanilla' },
    lead: { es: 'Vanilla Shot sale en Estados Unidos con la misma receta, los mismos 160 mg de cafeína y un sabor más encima.', en: 'Vanilla Shot comes out in the United States with the same recipe, the same 160 mg of caffeine and one more flavour on top.' },
    body: [
      { es: 'Monster lanzó el 5 de octubre Vanilla Shot y su versión sin azúcar. Son la Original y la Zero Sugar de siempre con un toque de vainilla: 160 mg de cafeína en cada lata de 16 onzas, igual que antes.', en: 'On 5 October Monster launched Vanilla Shot and its zero sugar version. They are the usual Original and Zero Sugar with a touch of vanilla: 160 mg of caffeine in every 16 oz can, same as before.' },
      { es: 'Es la segunda de la serie Shot. La primera, de fresa, llegó en enero de 2026 y copiaba la moda de añadir un chorro de sirope a los refrescos.', en: 'It is the second in the Shot series. The first, strawberry, arrived in January 2026 and borrowed the habit of adding a shot of syrup to a soda.' },
      { es: 'El mismo día salió Java Monster Dubai Chocolate, de café, en envase de 15 onzas.', en: 'Java Monster Dubai Chocolate, a coffee drink in a 15 oz pack, came out the same day.' },
    ],
    figure: { n: { es: '160 mg', en: '160 mg' }, what: { es: 'de cafeína en cada lata de 16 onzas, los mismos que la Original.', en: 'of caffeine in every 16 oz can, the same as the Original.' } }, tone: '#f1e3ba',
    photo: null, source: M + 'news/product/monster-energy-vanilla-shot-100-monster-with-a-twist-of-vanilla/',
  },
  {
    slug: 'martin-doblete-lake-placid', date: '2026-10-05', topic: 'bike', sport: 'mtb',
    title: { es: 'Mismo tiempo, un ganador: el MTB acaba el año al esprint', en: 'Same time, one winner: mountain biking ends its year in a sprint' },
    lead: { es: 'Aldridge gana en Lake Placid por centímetros y Luca Martin se lleva las dos generales.', en: 'Aldridge wins in Lake Placid by inches and Luca Martin takes both overall titles.' },
    body: [
      { es: 'Charlie Aldridge y Filippo Colombo terminaron la última carrera de cross-country de 2026 en 1 hora, 23 minutos y 21 segundos. El escocés había lanzado el esprint antes y ganó por centímetros.', en: 'Charlie Aldridge and Filippo Colombo finished the last cross-country race of 2026 in 1 hour, 23 minutes and 21 seconds. The Scot had launched his sprint earlier and won by inches.' },
      { es: 'Luca Martin, de 24 años, fue quinto y con eso le bastó para ganar la general de cross-country olímpico, con 1.999 puntos. El día anterior ya se había asegurado la de short track.', en: 'Luca Martin, 24, came fifth, enough to win the Olympic cross-country overall with 1,999 points. The day before he had already secured the short track one.' },
      { es: 'En descenso, Lachie Stevens-McNab fue tercero en Whiteface y Jordan Williams cerró el año como segundo de la general, con dos victorias.', en: 'In downhill, Lachie Stevens-McNab was third at Whiteface and Jordan Williams closed the year second overall with two wins.' },
    ],
    figure: { n: { es: '1:23:21', en: '1:23:21' }, what: { es: 'marcaron Aldridge y Colombo. Los separó el esprint.', en: 'for both Aldridge and Colombo. The sprint split them.' } }, gallery: ['mtb-forest'],
    photo: 'mtb', caption: { es: 'Corredor de descenso en una rampa, en 2012.', en: 'A downhill racer off a kicker, in 2012.' }, source: M + 'bike/monster-energy-team-riders-claim-victories-and-championship-titles-at-2026-whoop-uci-mountain-bike-world-series-lake-placid/',
  },
  {
    slug: 'motocross-naciones-ernee', date: '2026-10-05', topic: 'racing', sport: 'motocross', athletes: ['jeffrey-herlings'],
    title: { es: 'Herlings gana sus dos mangas en el Motocross de las Naciones', en: 'Herlings wins both his motos at the Motocross of Nations' },
    lead: { es: 'Países Bajos acaba tercera en Ernée, con Letonia cuarta y Estados Unidos quinta.', en: 'The Netherlands finish third in Ernée, with Latvia fourth and the USA fifth.' },
    body: [
      { es: 'En el Motocross de las Naciones cada país lleva tres pilotos y cuentan todos. En Ernée, Francia, Jeffrey Herlings ganó las dos mangas de la clase Open y Países Bajos subió al tercer puesto.', en: 'At the Motocross of Nations each country brings three riders and all of them count. In Ernée, France, Jeffrey Herlings won both motos in the Open class and the Netherlands took third.' },
      { es: 'Romain Febvre ganó la primera carrera delante de su público. Letonia fue cuarta y Estados Unidos, quinta.', en: 'Romain Febvre won the first race in front of his home crowd. Latvia were fourth and the United States fifth.' },
    ],
    figure: { n: { es: '2 de 2', en: '2 out of 2' }, what: { es: 'mangas ganadas por Herlings en la clase Open.', en: 'Open class motos won by Herlings.' } }, gallery: ['roost'],
    photo: 'mudpack', caption: { es: 'Carrera nacional de motocross con barro, foto de archivo.', en: 'A muddy motocross national, archive picture.' }, source: M + '2-wheel/monster-energy-riders-deliver-standout-results-at-2026-motocross-of-nations/',
  },
  {
    slug: 'herlings-campeon-darwin', date: '2026-09-21', topic: 'racing', sport: 'motocross', athletes: ['jeffrey-herlings'],
    title: { es: 'Herlings ya era campeón y aun así ganó en Darwin', en: 'Herlings was already champion and still won in Darwin' },
    lead: { es: 'Sexto título mundial, el primero con Honda después de diecisiete años en KTM.', en: 'A sixth world title, his first with Honda after seventeen years at KTM.' },
    body: [
      { es: 'Jeffrey Herlings llegó a la última prueba de MXGP, en Australia, con el título en el bolsillo. Ganó las dos mangas igualmente. En la segunda salió quinto y acabó con 3,6 segundos de ventaja.', en: 'Jeffrey Herlings arrived at the last MXGP round, in Australia, with the title already won. He took both motos anyway. In the second he started fifth and finished 3.6 seconds clear.' },
      { es: 'Cierra 2026 con 973 puntos, 168 más que Romain Febvre. Tim Gajser fue tercero de la general. «Cambiar después de diecisiete años en KTM era una apuesta grande», dijo Herlings, «y de momento ha salido bien».', en: 'He ends 2026 on 973 points, 168 more than Romain Febvre. Tim Gajser was third overall. “It was a big gamble to switch after 17 years on the KTM,” Herlings said, “and so far it has paid off.”' },
    ],
    figure: { n: { es: '973', en: '973' }, what: { es: 'puntos en 2026, 168 más que Romain Febvre.', en: 'points in 2026, 168 more than Romain Febvre.' } },
    photo: 'mudrider', caption: { es: 'Piloto en una carrera con barro, foto de archivo.', en: 'A rider in a mud race, archive picture.' }, source: M + '2-wheel/herlings-puts-bow-on-mxgp-title-with-1-1-finish-at-darwin/',
  },
  {
    slug: 'siberian-express', date: '2025-05-29', topic: 'board', sport: 'snowboard', athletes: ['zoi-sadowski-synnott'],
    title: { es: 'Siberian Express: doce minutos de nieve en Jackson Hole', en: 'Siberian Express: twelve minutes of snow in Jackson Hole' },
    lead: { es: 'El equipo de snowboard rodó en Wyoming una película corta. Se ve gratis.', en: 'The snowboard team shot a short film in Wyoming. It is free to watch.' },
    body: [
      { es: 'Monster reunió a su equipo de snowboard en Jackson Hole, Wyoming, y salió una película de doce minutos. Entre los que bajan está Zoi Sadowski-Synnott, oro olímpico en slopestyle.', en: 'Monster took its snowboard team to Jackson Hole, Wyoming, and came back with a twelve-minute film. Among the riders is Zoi Sadowski-Synnott, Olympic slopestyle champion.' },
    ],
    figure: { n: { es: '12 min', en: '12 min' }, what: { es: 'dura la película, rodada en Jackson Hole.', en: 'is how long the film runs, shot in Jackson Hole.' } },
    photo: 'snow-rail', caption: { es: 'Barandilla nevada en Utah, en 2001.', en: 'A snowy handrail in Utah, in 2001.' }, source: M + 'lifestyle/monster-energy-unleashes-thrilling-siberian-express-video-from-jackson-hole-resort/',
  },
]
/** The front page keeps its story until another one brings a cover. */
export const COVER = NEWS.find(n => n.cover)!
export const article = (slug: string) => NEWS.find(n => n.slug === slug)
