import { ATHLETES } from '@/content/athletes'
import { EVENTS, SERIES } from '@/content/events'
import { NEWS } from '@/content/news'
import { FAMILIES, PRODUCTS } from '@/content/products'
import { SPORTS } from '@/content/sports'
import { LANGS, day, href, isLang, tx } from '@/lib/i18n'

export const dynamic = 'force-static'
export const generateStaticParams = () => LANGS.map(lang => ({ lang }))

export type Hit = { kind: string; name: string; note: string; url: string; also: string }

/** Everything a visitor can look for, fetched the first time the search opens. */
export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) return new Response(null, { status: 404 })
  const t = tx(lang)
  const hits: Hit[] = [
    ...PRODUCTS.map(p => ({ kind: t('Bebidas', 'Drinks'), name: p.name, note: p.flavour[lang], url: href(lang, 'bebidas', p.slug), also: FAMILIES[p.family][lang] })),
    ...SPORTS.map(s => ({ kind: t('Deportes', 'Sports'), name: s.name[lang], note: s.line[lang], url: href(lang, 'deportes', s.slug), also: s.riders.join(' ') })),
    ...ATHLETES.map(a => ({ kind: t('Atletas', 'Athletes'), name: a.name, note: a.role[lang], url: href(lang, 'atletas', a.slug), also: a.country[lang] })),
    ...NEWS.map(n => ({ kind: t('Noticias', 'News'), name: n.title[lang], note: day(n.date, lang), url: href(lang, 'noticias', n.slug), also: n.lead[lang] })),
    ...EVENTS.map(e => ({ kind: t('Eventos', 'Events'), name: `${SERIES[e.series].name} ${e.name[lang]}`, note: `${day(e.from, lang)}, ${e.venue}`, url: `${href(lang, 'eventos')}#${e.id}`, also: `${e.city} ${e.state}` })),
  ]
  return Response.json(hits)
}
