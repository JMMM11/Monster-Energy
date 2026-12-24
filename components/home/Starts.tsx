import Image from 'next/image'
import Link from 'next/link'
import { Countdown } from '@/components/ui/Clock'
import { EVENTS, SERIES, statusOf } from '@/content/events'
import { photo } from '@/content/photos'
import { day, href, tx, type Lang } from '@/lib/i18n'
import './starts.css'

/** Calendar printed on torn paper: the next race big, the following ones as a start list. */
export function Starts({ lang }: { lang: Lang }) {
  const t = tx(lang), now = new Date()
  const ahead = EVENTS.filter(e => ['soon', 'live', 'rescheduled'].includes(statusOf(e, now))), [first, ...rest] = ahead
  if (!first) return null
  const [d, m] = [day(first.from, lang, { day: '2-digit' }), day(first.from, lang, { month: 'long' })], pic = photo(first.series === 'sx' ? 'roost' : 'bull')
  return (
    <section className="starts paper" aria-labelledby="starts-h">
      <div className="wrap starts-in">
        <div className="st-next">
          <h2 id="starts-h">{t('Próxima salida', 'Next gate drop')}</h2>
          <p className="st-date"><b>{d}</b><span>{m}<br />{day(first.from, lang, { year: 'numeric' })}</span></p>
          <p className="st-where"><b>{first.name[lang]}</b>{first.venue}, {first.state}. {SERIES[first.series].full}{first.round ? t(`, ronda ${first.round}`, `, round ${first.round}`) : ''}.</p>
          <Countdown lang={lang} event={first} />
        </div>
        <figure className="st-pic"><Image src={pic.src} alt={pic.alt[lang]} fill sizes="(max-width: 860px) 100vw, 46vw" quality={75} style={{ objectPosition: pic.focus }} /></figure>
        <div className="st-list">
          <table>
            <caption className="vh">{t('Siguientes fechas', 'Next dates')}</caption>
            <thead className="vh"><tr><th>{t('Fecha', 'Date')}</th><th>{t('Ciudad', 'City')}</th><th>{t('Recinto', 'Venue')}</th><th>{t('Serie', 'Series')}</th></tr></thead>
            <tbody>
              {rest.slice(0, 6).map(e => (
                <tr key={e.id}>
                  <th scope="row">{day(e.from, lang, { day: '2-digit', month: 'short' }).replace('.', '')}</th>
                  <td><Link href={`${href(lang, 'eventos')}#${e.id}`}>{e.name[lang]}</Link></td><td>{e.venue}</td><td>{SERIES[e.series].name}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link className="cta dark" href={href(lang, 'eventos')}>{t(`Las ${ahead.length} fechas`, `All ${ahead.length} dates`)}</Link>
        </div>
      </div>
    </section>
  )
}
