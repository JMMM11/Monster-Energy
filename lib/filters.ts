import { FAMILIES, HUES, TASTES, type Family, type Hue, type Product, type Taste } from '../content/products.ts'
import type { Lang } from './i18n.ts'

/** Catalogue filters. They live in the address, so a selection can be shared and survives going back. */
export type Filters = { family?: Family; taste?: Taste; hue?: Hue; free?: true; market?: 'ES' | 'US' }
const NAMES: Record<keyof Filters, Record<Lang, string>> = {
  family: { es: 'familia', en: 'family' }, taste: { es: 'sabor', en: 'taste' }, hue: { es: 'color', en: 'colour' }, free: { es: 'sin-azucares', en: 'zero-sugar' }, market: { es: 'mercado', en: 'market' },
}
const known = <K extends string>(o: Record<K, unknown>, v: string | null) => (v && Object.hasOwn(o, v) ? (v as K) : undefined)

export function read(q: { get(k: string): string | null }, lang: Lang): Filters {
  const v = (k: keyof Filters) => q.get(NAMES[k][lang]), m = v('market')?.toUpperCase()
  const f: Filters = { family: known(FAMILIES, v('family')), taste: known(TASTES, v('taste')), hue: known(HUES, v('hue')), free: v('free') === '1' || undefined, market: m === 'ES' || m === 'US' ? m : undefined }
  return Object.fromEntries(Object.entries(f).filter(([, x]) => x !== undefined))
}
export function write(f: Filters, lang: Lang) {
  const q = new URLSearchParams()
  for (const k of Object.keys(NAMES) as (keyof Filters)[]) if (f[k]) q.set(NAMES[k][lang], f[k] === true ? '1' : f[k].toLowerCase())
  return q.size ? `?${q}` : ''
}
export const matches = (p: Product, f: Filters) =>
  (!f.family || p.family === f.family) && (!f.taste || p.tastes.includes(f.taste)) && (!f.hue || p.hue === f.hue) && (!f.free || p.sugarFree) && (!f.market || p.sizes.some(s => s.includes(`(${f.market})`)))

/** Which of n cards take two columns, so that a four-column wall always ends in a full row. */
export function wides(n: number) {
  const out = new Set<number>()
  if (n < 3) { for (let i = 0; i < n; i++) out.add(i); return out }
  let w = (4 - (n % 4)) % 4
  if (3 * (w + 4) <= n) w += 4
  for (let r = 0; r < w; r++) {
    let i = Math.min(r % 2 ? 3 * r + 2 : 3 * r, n - 1)
    while (out.has(i)) i--
    out.add(i)
  }
  return out
}
