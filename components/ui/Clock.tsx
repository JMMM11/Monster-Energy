'use client'
import { useSyncExternalStore } from 'react'
import { countdown, daysTo, localMidnight, statusOf, type Event, type Status } from '@/content/events'
import { tx, type Lang, type T } from '@/lib/i18n'
import './clock.css'

// one timer for every clock on the page; the server and the first paint use null so nothing mismatches
let now = 0
const subs = new Set<() => void>()
let timer: ReturnType<typeof setInterval> | undefined
function subscribe(f: () => void) {
  subs.add(f)
  if (!timer) { now = Date.now(); timer = setInterval(() => { now = Date.now(); subs.forEach(s => s()) }, 1000) }
  return () => { subs.delete(f); if (!subs.size) { clearInterval(timer); timer = undefined; now = 0 } }
}
/** The time, rounded down to the step the caller cares about, so a list of dates is not drawn again every second. */
export const useNow = (step = 60000) => useSyncExternalStore(subscribe, () => Math.floor((now || (now = Date.now())) / step) * step, () => null)

export const STATUS: Record<Status, T> = {
  soon: { es: 'Próximamente', en: 'Coming up' }, live: { es: 'En curso', en: 'Under way' }, done: { es: 'Terminado', en: 'Finished' },
  cancelled: { es: 'Cancelado', en: 'Cancelled' }, rescheduled: { es: 'Cambio de fecha', en: 'New date' },
}

/** Days left to local midnight at the venue: organisers have not published gate times. Turns into the status when the day comes. */
export function Countdown({ lang, event }: { lang: Lang; event: Pick<Event, 'from' | 'to' | 'tz' | 'official'> }) {
  const t = tx(lang), at = useNow(1000)
  const s = at === null ? 'soon' : statusOf(event as Event, new Date(at))
  if (s !== 'soon') return <p className="clock-over">{STATUS[s][lang]}</p>
  const c = at === null ? null : countdown(localMidnight(event.from, event.tz), new Date(at))
  const cells: [number | undefined, string][] = [[c?.days, t('días', 'days')], [c?.hours, t('horas', 'hours')], [c?.minutes, t('minutos', 'minutes')], [c?.seconds, t('segundos', 'seconds')]]
  return (
    <div className="clock" role="timer" aria-label={c ? t(`Faltan ${c.days} días y ${c.hours} horas`, `${c.days} days and ${c.hours} hours to go`) : undefined}>
      {cells.map(([n, l]) => <span key={l} aria-hidden="true"><b>{n === undefined ? '00' : String(n).padStart(2, '0')}</b>{l}</span>)}
    </div>
  )
}

export function StatusTag({ lang, event }: { lang: Lang; event: Pick<Event, 'from' | 'to' | 'tz' | 'official'> }) {
  const at = useNow(), s = at === null ? (event.official ?? 'soon') : statusOf(event as Event, new Date(at))
  return <span className="status" data-s={s}>{STATUS[s][lang]}</span>
}

/** Days to go while there are any; the tag appears only when there is something else to say. */
export function When({ lang, event }: { lang: Lang; event: Event }) {
  const t = tx(lang), at = useNow()
  if (at === null || statusOf(event, new Date(at)) !== 'soon') return <StatusTag lang={lang} event={event} />
  const n = daysTo(event, new Date(at))
  return <b className="in">{n === 1 ? t('mañana', 'tomorrow') : t(`en ${n} días`, `in ${n} days`)}</b>
}
