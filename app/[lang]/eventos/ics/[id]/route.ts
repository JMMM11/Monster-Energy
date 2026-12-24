import { EVENTS } from '@/content/events'
import { LANGS, isLang } from '@/lib/i18n'
import { ics } from '@/lib/ics'

export const dynamic = 'force-static'
export const generateStaticParams = () => LANGS.flatMap(lang => ['todo', ...EVENTS.map(e => e.id)].map(id => ({ lang, id: `${id}.ics` })))

/** /eventos/ics/sx-1-anaheim.ics, or todo.ics for the whole calendar. */
export async function GET(_: Request, { params }: { params: Promise<{ lang: string; id: string }> }) {
  const { lang, id } = await params, key = id.replace(/\.ics$/, ''), list = key === 'todo' ? EVENTS : EVENTS.filter(e => e.id === key)
  if (!isLang(lang) || !list.length) return new Response('Not found', { status: 404 })
  return new Response(ics(list, lang), { headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `attachment; filename="${key}.ics"` } })
}
