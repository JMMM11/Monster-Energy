import type { MetadataRoute } from 'next'
import { ATHLETES } from '@/content/athletes'
import { NEWS } from '@/content/news'
import { PRODUCTS } from '@/content/products'
import { SPORTS } from '@/content/sports'
import { EN_PATHS, LANGS, href, type Section } from '@/lib/i18n'

/** Every page once per language, each entry naming its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL ?? 'http://localhost:3000'
  const slugs: Partial<Record<Section, { slug: string }[]>> = { bebidas: PRODUCTS, deportes: SPORTS, atletas: ATHLETES, noticias: NEWS }
  const pages: [Section?, string?][] = [[], ...(Object.keys(EN_PATHS) as Section[]).flatMap((s): [Section, string?][] => [[s], ...(slugs[s] ?? []).map((x): [Section, string] => [s, x.slug])])]
  return pages.flatMap(([section, slug]) => LANGS.map(lang => ({ url: base + href(lang, section, slug), alternates: { languages: Object.fromEntries(LANGS.map(l => [l, base + href(l, section, slug)])) } })))
}
