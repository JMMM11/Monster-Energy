'use client'
import { Activity, type CSSProperties } from 'react'
import { useNow, When } from '@/components/ui/Clock'
import { Rush } from '@/components/ui/atoms'
import { Choice } from '@/components/ui/Choice'
import { EVENTS, SERIES, statusOf, type Event, type Series } from '@/content/events'
import { day, href, tx, type Lang } from '@/lib/i18n'
import { useQuery } from '@/lib/query'

const DAY = 86400000, at = (iso: string) => Date.parse(iso + 'T00:00:00Z')
const T0 = at('2026-12-14'), SPAN = at('2027-05-24') - T0, x = (ms: number) => ((ms - T0) / SPAN) * 100
const MONTHS = ['2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05']

/** The season on a rule: a tick per week, a mark per date. Each mark jumps to its row. */
export function Ruler({ lang }: { lang: Lang }) {
  const t = tx(lang), now = useNow()
  return (
    <nav className="ruler" aria-label={t('Temporada de un vistazo', 'Season at a glance')}>
      <div className="ru-in">
        {MONTHS.map(m => <span key={m} className="ru-m" style={{ left: `${Math.max(0, x(at(m + '-01')))}%` }}>{day(m + '-01', lang, { month: 'long' })}</span>)}
        {(['sx', 'pbr'] as const).map(s => (
          <ul key={s} data-series={s}>
            {EVENTS.filter(e => e.series === s).map(e => <li key={e.id} style={{ left: `${x(at(e.from))}%`, width: `${(x(at(e.to) + DAY) - x(at(e.from)))}%` }}><a href={`#${e.id}`} title={`${e.name[lang]}, ${day(e.from, lang, { day: 'numeric', month: 'long' })}`}><span className="vh">{SERIES[s].name}, {e.name[lang]}, </span>{day(e.from, lang, { day: 'numeric' })}</a></li>)}
          </ul>
        ))}
        {now !== null && now > T0 && now < T0 + SPAN && <i className="ru-now" style={{ left: `${x(now)}%` }}><b>{t('Hoy', 'Today')}</b></i>}
      </div>
    </nav>
  )
}

/** Every date as it comes in the HTML, narrowed by the filters in the address. */
export function Calendar({ lang }: { lang: Lang }) {
  const t = tx(lang), now = useNow()
  const states = [...new Set(EVENTS.map(e => e.state))].sort()
  const [series, setSeries] = useQuery(t('serie', 'series'), ['sx', 'pbr']), [month, setMonth] = useQuery(t('mes', 'month'), MONTHS), [state, setState] = useQuery(t('estado', 'state'), states)
  const fits = (e: Event, s = series) => (!s || e.series === s) && (!month || e.from.startsWith(month)) && (!state || e.state === state)
  const list = EVENTS.filter(e => fits(e)), over = (e: Event) => now !== null && statusOf(e, new Date(now)) === 'done', used = Boolean(series || month || state)
  const clear = () => { setSeries(''); setMonth(''); setState('') }
  return (
    <>
      <form className="wrap ev-bar" data-js="" onSubmit={e => e.preventDefault()} aria-label={t('Filtros del calendario', 'Calendar filters')}>
        <Choice legend={t('Serie', 'Series')} name="series" value={series} onChange={setSeries} options={[{ value: '', label: t('Todo', 'Everything'), n: EVENTS.filter(e => fits(e, '')).length }, ...(Object.keys(SERIES) as Series[]).map(s => ({ value: s, label: SERIES[s].name, n: EVENTS.filter(e => fits(e, s)).length }))]} />
        <label>{t('Mes', 'Month')}<select value={month} onChange={e => setMonth(e.target.value)}><option value="">{t('Todos', 'Any')}</option>{MONTHS.map(m => <option key={m} value={m}>{day(m + '-01', lang, { month: 'long', year: 'numeric' })}</option>)}</select></label>
        <label>{t('Estado', 'State')}<select value={state} onChange={e => setState(e.target.value)}><option value="">{t('Todos', 'Any')}</option>{states.map(s => <option key={s}>{s}</option>)}</select></label>
        <p aria-live="polite">{list.length === 1 ? t('1 fecha', '1 date') : t(`${list.length} fechas`, `${list.length} dates`)}{used && <button type="button" className="link" onClick={clear}>{t('Quitar los filtros', 'Clear the filters')}</button>}</p>
      </form>
      {list.length ? <Months lang={lang} list={list.filter(e => !over(e))} past={list.filter(over)} /> : (
        <div className="wrap ev-none"><h2>{t('Ese día no se corre', 'No racing that day')}</h2><p>{t('No hay fechas con esa mezcla de serie, mes y estado.', 'No dates match that mix of series, month and state.')}</p><button type="button" className="cta dark" onClick={clear}>{t('Quitar los filtros', 'Clear the filters')}</button></div>
      )}
    </>
  )
}

function Months({ lang, list, past }: { lang: Lang; list: Event[]; past: Event[] }) {
  const t = tx(lang), months = [...new Set(list.map(e => e.from.slice(0, 7)))]
  return (
    <div className="wrap ev-months">
      {months.map(m => {
        const rows = list.filter(e => e.from.startsWith(m))
        return (
          <Activity key={m}>
            <section aria-labelledby={`m-${m}`} style={{ '--n': rows.length } as CSSProperties}>
              <h2 id={`m-${m}`}>{day(m + '-01', lang, { month: 'long' })}</h2>
              <ol>{rows.map(e => <Row key={e.id} lang={lang} e={e} />)}</ol>
            </section>
          </Activity>
        )
      })}
      {past.length > 0 && <details className="ev-past"><summary>{past.length === 1 ? t('Ya pasó una fecha', 'One date is over') : t(`Ya pasaron ${past.length} fechas`, `${past.length} dates are over`)}</summary><ol>{past.map(e => <Row key={e.id} lang={lang} e={e} />)}</ol></details>}
    </div>
  )
}

function Row({ lang, e }: { lang: Lang; e: Event }) {
  const t = tx(lang), s = SERIES[e.series], d = (iso: string) => day(iso, lang, { day: '2-digit' })
  return (
    <li id={e.id} className="ev" data-big={e.big ? '' : undefined}>
      <time dateTime={e.from}><b>{d(e.from)}{e.to !== e.from && <small>–{d(e.to)}</small>}</b><span>{day(e.from, lang, { weekday: 'long' })}</span></time>
      <div className="ev-what">
        <h3><a href={e.source} target="_blank" rel="noreferrer">{e.big ? <Rush text={e.name[lang]} em={6.6} /> : e.name[lang]}</a></h3>
        <p>{e.venue}{e.name[lang].startsWith(e.city) ? '' : `, ${e.city}`}, {e.state}</p>
      </div>
      <p className="ev-serie"><b>{s.name}{e.round ? t(`, ronda ${e.round}`, `, round ${e.round}`) : ''}</b>{e.note && <span className="status">{e.note[lang]}</span>}</p>
      <p className="ev-do"><When lang={lang} event={e} /><a className="link" href={`${href(lang, 'eventos')}/ics/${e.id}.ics`} download aria-label={t(`Añadir al calendario: ${e.name[lang]}`, `Add to calendar: ${e.name[lang]}`)}>{t('Añadir al calendario', 'Add to calendar')}</a></p>
    </li>
  )
}
