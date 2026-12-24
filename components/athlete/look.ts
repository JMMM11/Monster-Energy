import type { PhotoId } from '@/content/photos'

export type Tone = 'paper' | 'green' | 'black'
/** How each poster is printed: picture, ink, columns it takes on the wall and how crooked it was pasted. */
export const LOOK: Record<string, { pic?: PhotoId; focus?: string; tone: Tone; w: number; r: number }> = {
  'lando-norris': { pic: 'norris-helmet', focus: '42% 40%', tone: 'black', w: 5, r: -1.3 },
  'gabriel-medina': { pic: 'medina-portrait', focus: '50% 60%', tone: 'green', w: 4, r: 1 },
  'jeffrey-herlings': { tone: 'paper', w: 3, r: -1.8 },
  'vaughn-gittin-jr': { pic: 'gittin-smoke', focus: '48% 70%', tone: 'paper', w: 7, r: 0.8 },
  'kayla-harrison': { pic: 'harrison-arms', focus: '50% 20%', tone: 'black', w: 5, r: -1.1 },
  'cooper-webb': { tone: 'green', w: 3, r: 1.7 },
  'brittany-force': { pic: 'bforce-portrait', focus: '40% 16%', tone: 'paper', w: 4, r: -0.9 },
  'yago-dora': { pic: 'dora-spray', focus: '50% 42%', tone: 'green', w: 5, r: 1.2 },
  'daigo-saito': { pic: 'saito-smoke', focus: '46% 62%', tone: 'black', w: 6, r: -0.8 },
  'zoi-sadowski-synnott': { tone: 'paper', w: 3, r: 1.4 },
  'jamie-bestwick': { tone: 'green', w: 3, r: -1.5 },
}
