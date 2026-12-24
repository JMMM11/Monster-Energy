import type { NavData } from '@/components/site/Header'
import { photo } from '@/content/photos'
import { FAMILIES, PRODUCTS, product, type Family } from '@/content/products'
import { SPORTS } from '@/content/sports'
import type { Lang } from './i18n'

/** The few fields the header needs, so the full content stays on the server. */
export function navData(lang: Lang): NavData {
  const star = product('mango-loco')!
  return {
    families: (Object.keys(FAMILIES) as Family[]).map(id => ({ id, name: FAMILIES[id][lang], n: PRODUCTS.filter(p => p.family === id).length })),
    drinks: PRODUCTS.filter(p => p.photo).map(p => ({ slug: p.slug, name: p.name, family: p.family })),
    star: { slug: star.slug, name: star.name, line: star.flavour[lang], stage: star.stage },
    sports: SPORTS.map(s => ({ slug: s.slug, name: s.name[lang], line: s.line[lang], src: photo(s.photo).src, focus: photo(s.photo).focus })),
  }
}
