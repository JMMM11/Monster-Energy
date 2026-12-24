export const LANGS = ['es', 'en'] as const
export type Lang = (typeof LANGS)[number]
export type T = { es: string; en: string }
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v)

// Folder names are Spanish; English visitors see translated paths (next.config.ts rewrites them back).
export const EN_PATHS = {
  bebidas: 'drinks', deportes: 'sports', atletas: 'athletes', eventos: 'events', noticias: 'news',
  'monster-world': 'monster-world', faq: 'faq', contacto: 'contact', legal: 'legal', creditos: 'credits',
} as const
export type Section = keyof typeof EN_PATHS

export function href(lang: Lang, section?: Section, slug?: string) {
  const parts = lang === 'en' ? ['en', section && EN_PATHS[section], slug] : [section, slug]
  return '/' + parts.filter(Boolean).join('/')
}

/** Copy lives next to the markup that shows it: `const t = tx(lang); t('Bebidas', 'Drinks')`. */
export const tx = (lang: Lang) => (es: string, en: string) => (lang === 'es' ? es : en)

const LOCALE = { es: 'es-ES', en: 'en-GB' }, made = new Map<string, Intl.DateTimeFormat>(), nums: Partial<Record<Lang, Intl.NumberFormat>> = {}
/** Building a formatter costs far more than using it, and the calendar asks for hundreds: each one is made once. */
export function dates(locale: string, o: Intl.DateTimeFormatOptions) {
  const key = locale + JSON.stringify(o), f = made.get(key) ?? new Intl.DateTimeFormat(locale, o)
  made.set(key, f)
  return f
}
/** Calendar days are plain YYYY-MM-DD strings, so they are formatted in UTC and never shift. */
export const day = (iso: string, lang: Lang, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  dates(LOCALE[lang], { timeZone: 'UTC', ...o }).format(new Date(iso + 'T00:00:00Z'))
export const num = (n: number, lang: Lang) => (nums[lang] ??= new Intl.NumberFormat(LOCALE[lang], { useGrouping: 'always' })).format(n)
