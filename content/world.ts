import type { T } from '../lib/i18n.ts'
import type { PhotoId } from './photos.ts'

/* Dates: Wikipedia, "Monster Beverage" and "Monster Energy", revisions of November 2026.
   Names: official roster page. Aluminium and trees: official sustainability page. All read on 24 Dec 2026. */

export type Year = { year: number; title: T; text: T; photo?: PhotoId }
export const YEARS: Year[] = [
  { year: 1935, title: { es: 'Antes de la garra hubo zumo', en: 'Before the claw there was juice' }, text: { es: 'Hubert Hansen y sus tres hijos venden zumo fresco a los estudios de cine del sur de California.', en: 'Hubert Hansen and his three sons sell fresh juice to the film studios of Southern California.' } },
  { year: 1997, title: { es: 'El zumo pide cafeína', en: 'The juice wants caffeine' }, text: { es: 'La casa ya se llama Hansen Natural y saca su primera bebida energética: Hansen’s Energy.', en: 'The house is now called Hansen Natural and puts out its first energy drink: Hansen’s Energy.' } },
  { year: 2002, title: { es: 'Sale la lata negra', en: 'Out comes the black can' }, text: { es: 'El 18 de abril llega Monster Energy desde Corona, California. Hay un solo sabor, el original.', en: 'Monster Energy arrives on 18 April from Corona, California. There is one flavour, the original.' } },
  { year: 2012, title: { es: 'La empresa se cambia el nombre', en: 'The company changes its name' }, text: { es: 'Hansen Natural pasa a llamarse Monster Beverage el 5 de enero. En noviembre firma con la PBR, la liga de monta de toros.', en: 'Hansen Natural becomes Monster Beverage on 5 January. In November it signs with the PBR, the bull riding league.' }, photo: 'bull' },
  { year: 2015, title: { es: 'Entra Coca-Cola', en: 'Coca-Cola buys in' }, text: { es: 'Paga 2.150 millones de dólares por el 16,7 % de Monster Beverage.', en: 'It pays 2.15 billion dollars for 16.7% of Monster Beverage.' } },
  { year: 2018, title: { es: 'Los toros llevan el lema', en: 'The bulls wear the motto' }, text: { es: 'La gira principal de la PBR pasa a llamarse Unleash The Beast.', en: 'The PBR’s premier tour is renamed Unleash The Beast.' }, photo: 'pbr-arena' },
  { year: 2024, title: { es: 'La garra se sube al McLaren', en: 'The claw gets on the McLaren' }, text: { es: 'Desde 2010 iba en el Mercedes. La garra cambia de equipo en la Fórmula 1 y Lando Norris estrena lata propia.', en: 'It had been on the Mercedes since 2010. The claw changes teams in Formula 1 and Lando Norris gets a can of his own.' }, photo: 'norris-sparks' },
  { year: 2026, title: { es: 'Más de 300 sabores', en: 'More than 300 flavours' }, text: { es: 'Es la cuenta mundial de marzo. Aquí están diecinueve.', en: 'That is the worldwide count in March. Nineteen of them are here.' } },
]

/** One line of the bill per row, as they stand on the official roster. */
export const BILL = [['Suicidal Tendencies'], ['Anthrax', 'Madball'], ['Benny The Butcher'], ['Statik Selektah', 'N.O.R.E.'], ['HoodCelebrityy', 'Cipha Sounds'], ['DJ Envy', 'DJ EFN', 'DJ Stakz', 'Hirie']]
