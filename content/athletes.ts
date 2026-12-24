import type { T } from '../lib/i18n.ts'
import type { PhotoId } from './photos.ts'

/* Members of the official roster (monsterenergy.com/en-us/roster), read on 24 Dec 2026. Dates of birth and titles were
   checked against Wikipedia. Riders under 18 are left out on purpose. `photo: null` means no usable free photograph:
   the only ones found of Webb and Herlings show a competitor's logo. */

export type Athlete = {
  slug: string
  name: string
  /** surname first on posters: the word that gets the size */
  short: string
  sport: string
  role: T
  country: T
  born: string
  photo: PhotoId | null
  /** what the missing picture should show */
  slot?: T
  gallery: PhotoId[]
  line: T
  bio: T[]
  record: { year: string; what: T }[]
  official: string
  sources: string[]
}

const M = 'https://www.monsterenergy.com/en-us/', W = 'https://en.wikipedia.org/wiki/'

export const ATHLETES: Athlete[] = [
  {
    slug: 'lando-norris', name: 'Lando Norris', short: 'Norris', sport: 'automovilismo', role: { es: 'Fórmula 1', en: 'Formula 1' }, country: { es: 'Reino Unido', en: 'United Kingdom' }, born: '1999-11-13',
    photo: 'norris-sparks', gallery: ['norris-helmet'],
    line: { es: 'Campeón del mundo de Fórmula 1 en 2025.', en: 'Formula 1 world champion in 2025.' },
    bio: [
      { es: 'Nació en Bristol y corre para McLaren. En 2025 ganó el campeonato del mundo y suma catorce victorias en grandes premios.', en: 'Born in Bristol, he drives for McLaren. He won the world championship in 2025 and has fourteen grand prix wins.' },
      { es: 'Su sabor es la Original Green. Lo dice su ficha oficial, y el amarillo del casco no lo contradice.', en: 'His flavour is Original Green. His official page says so, and the yellow of his helmet does not argue.' },
    ],
    record: [{ year: '2025', what: { es: 'Campeón del mundo de Fórmula 1 con McLaren', en: 'Formula 1 world champion with McLaren' } }],
    official: M + 'f1/lando-norris/', sources: [W + 'Lando_Norris'],
  },
  {
    slug: 'gabriel-medina', name: 'Gabriel Medina', short: 'Medina', sport: 'surf', role: { es: 'Surf', en: 'Surfing' }, country: { es: 'Brasil', en: 'Brazil' }, born: '1993-12-22',
    photo: 'medina-air', gallery: ['medina-portrait', 'medina-cutback'],
    line: { es: 'Cuatro títulos mundiales. El último, en Pipeline.', en: 'Four world titles. The latest, at Pipeline.' },
    bio: [
      { es: 'Ganó su primer mundial en Pipeline en 2014 y el cuarto, en el mismo sitio, doce años después. Entre medias paró medio año por motivos personales y perdió una temporada entera por lesión.', en: 'He won his first world title at Pipeline in 2014 and his fourth, in the same place, twelve years later. In between he took half a year off for personal reasons and lost a whole season to injury.' },
      { es: 'En 2026 llegó a tres finales sin ganar ninguna, cayó a la primera en Tahití y Río, y en la penúltima prueba, Filipinas, por fin ganó. Pipeline hizo el resto.', en: 'In 2026 he made three finals without winning any, finished last in Tahiti and Rio, and finally won in the Philippines, the second-to-last stop. Pipeline did the rest.' },
    ],
    record: [
      { year: '2026', what: { es: 'Campeón del mundo de la WSL', en: 'WSL world champion' } }, { year: '2024', what: { es: 'Bronce olímpico', en: 'Olympic bronze' } },
      { year: '2021', what: { es: 'Campeón del mundo de la WSL', en: 'WSL world champion' } }, { year: '2018', what: { es: 'Campeón del mundo de la WSL', en: 'WSL world champion' } }, { year: '2014', what: { es: 'Campeón del mundo, con 20 años', en: 'World champion at 20' } },
    ],
    official: M + 'surf/gabriel-medina-wins-4th-world-title/', sources: [W + 'Gabriel_Medina'],
  },
  {
    slug: 'kayla-harrison', name: 'Kayla Harrison', short: 'Harrison', sport: 'mma', role: { es: 'MMA', en: 'MMA' }, country: { es: 'Estados Unidos', en: 'United States' }, born: '1990-07-02',
    photo: 'harrison-arms', gallery: ['harrison-walk'],
    line: { es: 'Dos oros olímpicos en judo y el cinturón del peso gallo.', en: 'Two Olympic judo golds and the bantamweight belt.' },
    bio: [
      { es: 'Fue campeona olímpica de judo en Londres y en Río. Después cambió el judogi por los guantes, ganó dos veces la PFL y llegó a la UFC.', en: 'She was Olympic judo champion in London and in Rio. Then she swapped the judogi for gloves, won the PFL twice and moved to the UFC.' },
      { es: 'En noviembre de 2026 defendió el título ante Amanda Nunes en el Madison Square Garden: mataleón en el cuarto asalto y un récord de 20 victorias y 1 derrota.', en: 'In November 2026 she defended her title against Amanda Nunes at Madison Square Garden: rear-naked choke in round four, and a record of 20 wins and 1 loss.' },
    ],
    record: [
      { year: '2026', what: { es: 'Defensa del título del peso gallo en el UFC 334', en: 'Bantamweight title defence at UFC 334' } }, { year: '2021', what: { es: 'Campeona de la PFL', en: 'PFL champion' } }, { year: '2019', what: { es: 'Campeona de la PFL', en: 'PFL champion' } },
      { year: '2016', what: { es: 'Oro olímpico de judo en Río', en: 'Olympic judo gold in Rio' } }, { year: '2012', what: { es: 'Oro olímpico de judo en Londres', en: 'Olympic judo gold in London' } },
    ],
    official: M + 'mma/kayla-harrison-defeats-amanda-nunes-to-retain-womens-bantamweight-championship-at-ufc-334/', sources: [W + 'Kayla_Harrison'],
  },
  {
    slug: 'brittany-force', name: 'Brittany Force', short: 'Force', sport: 'automovilismo', role: { es: 'Top Fuel', en: 'Top Fuel' }, country: { es: 'Estados Unidos', en: 'United States' }, born: '1986-07-08',
    photo: 'bforce-portrait', gallery: ['bforce-dragster'],
    line: { es: 'La pasada más rápida de la historia del Top Fuel: 552,8 km/h.', en: 'The fastest pass in Top Fuel history: 343.51 mph.' },
    bio: [
      { es: 'Conduce un dragster de Top Fuel en la NHRA, la categoría más rápida de la aceleración americana. Tiene dos títulos y el récord de velocidad: 343,51 millas por hora.', en: 'She drives a Top Fuel dragster in the NHRA, the quickest class in American drag racing. She has two titles and the speed record: 343.51 miles per hour.' },
      { es: 'Es hija de John Force, que también está en el equipo.', en: 'Her father, John Force, is on the team too.' },
    ],
    record: [{ year: '2 ×', what: { es: 'Campeona de Top Fuel de la NHRA', en: 'NHRA Top Fuel champion' } }, { year: '343,51', what: { es: 'Récord de velocidad en Top Fuel, en millas por hora', en: 'Top Fuel speed record, in miles per hour' } }],
    official: M + 'roster/', sources: [W + 'Brittany_Force'],
  },
  {
    slug: 'vaughn-gittin-jr', name: 'Vaughn Gittin Jr.', short: 'Gittin Jr.', sport: 'automovilismo', role: { es: 'Drift', en: 'Drifting' }, country: { es: 'Estados Unidos', en: 'United States' }, born: '1980-09-20',
    photo: 'gittin-smoke', gallery: ['gittin-car', 'gittin-side'],
    line: { es: 'Dos títulos de Formula Drift y un taller propio.', en: 'Two Formula Drift titles and a tuning shop of his own.' },
    bio: [
      { es: 'Ganó Formula Drift en 2010 y diez años después lo volvió a hacer. Siempre con un Ford Mustang y siempre de lado.', en: 'He won Formula Drift in 2010 and did it again ten years later. Always in a Ford Mustang, always sideways.' },
      { es: 'Fundó RTR Vehicles, que prepara Mustang de calle. En 2015 rodó Battle Drift en Japón contra Daigo Saito.', en: 'He founded RTR Vehicles, which builds road-going Mustangs. In 2015 he shot Battle Drift in Japan against Daigo Saito.' },
    ],
    record: [{ year: '2020', what: { es: 'Campeón de Formula Drift', en: 'Formula Drift champion' } }, { year: '2015', what: { es: 'Battle Drift, con Daigo Saito', en: 'Battle Drift, with Daigo Saito' } }, { year: '2010', what: { es: 'Campeón de Formula Drift', en: 'Formula Drift champion' } }],
    official: M + 'roster/', sources: [W + 'Vaughn_Gittin_Jr.'],
  },
  {
    slug: 'daigo-saito', name: 'Daigo Saito', short: 'Saito', sport: 'automovilismo', role: { es: 'Drift', en: 'Drifting' }, country: { es: 'Japón', en: 'Japan' }, born: '1980-03-07',
    photo: 'saito-smoke', gallery: ['saito-cockpit'],
    line: { es: 'El único que ha ganado las dos grandes ligas de drift.', en: 'The only driver to have won both major drift leagues.' },
    bio: [
      { es: 'Descubrió el drift de noche, en las montañas de Karuizawa, al ver derrapar un Mercedes blanco. Su primer coche fue un Mini Cooper y también lo intentó con ese.', en: 'He found drifting at night, in the hills of Karuizawa, watching a white Mercedes slide. His first car was a Mini Cooper and he tried it in that too.' },
      { es: 'En 2015 convirtió un Lamborghini Murciélago en coche de drift. Un año después ganó cinco pruebas y su segundo D1 Grand Prix.', en: 'In 2015 he turned a Lamborghini Murciélago into a drift car. A year later he won five rounds and his second D1 Grand Prix.' },
    ],
    record: [
      { year: '2016', what: { es: 'Campeón del D1 Grand Prix, con cinco victorias en un año', en: 'D1 Grand Prix champion, with five wins in one year' } }, { year: '2015', what: { es: 'Battle Drift, con Vaughn Gittin Jr.', en: 'Battle Drift, with Vaughn Gittin Jr.' } },
      { year: '2012', what: { es: 'Campeón de Formula Drift en su primer año', en: 'Formula Drift champion in his first year' } }, { year: '2008', what: { es: 'Campeón del D1 Grand Prix', en: 'D1 Grand Prix champion' } },
    ],
    official: M + 'roster/', sources: [W + 'Daigo_Saito'],
  },
  {
    slug: 'yago-dora', name: 'Yago Dora', short: 'Dora', sport: 'surf', role: { es: 'Surf', en: 'Surfing' }, country: { es: 'Brasil', en: 'Brazil' }, born: '1996-05-18',
    photo: 'dora-spray', gallery: ['dora-line'],
    line: { es: 'Campeón del mundo de 2025.', en: 'World champion in 2025.' },
    bio: [
      { es: 'Ganó el mundial de la WSL en 2025 y defendió el título en 2026, el año en que su compatriota Gabriel Medina lo recuperó.', en: 'He won the WSL world title in 2025 and defended it in 2026, the year his fellow Brazilian Gabriel Medina took it back.' },
      { es: 'Las fotos de esta página son de mayo de 2026, en Raglan, Nueva Zelanda, una ola larga que rompe a la izquierda.', en: 'The pictures on this page are from May 2026 in Raglan, New Zealand, a long wave that breaks to the left.' },
    ],
    record: [{ year: '2025', what: { es: 'Campeón del mundo de la WSL', en: 'WSL world champion' } }],
    official: M + 'roster/', sources: [W + 'Yago_Dora'],
  },
  {
    slug: 'jeffrey-herlings', name: 'Jeffrey Herlings', short: 'Herlings', sport: 'motocross', role: { es: 'Motocross', en: 'Motocross' }, country: { es: 'Países Bajos', en: 'Netherlands' }, born: '1994-09-12',
    photo: null, slot: { es: 'Jeffrey Herlings en carrera con la Honda, temporada 2026', en: 'Jeffrey Herlings racing the Honda, 2026 season' }, gallery: [],
    line: { es: 'Seis títulos mundiales. El de 2026, con moto nueva.', en: 'Six world titles. The 2026 one on a new bike.' },
    bio: [
      { es: 'Pasó diecisiete años en KTM y en 2026 se cambió a Honda. «Era una apuesta grande», dijo. Acabó el mundial con 973 puntos, 168 más que Romain Febvre.', en: 'He spent seventeen years at KTM and moved to Honda in 2026. “It was a big gamble,” he said. He finished the championship on 973 points, 168 more than Romain Febvre.' },
      { es: 'Nadie ha ganado más grandes premios de motocross que él.', en: 'Nobody has won more motocross grands prix.' },
    ],
    record: [
      { year: '2026', what: { es: 'Campeón del mundo de MXGP, con Honda', en: 'MXGP world champion, with Honda' } }, { year: '2021', what: { es: 'Campeón del mundo de MXGP', en: 'MXGP world champion' } }, { year: '2018', what: { es: 'Campeón del mundo de MXGP', en: 'MXGP world champion' } },
      { year: '2012, 2013, 2016', what: { es: 'Campeón del mundo de MX2', en: 'MX2 world champion' } },
    ],
    official: M + '2-wheel/herlings-puts-bow-on-mxgp-title-with-1-1-finish-at-darwin/', sources: [W + 'Jeffrey_Herlings'],
  },
  {
    slug: 'cooper-webb', name: 'Cooper Webb', short: 'Webb', sport: 'motocross', role: { es: 'Supercross', en: 'Supercross' }, country: { es: 'Estados Unidos', en: 'United States' }, born: '1995-11-10',
    photo: null, slot: { es: 'Cooper Webb con la Yamaha número 2 en un estadio, de noche', en: 'Cooper Webb on the number 2 Yamaha in a stadium, at night' }, gallery: [],
    line: { es: 'Tres veces campeón de Supercross en 450.', en: 'Three-time 450 Supercross champion.' },
    bio: [
      { es: 'Tiene tres títulos de la clase grande del Supercross y corre con la Yamaha número 2. En 2026 acabó tercero, con 315 puntos.', en: 'He has three titles in the big class of Supercross and rides the number 2 Yamaha. In 2026 he finished third with 315 points.' },
      { es: 'El 9 de enero de 2027 vuelve a empezar todo en Anaheim.', en: 'On 9 January 2027 it all starts again in Anaheim.' },
    ],
    record: [{ year: '3 ×', what: { es: 'Campeón de Supercross 450SX', en: '450SX Supercross champion' } }, { year: '2026', what: { es: 'Tercero en Supercross 450SX, 315 puntos', en: 'Third in 450SX Supercross, 315 points' } }],
    official: M + 'events/monster-energy-supercross/', sources: [W + 'Cooper_Webb'],
  },
  {
    slug: 'zoi-sadowski-synnott', name: 'Zoi Sadowski-Synnott', short: 'Sadowski-Synnott', sport: 'snowboard', role: { es: 'Snowboard', en: 'Snowboard' }, country: { es: 'Nueva Zelanda', en: 'New Zealand' }, born: '2001-03-06',
    photo: null, slot: { es: 'Zoi Sadowski-Synnott en el aire, con el salto entero en cuadro', en: 'Zoi Sadowski-Synnott in the air, with the whole jump in frame' }, gallery: [],
    line: { es: 'Oro olímpico en slopestyle y cinco medallas en total.', en: 'Olympic slopestyle gold and five medals in all.' },
    bio: [
      { es: 'Ganó el slopestyle en los Juegos de 2022, el primer oro de invierno de Nueva Zelanda. Suma cinco medallas olímpicas.', en: 'She won slopestyle at the 2022 Games, New Zealand’s first winter gold. She has five Olympic medals.' },
      { es: 'Sale en Siberian Express, la película que Monster rodó en Jackson Hole.', en: 'She appears in Siberian Express, the film Monster shot in Jackson Hole.' },
    ],
    record: [{ year: '2022', what: { es: 'Oro olímpico en slopestyle', en: 'Olympic slopestyle gold' } }, { year: '5', what: { es: 'Medallas olímpicas', en: 'Olympic medals' } }],
    official: M + 'lifestyle/monster-energy-unleashes-thrilling-siberian-express-video-from-jackson-hole-resort/', sources: [W + 'Zoi_Sadowski-Synnott'],
  },
  {
    slug: 'jamie-bestwick', name: 'Jamie Bestwick', short: 'Bestwick', sport: 'bmx', role: { es: 'BMX Vert', en: 'BMX Vert' }, country: { es: 'Reino Unido', en: 'United Kingdom' }, born: '1971-07-08',
    photo: null, slot: { es: 'Jamie Bestwick por encima del borde de la rampa de Vert', en: 'Jamie Bestwick above the lip of the Vert ramp' }, gallery: [],
    line: { es: 'Trece oros de X Games en Vert.', en: 'Thirteen X Games golds in Vert.' },
    bio: [
      { es: 'Nació en Inglaterra en 1971. Tiene trece oros de X Games en la rampa de Vert y sigue en el equipo oficial.', en: 'Born in England in 1971. He has thirteen X Games golds on the Vert ramp and is still on the official team.' },
    ],
    record: [{ year: '13 ×', what: { es: 'Oro de X Games en BMX Vert', en: 'X Games gold in BMX Vert' } }],
    official: M + 'roster/', sources: [W + 'Jamie_Bestwick'],
  },
]
export const athlete = (slug: string) => ATHLETES.find(a => a.slug === slug)
