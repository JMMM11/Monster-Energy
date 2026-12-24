import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Calendar, Ruler } from '@/components/event/Calendar'
import { Rush } from '@/components/ui/atoms'
import { Countdown, StatusTag } from '@/components/ui/Clock'
import { mono } from '@/components/ui/mono'
import { EVENTS, SERIES, statusOf } from '@/content/events'
import { photo } from '@/content/photos'
import { day, href, isLang, tx } from '@/lib/i18n'
import { jsonLd, meta } from '@/lib/seo'
import '@/components/event/event.css'

export const revalidate = 3600 // the ticket always shows the next date

export async function generateMetadata({ params }: PageProps<'/[lang]/eventos'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = tx(lang)
  return meta(lang, { section: 'eventos', title: t('Calendario de Supercross y PBR 2027', 'Supercross and PBR calendar 2027'), description: t('Las 17 rondas del Monster Energy Supercross y las paradas de la PBR Unleash The Beast: fecha, recinto, estado y archivo para tu calendario.', 'All 17 rounds of Monster Energy Supercross and the PBR Unleash The Beast stops: date, venue, status and a file for your calendar.'), image: '/media/og/eventos.jpg' })
}

export default async function Events({ params }: PageProps<'/[lang]/eventos'>) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const t = tx(lang), now = new Date(), ahead = EVENTS.filter(e => ['soon', 'live', 'rescheduled'].includes(statusOf(e, now))), next = ahead[0], pic = next && photo(next.series === 'sx' ? 'supercross' : 'bull')
  const range = next && (next.from === next.to ? day(next.from, lang) : new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-GB', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).formatRange(new Date(next.from), new Date(next.to)))
  return (
    <main id="main">
      <header className="ev-top"><h1>{next ? <><Rush text={t(`${ahead.length} fechas`, `${ahead.length} dates`)} em={5} /><Rush text={t('por delante', 'to go')} em={5.6} /></> : <Rush text={t('Temporada cerrada', 'Season over')} />}</h1></header>
      <div className="ev-sheet paper">
        {next && pic && (
          <article className={`ticket wrap ${mono.variable}`} aria-labelledby="next-h">
            <div className="tk-pic"><Image src={pic.src} alt={pic.alt[lang]} fill sizes="(max-width: 860px) 100vw, 32vw" quality={75} loading="eager" fetchPriority="high" style={{ objectPosition: pic.focus }} /></div>
            <div className="tk-main">
              <p className="tk-serie">{SERIES[next.series].full}{next.round ? t(`, ronda ${next.round}`, `, round ${next.round}`) : ''}</p>
              <h2 id="next-h"><Rush text={next.city} em={4.2} /></h2>
              <p>{next.venue}, {next.state}<br /><time dateTime={next.from}>{range}</time></p>
              <p className="tk-do"><a className="cta dark" href={next.source} target="_blank" rel="noreferrer">{t('Entradas e información', 'Tickets and information')}</a><a className="act" href={`${href(lang, 'eventos')}/ics/${next.id}.ics`} download>{t('Añadir al calendario', 'Add to calendar')}</a></p>
            </div>
            <div className="tk-stub"><StatusTag lang={lang} event={next} /><Countdown lang={lang} event={next} /></div>
          </article>
        )}
        <Ruler lang={lang} />
        <Calendar lang={lang} />
        <p className="wrap ev-all"><a className="cta dark" href={`${href(lang, 'eventos')}/ics/todo.ics`} download>{t('Descargar el calendario entero', 'Download the whole calendar')}</a><span>{t('Días publicados por los organizadores. Las horas de apertura todavía no están anunciadas.', 'Days as published by the organisers. Gate times have not been announced yet.')}</span></p>
      </div>
      <script {...jsonLd({ '@context': 'https://schema.org', '@graph': ahead.map(e => ({ '@type': 'SportsEvent', name: `${SERIES[e.series].full}: ${e.name[lang]}`, startDate: e.from, endDate: e.to, eventStatus: `https://schema.org/${e.official === 'cancelled' ? 'EventCancelled' : e.official === 'rescheduled' ? 'EventRescheduled' : 'EventScheduled'}`, location: { '@type': 'Place', name: e.venue, address: { '@type': 'PostalAddress', addressLocality: e.city, addressRegion: e.state, addressCountry: 'US' } }, url: e.source })) })} />
    </main>
  )
}
