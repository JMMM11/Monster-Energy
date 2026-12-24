import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Activity } from 'react'
import { Broadcast } from '@/components/sport/Broadcast'
import { Flight } from '@/components/sport/Flight'
import { Stack } from '@/components/sport/Stack'
import { Rush } from '@/components/ui/atoms'
import { EVENTS, statusOf } from '@/content/events'
import { photo } from '@/content/photos'
import { RESULTS } from '@/content/results'
import { SPORTS, sport } from '@/content/sports'
import { day, href, isLang, tx } from '@/lib/i18n'
import { meta } from '@/lib/seo'
import '@/components/sport/sport.css'

export const revalidate = 3600 // names the next date on the calendar

export async function generateMetadata({ params }: PageProps<'/[lang]/deportes'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'deportes', title: t('Deportes: diez maneras de mancharse', 'Sports: ten ways to get dirty'), description: t('Motocross, drift, surf, skate, BMX, MTB, snowboard, esports, toros y MMA: quién lleva la garra y cómo acabó 2026.', 'Motocross, drifting, surf, skate, BMX, MTB, snowboard, esports, bull riding and MMA: who wears the claw and how 2026 ended.'), image: '/media/og/deportes.jpg' })
}

export default async function Sports({ params }: PageProps<'/[lang]/deportes'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), now = new Date(), next = EVENTS.find(e => ['soon', 'live'].includes(statusOf(e, now))), ahead = EVENTS.filter(e => ['soon', 'live', 'rescheduled'].includes(statusOf(e, now))).length
  const lines = t('Diez|maneras de|mancharse', 'Ten|ways to|get dirty').split('|'), rider = photo('fmx')
  return (
    <main id="main">
      <Flight src="/media/cutouts/fmx.webp" alt={rider.alt[lang]} caption={t('Maikel Melero en una exhibición de freestyle, 2013.', 'Maikel Melero at a freestyle show, 2013.')} title={
        <h1>
          <span className="vh">{lines.join(' ')}</span>
          <span className="fl-wide" aria-hidden="true"><Rush hidden text={t('Diez maneras', 'Ten ways')} em={6.2} /><Rush hidden text={t('de mancharse', 'to get dirty')} em={6.2} /></span>
          <span className="fl-tall" aria-hidden="true">{lines.map(l => <Rush key={l} hidden text={l} em={4.9} />)}</span>
        </h1>
      }>
        <p className="fl-lead">{t('Tierra, sal, goma quemada y serrín. Dentro de cada deporte: quién corre, qué ganó en 2026 y cuándo vuelve.', 'Dirt, salt, burnt rubber and sawdust. Inside each sport: who rides, what they won in 2026 and when they are back.')}</p>
      </Flight>
      <Activity><Stack lang={lang} items={SPORTS.map(s => ({ slug: s.slug, name: s.name[lang], line: s.line[lang], src: photo(s.photo).src, focus: photo(s.photo).focus, facts: s.facts.slice(0, 2).map(f => ({ value: f.value[lang], label: f.label[lang] })) }))} /></Activity>
      <Activity><Broadcast lang={lang} feeds={RESULTS.map(r => ({
        id: r.id, tab: r.tab[lang], title: r.title[lang], where: r.where[lang], src: photo(r.photo).src, focus: photo(r.photo).focus, caption: photo(r.photo).alt[lang], sport: r.sport, sportName: sport(r.sport)!.name[lang], source: r.source,
        rows: r.rows.map(x => ({ pos: x.pos, name: x.name, note: x.note[lang], value: x.value[lang] })),
      }))} /></Activity>
      {next && (
        <section className="sp-out" aria-labelledby="out-h">
          <h2 id="out-h"><Rush text={t(`Ahora toca ${next.city}`, `${next.city} is next`)} /></h2>
          <div className="wrap">
            <p>{next.venue}, {day(next.from, lang)}. {t(`Quedan ${ahead} fechas en el calendario.`, `${ahead} dates left on the calendar.`)}</p><Link className="cta dark" href={href(lang, 'eventos')}>{t('Abrir el calendario', 'Open the calendar')}</Link>
          </div>
        </section>
      )}
    </main>
  )
}
