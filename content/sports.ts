import type { T } from '../lib/i18n.ts'
import type { PhotoId } from './photos.ts'
import type { Series } from './events.ts'

/* Riders come from the official roster and news pages; results from the article linked in each fact (read 24 Dec 2026). */

export type Fact = { value: T; label: T; source: string }
export type Sport = {
  slug: string
  name: T
  photo: PhotoId
  more: PhotoId[]
  /** one line, used on the panels */
  line: T
  body: T[]
  facts: Fact[]
  /** names shown as published by the brand, without a profile here */
  riders: string[]
  series?: Series
}

const M = 'https://www.monsterenergy.com/en-us/'
const same = (s: string): T => ({ es: s, en: s })

export const SPORTS: Sport[] = [
  {
    slug: 'motocross', name: { es: 'Motocross', en: 'Motocross' }, photo: 'supercross', more: ['roost', 'mudrider', 'fmx'], series: 'sx',
    line: { es: 'Diecisiete noches de tierra dentro de un estadio.', en: 'Seventeen nights of dirt inside a stadium.' },
    body: [
      { es: 'El Supercross cambia el campo abierto por un estadio: saltos pegados, curvas cerradas y una salida que se decide en la primera recta. La temporada 2027 arranca el 9 de enero en Anaheim y termina el 15 de mayo en Salt Lake City, con San Antonio y Baltimore por primera vez en el calendario.', en: 'Supercross swaps open country for a stadium: back-to-back jumps, tight corners and a start decided on the first straight. The 2027 season opens on 9 January in Anaheim and ends on 15 May in Salt Lake City, with San Antonio and Baltimore on the calendar for the first time.' },
      { es: 'Al aire libre manda Jeffrey Herlings. En 2026 dejó KTM después de diecisiete años, se subió a una Honda y ganó el mundial de MXGP con 168 puntos de ventaja.', en: 'Outdoors, Jeffrey Herlings is in charge. In 2026 he left KTM after seventeen years, moved to Honda and won the MXGP world title by 168 points.' },
    ],
    facts: [
      { value: same('17'), label: { es: 'rondas de Supercross en 2027, en 16 ciudades', en: 'Supercross rounds in 2027, across 16 cities' }, source: 'https://www.supermotocross.com/schedule/' },
      { value: same('973'), label: { es: 'puntos de Herlings en el mundial de 2026', en: 'points for Herlings in the 2026 world championship' }, source: M + '2-wheel/herlings-puts-bow-on-mxgp-title-with-1-1-finish-at-darwin/' },
      { value: { es: '3,6 s', en: '3.6 s' }, label: { es: 'le sacó al segundo en la última manga, en Darwin', en: 'his winning margin in the last moto, in Darwin' }, source: M + '2-wheel/herlings-puts-bow-on-mxgp-title-with-1-1-finish-at-darwin/' },
    ],
    riders: ['Jeffrey Herlings', 'Cooper Webb', 'Romain Febvre', 'Tom Vialle', 'Tim Gajser', 'Levi Kitchen', 'Jared Mees', 'Harry Bink'],
  },
  {
    slug: 'automovilismo', name: { es: 'Automovilismo', en: 'Motorsport' }, photo: 'saito-smoke', more: ['norris-sparks', 'gittin-smoke', 'bforce-dragster'],
    line: { es: 'Fórmula 1, drift y aceleración: tres maneras de acabar con un neumático.', en: 'Formula 1, drift and drag racing: three ways to finish off a tyre.' },
    body: [
      { es: 'Lando Norris gana carreras cuidando la goma. Daigo Saito y Vaughn Gittin Jr. se ganan la vida quemándola. Brittany Force termina su carrera en menos de cuatro segundos.', en: 'Lando Norris wins races by looking after his rubber. Daigo Saito and Vaughn Gittin Jr. make a living burning it. Brittany Force finishes her race in under four seconds.' },
      { es: 'En 2015 Saito y Gittin Jr. se retaron por una carretera de montaña abandonada de Niigata, en Japón: un Lamborghini Murciélago contra un Ford Mustang, los dos de lado. El vídeo se llamó Battle Drift y pasó de los cuarenta millones de visitas.', en: 'In 2015 Saito and Gittin Jr. raced each other on an abandoned mountain road in Niigata, Japan: a Lamborghini Murciélago against a Ford Mustang, both sideways. The film was called Battle Drift and went past forty million views.' },
    ],
    facts: [
      { value: { es: '343,51 mph', en: '343.51 mph' }, label: { es: 'récord de velocidad de Brittany Force en Top Fuel (552,8 km/h)', en: 'Brittany Force’s Top Fuel speed record (552.8 km/h)' }, source: 'https://en.wikipedia.org/wiki/Brittany_Force' },
      { value: same('2025'), label: { es: 'Lando Norris, campeón del mundo de Fórmula 1', en: 'Lando Norris, Formula 1 world champion' }, source: M + 'f1/lando-norris/' },
      { value: { es: '2 de 2', en: '2 out of 2' }, label: { es: 'Saito es el único piloto que ha ganado las dos grandes ligas de drift', en: 'Saito is the only driver to have won both major drift leagues' }, source: 'https://en.wikipedia.org/wiki/Daigo_Saito' },
    ],
    riders: ['Lando Norris', 'Brittany Force', 'John Force', 'Daigo Saito', 'Vaughn Gittin Jr.', 'Jndia Erbacher', 'Luke Woodham', 'Steve Biagioni', 'João Barion'],
  },
  {
    slug: 'surf', name: { es: 'Surf', en: 'Surf' }, photo: 'teahupoo', more: ['medina-air', 'dora-spray', 'surf-line'],
    line: { es: 'El mundial de 2026 se decidió en una serie de Pipeline.', en: 'The 2026 world title came down to one heat at Pipeline.' },
    body: [
      { es: 'Gabriel Medina llegó a Hawái con una cuenta sencilla: si ganaba la serie, ganaba el mundial. Enfrente tenía a Ethan Ewing, compañero de equipo. Ewing sacó un 9 y Medina un 7,83, pero el brasileño encontró una segunda ola y cerró 12,50 a 10,27.', en: 'Gabriel Medina arrived in Hawaii with simple sums: win the heat, win the title. Across from him was Ethan Ewing, a team mate. Ewing logged a 9 and Medina a 7.83, but the Brazilian found a second wave and closed it 12.50 to 10.27.' },
      { es: 'Es su cuarto título, los mismos que Mark Richards. Solo Kelly Slater tiene más. El de 2025 también se quedó en Brasil, con Yago Dora.', en: 'It is his fourth title, level with Mark Richards. Only Kelly Slater has more. The 2025 one stayed in Brazil too, with Yago Dora.' },
    ],
    facts: [
      { value: same('4'), label: { es: 'títulos mundiales de Gabriel Medina: 2014, 2018, 2021 y 2026', en: 'world titles for Gabriel Medina: 2014, 2018, 2021 and 2026' }, source: M + 'surf/gabriel-medina-wins-4th-world-title/' },
      { value: { es: '12,50', en: '12.50' }, label: { es: 'puntos en la serie que le dio el campeonato', en: 'points in the heat that gave him the championship' }, source: M + 'surf/gabriel-medina-wins-4th-world-title/' },
      { value: { es: '1,5×', en: '1.5×' }, label: { es: 'valía Pipeline respecto a una prueba normal', en: 'what Pipeline was worth against a regular event' }, source: M + 'surf/gabriel-medina-wins-4th-world-title/' },
    ],
    riders: ['Gabriel Medina', 'Yago Dora', 'Ethan Ewing'],
  },
  {
    slug: 'skate', name: { es: 'Skate', en: 'Skate' }, photo: 'skate', more: [],
    line: { es: 'Los tres del podio de París llevaban la garra.', en: 'All three on the Paris podium wore the claw.' },
    body: [
      { es: 'En octubre de 2026 la Street League montó su pista en Roland-Garros, donde normalmente se juega al tenis sobre arcilla. Nyjah Huston y otros dos patinadores del equipo coparon el podio masculino de street.', en: 'In October 2026 Street League built its course at Roland-Garros, where people normally play tennis on clay. Nyjah Huston and two team mates filled the men’s street podium.' },
      { es: 'Tres meses antes, en los X Games de Nueva Orleans, el equipo de Monster había sumado 23 medallas entre skate, BMX y Moto X.', en: 'Three months earlier, at X Games New Orleans, the Monster team had taken 23 medals across skate, BMX and Moto X.' },
    ],
    facts: [
      { value: same('3/3'), label: { es: 'del podio de street de la SLS en París, octubre de 2026', en: 'of the SLS street podium in Paris, October 2026' }, source: M + 'skateboard/nyjah-huston/' },
      { value: same('23'), label: { es: 'medallas del equipo en los X Games de Nueva Orleans 2026', en: 'team medals at X Games New Orleans 2026' }, source: M + 'skateboard/nyjah-huston/' },
    ],
    riders: ['Nyjah Huston', 'Ishod Wair', 'Elliot Sloan', 'Giovanni Vianna'],
  },
  {
    slug: 'bmx', name: { es: 'BMX', en: 'BMX' }, photo: 'bmx', more: [],
    line: { es: 'Trece oros en la misma rampa.', en: 'Thirteen golds on the same ramp.' },
    body: [
      { es: 'Jamie Bestwick nació en 1971 y ha ganado trece oros de X Games en Vert, la rampa en forma de U en la que se vuela varios metros por encima del borde. Sigue en el equipo.', en: 'Jamie Bestwick was born in 1971 and has won thirteen X Games golds in Vert, the U-shaped ramp where riders fly metres above the edge. He is still on the team.' },
      { es: 'A su lado hay gente de calle, de parque y de dirt: Kevin Peraza, Mike Varga, Felix Prangenberg o Scotty Cranmer.', en: 'Next to him are street, park and dirt riders: Kevin Peraza, Mike Varga, Felix Prangenberg or Scotty Cranmer.' },
    ],
    facts: [{ value: same('13'), label: { es: 'oros de X Games en Vert para Jamie Bestwick', en: 'X Games Vert golds for Jamie Bestwick' }, source: 'https://en.wikipedia.org/wiki/Jamie_Bestwick' }],
    riders: ['Jamie Bestwick', 'Scotty Cranmer', 'Dan Lacey', 'Jeremy Malott', 'Kevin Peraza', 'Rick Thorne', 'Mike Varga', 'Andy Buckworth', 'Leandro Moreira', 'Felix Prangenberg'],
  },
  {
    slug: 'mtb', name: { es: 'MTB', en: 'MTB' }, photo: 'mtb', more: ['mtb-forest'],
    line: { es: 'Nueve vueltas y dos ciclistas con el mismo tiempo en meta.', en: 'Nine laps, and two riders with the same time at the line.' },
    body: [
      { es: 'La última carrera de 2026, en Lake Placid, duró una hora, 23 minutos y 21 segundos. Con ese mismo tiempo entraron el escocés Charlie Aldridge y el italiano Filippo Colombo. Ganó Aldridge por centímetros.', en: 'The last race of 2026, in Lake Placid, took one hour, 23 minutes and 21 seconds. Scotland’s Charlie Aldridge and Italy’s Filippo Colombo both crossed in that time. Aldridge won by inches.' },
      { es: 'Detrás de ellos, Luca Martin fue quinto y se llevó las dos generales de cross-country del año. En descenso, Jordan Williams acabó segundo de la general con dos victorias.', en: 'Behind them Luca Martin finished fifth and took both cross-country overall titles of the year. In downhill, Jordan Williams ended second overall with two wins.' },
    ],
    facts: [
      { value: same('1:23:21'), label: { es: 'tiempo de los dos primeros en Lake Placid', en: 'time of the first two riders in Lake Placid' }, source: M + 'bike/monster-energy-team-riders-claim-victories-and-championship-titles-at-2026-whoop-uci-mountain-bike-world-series-lake-placid/' },
      { value: { es: '1.999', en: '1,999' }, label: { es: 'puntos de Luca Martin en la general de XCO', en: 'points for Luca Martin in the XCO overall' }, source: M + 'bike/monster-energy-team-riders-claim-victories-and-championship-titles-at-2026-whoop-uci-mountain-bike-world-series-lake-placid/' },
    ],
    riders: ['Luca Martin', 'Charlie Aldridge', 'Jordan Williams', 'Amaury Pierron', 'Marine Cabirou', 'Lachie Stevens-McNab', 'Sam Hill', 'Jack Moir'],
  },
  {
    slug: 'snowboard', name: { es: 'Snowboard', en: 'Snowboard' }, photo: 'snow-rail', more: [],
    line: { es: 'Doce minutos de película rodados en Jackson Hole.', en: 'Twelve minutes of film shot in Jackson Hole.' },
    body: [
      { es: 'Siberian Express es una película de doce minutos rodada en Jackson Hole, Wyoming. Sale Zoi Sadowski-Synnott, que en 2022 ganó en slopestyle el primer oro olímpico de invierno de la historia de Nueva Zelanda.', en: 'Siberian Express is a twelve-minute film shot in Jackson Hole, Wyoming. It features Zoi Sadowski-Synnott, whose 2022 slopestyle win was the first Winter Olympic gold in New Zealand’s history.' },
      { es: 'En el equipo están también el noruego Ståle Sandbech y el islandés Halldór Helgason.', en: 'Norway’s Ståle Sandbech and Iceland’s Halldór Helgason ride for the team too.' },
    ],
    facts: [
      { value: { es: '12 min', en: '12 min' }, label: { es: 'dura Siberian Express, publicada en mayo de 2025', en: 'running time of Siberian Express, released in May 2025' }, source: M + 'lifestyle/monster-energy-unleashes-thrilling-siberian-express-video-from-jackson-hole-resort/' },
      { value: same('5'), label: { es: 'medallas olímpicas de Zoi Sadowski-Synnott', en: 'Olympic medals for Zoi Sadowski-Synnott' }, source: 'https://en.wikipedia.org/wiki/Zoi_Sadowski-Synnott' },
    ],
    riders: ['Zoi Sadowski-Synnott', 'Ståle Sandbech', 'Halldór Helgason'],
  },
  {
    slug: 'esports', name: { es: 'Gaming y esports', en: 'Gaming and esports' }, photo: 'arena', more: [],
    line: { es: 'Dieciséis equipos y un juego que acababa de salir.', en: 'Sixteen teams and a game that had just come out.' },
    body: [
      { es: 'El Monster Energy Launch Invitational abre la temporada de Call of Duty cuando nadie domina todavía el juego nuevo. En noviembre de 2026 jugaron los doce equipos de la liga y cuatro aspirantes por 100.000 dólares.', en: 'The Monster Energy Launch Invitational opens the Call of Duty season while nobody has mastered the new game yet. In November 2026 the twelve league teams and four challengers played for $100,000.' },
      { es: 'Lo ganó Toronto KOI, 4 a 1 contra Paris Gentle Mates. En la liga también llevan la garra OpTic Texas, campeón de la primera edición, y FaZe Vegas.', en: 'Toronto KOI won it, 4–1 against Paris Gentle Mates. OpTic Texas, winners of the first edition, and FaZe Vegas also wear the claw in the league.' },
    ],
    facts: [
      { value: { es: '100.000 $', en: '$100,000' }, label: { es: 'en premios en la edición de 2026', en: 'prize pool in the 2026 edition' }, source: 'https://callofduty.monsterenergy.com/en-us/news/monster-energy-launch-invitational-how-to-watch-clawed-out-calling-card/' },
      { value: same('4–1'), label: { es: 'resultado de la final, 8 de noviembre de 2026', en: 'score of the final, 8 November 2026' }, source: 'https://rg.org/news/esports/toronto-koi-beat-paris-gentle-mates-launch-invitational-2027-grand-final' },
    ],
    riders: ['OpTic Gaming', 'Team Liquid', 'FaZe Vegas', 'Toronto KOI', 'LVNDMARK', 'HusKerrs', 'fl0m', 'TeeP'],
  },
  {
    slug: 'bull-riding', name: { es: 'Monta de toros', en: 'Bull riding' }, photo: 'bull', more: ['pbr-arena'], series: 'pbr',
    line: { es: 'Ocho segundos agarrado con una sola mano.', en: 'Eight seconds, holding on with one hand.' },
    body: [
      { es: 'Las reglas caben en una frase: aguantar ocho segundos sin tocar nada con la mano libre. La gira PBR Unleash The Beast lleva el nombre del lema de Monster y para tres noches de enero en el Madison Square Garden.', en: 'The rules fit in one sentence: last eight seconds without touching anything with your free hand. The PBR Unleash The Beast tour carries Monster’s motto and stops at Madison Square Garden for three nights in January.' },
      { es: 'Dalton Kasel completó sus tres montas en Chicago justo antes de Navidad y es sexto del mundo. Kaique Pacheco es décimo.', en: 'Dalton Kasel rode all three of his bulls in Chicago just before Christmas and is sixth in the world. Kaique Pacheco is tenth.' },
    ],
    facts: [
      { value: { es: '3 de 3', en: '3 for 3' }, label: { es: 'montas completas de Dalton Kasel en Chicago', en: 'qualified rides for Dalton Kasel in Chicago' }, source: M + 'news/pbr/dalton-kasel-climbs-pbr-world-standings/' },
      { value: same('8–10'), label: { es: 'de enero, Monster Energy Buck Off at the Garden, Nueva York', en: 'January, Monster Energy Buck Off at the Garden, New York' }, source: M + 'events/pbr-unleash-the-beast-tour/' },
    ],
    riders: ['Dalton Kasel', 'Kaique Pacheco'],
  },
  {
    slug: 'mma', name: { es: 'MMA', en: 'MMA' }, photo: 'harrison-walk', more: ['harrison-arms'],
    line: { es: 'Del oro olímpico en judo al cinturón de la UFC.', en: 'From Olympic judo gold to a UFC belt.' },
    body: [
      { es: 'Kayla Harrison ganó dos oros olímpicos en judo antes de ponerse unos guantes. En noviembre de 2026 defendió el título del peso gallo contra Amanda Nunes en el Madison Square Garden y la sometió en el cuarto asalto.', en: 'Kayla Harrison won two Olympic judo golds before putting gloves on. In November 2026 she defended the bantamweight title against Amanda Nunes at Madison Square Garden and submitted her in round four.' },
      { es: 'En el equipo oficial también están Justin Gaethje, Alex Pereira, Valentina Shevchenko, el mexicano Brandon Moreno y el ecuatoriano Marlon «Chito» Vera.', en: 'The official roster also lists Justin Gaethje, Alex Pereira, Valentina Shevchenko, Mexico’s Brandon Moreno and Ecuador’s Marlon “Chito” Vera.' },
    ],
    facts: [
      { value: { es: '19.740', en: '19,740' }, label: { es: 'espectadores en el UFC 334', en: 'people in the building at UFC 334' }, source: M + 'mma/kayla-harrison-defeats-amanda-nunes-to-retain-womens-bantamweight-championship-at-ufc-334/' },
      { value: same('1:29'), label: { es: 'del cuarto asalto, momento de la sumisión', en: 'into round four, when the submission came' }, source: M + 'mma/kayla-harrison-defeats-amanda-nunes-to-retain-womens-bantamweight-championship-at-ufc-334/' },
    ],
    riders: ['Kayla Harrison', 'Justin Gaethje', 'Alex Pereira', 'Valentina Shevchenko', 'Brandon Moreno', 'Marlon «Chito» Vera', 'Donald Cerrone', 'Daniel Cormier', 'Aaron Pico'],
  },
]
export const sport = (slug: string) => SPORTS.find(s => s.slug === slug)
