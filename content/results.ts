import type { T } from '../lib/i18n.ts'
import type { PhotoId } from './photos.ts'

/* 2026 results as published by the page linked in each one (read 24 Dec 2026). `pos` is the real finishing position. */

export type Row = { pos: number; name: string; note: T; value: T }
export type Result = { id: string; sport: string; tab: T; title: T; where: T; photo: PhotoId; rows: Row[]; source: string }

const M = 'https://www.monsterenergy.com/en-us/'
const same = (s: string): T => ({ es: s, en: s })

export const RESULTS: Result[] = [
  {
    id: 'surf', sport: 'surf', tab: { es: 'Surf', en: 'Surf' }, title: { es: 'La serie que decidió el mundial', en: 'The heat that settled the title' }, where: { es: 'Pipeline, Hawái, diciembre', en: 'Pipeline, Hawaii, December' }, photo: 'medina-cutback',
    rows: [
      { pos: 1, name: 'Gabriel Medina', note: { es: 'campeón del mundo', en: 'world champion' }, value: { es: '12,50', en: '12.50' } },
      { pos: 2, name: 'Ethan Ewing', note: { es: 'abrió con un 9', en: 'opened with a 9' }, value: { es: '10,27', en: '10.27' } },
    ],
    source: M + 'surf/gabriel-medina-wins-4th-world-title/',
  },
  {
    id: 'supercross', sport: 'motocross', tab: same('Supercross'), title: { es: 'Supercross 450, general', en: 'Supercross 450, overall' }, where: { es: 'Final de temporada, Salt Lake City', en: 'Season finale, Salt Lake City' }, photo: 'supercross',
    rows: [
      { pos: 1, name: 'Ken Roczen', note: same('Suzuki'), value: same('349') }, { pos: 2, name: 'Hunter Lawrence', note: same('Honda'), value: same('346') }, { pos: 3, name: 'Cooper Webb', note: same('Yamaha'), value: same('315') },
      { pos: 4, name: 'Eli Tomac', note: same('KTM'), value: same('275') }, { pos: 5, name: 'Justin Cooper', note: same('Yamaha'), value: same('273') },
    ],
    source: 'https://ultimatemotorcycling.com/2026/10/03/2027-supercross-schedule-17-rounds-dates-venues-tickets/',
  },
  {
    id: 'mxgp', sport: 'motocross', tab: same('MXGP'), title: { es: 'Mundial de MXGP, general', en: 'MXGP world championship, overall' }, where: { es: 'Última prueba en Darwin, septiembre', en: 'Last round in Darwin, September' }, photo: 'mudpack',
    rows: [
      { pos: 1, name: 'Jeffrey Herlings', note: { es: 'sexto título', en: 'sixth title' }, value: same('973') }, { pos: 2, name: 'Romain Febvre', note: { es: 'segundo', en: 'second' }, value: same('−168') },
    ],
    source: M + '2-wheel/herlings-puts-bow-on-mxgp-title-with-1-1-finish-at-darwin/',
  },
  {
    id: 'mtb', sport: 'mtb', tab: same('MTB'), title: { es: 'Cross-country, última carrera', en: 'Cross-country, last race' }, where: { es: 'Lake Placid, octubre', en: 'Lake Placid, October' }, photo: 'mtb-forest',
    rows: [
      { pos: 1, name: 'Charlie Aldridge', note: { es: 'por centímetros', en: 'by inches' }, value: same('1:23:21') }, { pos: 2, name: 'Filippo Colombo', note: { es: 'mismo tiempo', en: 'same time' }, value: same('1:23:21') },
      { pos: 5, name: 'Luca Martin', note: { es: 'gana la general', en: 'wins the overall' }, value: { es: '1.999 pts', en: '1,999 pts' } },
    ],
    source: M + 'bike/monster-energy-team-riders-claim-victories-and-championship-titles-at-2026-whoop-uci-mountain-bike-world-series-lake-placid/',
  },
  {
    id: 'mma', sport: 'mma', tab: same('UFC 334'), title: { es: 'Título del peso gallo', en: 'Bantamweight title' }, where: { es: 'Madison Square Garden, noviembre', en: 'Madison Square Garden, November' }, photo: 'harrison-walk',
    rows: [
      { pos: 1, name: 'Kayla Harrison', note: { es: 'gana por mataleón', en: 'wins by rear-naked choke' }, value: same('SUB') }, { pos: 2, name: 'Amanda Nunes', note: { es: 'se rinde en el cuarto asalto', en: 'taps in round four' }, value: same('1:29') },
    ],
    source: M + 'mma/kayla-harrison-defeats-amanda-nunes-to-retain-womens-bantamweight-championship-at-ufc-334/',
  },
  {
    id: 'cod', sport: 'esports', tab: same('Call of Duty'), title: { es: 'Launch Invitational, final', en: 'Launch Invitational, final' }, where: { es: 'En línea, 8 de noviembre', en: 'Online, 8 November' }, photo: 'arena',
    rows: [
      { pos: 1, name: 'Toronto KOI', note: { es: 'campeón', en: 'winners' }, value: same('4') }, { pos: 2, name: 'Paris Gentle Mates', note: { es: 'finalista', en: 'runners-up' }, value: same('1') },
    ],
    source: 'https://rg.org/news/esports/toronto-koi-beat-paris-gentle-mates-launch-invitational-2027-grand-final',
  },
]
