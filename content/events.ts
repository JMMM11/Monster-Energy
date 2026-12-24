import { dates, type T } from '../lib/i18n.ts'

/* Calendar read on 24 Dec 2026 from the official Monster Energy events pages, supermotocross.com/schedule and
   supercrosslive.com/tickets. Press tables disagree on Denver (1 or 8 May); both official sites say 8 May. */

export type Series = 'sx' | 'pbr'
export const SERIES: Record<Series, { name: string; full: string; sport: string; url: string }> = {
  sx: { name: 'Supercross', full: 'Monster Energy Supercross', sport: 'motocross', url: 'https://www.supermotocross.com/schedule/' },
  pbr: { name: 'PBR', full: 'PBR Unleash The Beast', sport: 'bull-riding', url: 'https://www.pbr.com/tours/unleash-the-beast' },
}

export type Event = {
  id: string
  series: Series
  round?: number
  name: T
  venue: string
  city: string
  state: string
  /** local calendar days, inclusive */
  from: string
  to: string
  /** IANA zone of the venue: status changes at local midnight, never at the visitor's */
  tz: string
  /** set only when the organiser has confirmed it */
  official?: 'cancelled' | 'rescheduled'
  /** what sets this date apart from the other rounds */
  note?: T
  /** gets the wide black band in the calendar */
  big?: boolean
  source: string
}

const MON = 'https://www.monsterenergy.com/en-us/events/'
const SMX = 'https://www.supermotocross.com/schedule/'
const PT = 'America/Los_Angeles', MT = 'America/Phoenix', CT = 'America/Chicago', ET = 'America/New_York', RM = 'America/Denver'
const sx = (round: number, city: string, state: string, venue: string, day: string, tz: string, source = MON + 'monster-energy-supercross/', extra: Partial<Event> = {}): Event => ({
  id: `sx-${round}-${city.toLowerCase().replaceAll(' ', '-')}`, series: 'sx', round, name: { es: `${city}`, en: `${city}` }, venue, city, state, from: day, to: day, tz, source, ...extra,
})
const pbr = (city: string, state: string, venue: string, from: string, to: string, tz: string, name = city): Event => ({
  id: `pbr-${from}`, series: 'pbr', name: { es: name, en: name }, venue, city, state, from, to, tz, source: MON + 'pbr-unleash-the-beast-tour/',
})

const FIRST: Partial<Event> = { note: { es: 'Primera vez en esta ciudad', en: 'First time in this city' } }

export const EVENTS: Event[] = [
  pbr('Chicago', 'Illinois', 'United Center', '2026-12-19', '2026-12-20', CT),
  pbr('Boston', 'Massachusetts', 'TD Garden', '2027-01-02', '2027-01-03', ET),
  pbr('New York', 'New York', 'Madison Square Garden', '2027-01-08', '2027-01-10', ET, 'Monster Energy Buck Off at the Garden'),
  sx(1, 'Anaheim', 'California', 'Angel Stadium', '2027-01-09', PT, undefined, { big: true, note: { es: 'Abre la temporada', en: 'Season opener' } }),
  pbr('Pittsburgh', 'Pennsylvania', 'PPG Paints Arena', '2027-01-15', '2027-01-16', ET),
  sx(2, 'San Diego', 'California', 'Snapdragon Stadium', '2027-01-16', PT),
  pbr('Tampa', 'Florida', 'Benchmark International Arena', '2027-01-22', '2027-01-23', ET),
  sx(3, 'Anaheim', 'California', 'Angel Stadium', '2027-01-23', PT, undefined, { name: { es: 'Anaheim 2', en: 'Anaheim 2' } }),
  pbr('Sacramento', 'California', 'Golden 1 Center', '2027-01-29', '2027-01-31', PT),
  sx(4, 'San Antonio', 'Texas', 'Alamodome', '2027-01-30', CT, undefined, FIRST),
  sx(5, 'Tampa', 'Florida', 'Raymond James Stadium', '2027-02-06', ET),
  sx(6, 'Glendale', 'Arizona', 'State Farm Stadium', '2027-02-13', MT),
  sx(7, 'Detroit', 'Michigan', 'Ford Field', '2027-02-20', 'America/Detroit', SMX),
  sx(8, 'Arlington', 'Texas', 'AT&T Stadium', '2027-02-27', CT, SMX),
  sx(9, 'Daytona Beach', 'Florida', 'Daytona International Speedway', '2027-03-06', ET, SMX),
  sx(10, 'Indianapolis', 'Indiana', 'Lucas Oil Stadium', '2027-03-13', 'America/Indiana/Indianapolis', SMX),
  sx(11, 'Seattle', 'Washington', 'Lumen Field', '2027-03-20', PT, SMX),
  sx(12, 'Foxborough', 'Massachusetts', 'Gillette Stadium', '2027-04-03', ET, SMX),
  sx(13, 'Baltimore', 'Maryland', 'M&T Bank Stadium', '2027-04-10', ET, SMX, FIRST),
  sx(14, 'East Rutherford', 'New Jersey', 'MetLife Stadium', '2027-04-17', ET, SMX),
  sx(15, 'Pittsburgh', 'Pennsylvania', 'Acrisure Stadium', '2027-04-24', ET, SMX),
  sx(16, 'Denver', 'Colorado', 'Empower Field at Mile High', '2027-05-08', RM, SMX),
  sx(17, 'Salt Lake City', 'Utah', 'Rice-Eccles Stadium', '2027-05-15', RM, SMX, { big: true, note: { es: 'Final de temporada', en: 'Season finale' } }),
]

export type Status = 'soon' | 'live' | 'done' | 'cancelled' | 'rescheduled'

/** Calendar day at the venue, as YYYY-MM-DD. */
export const dayAt = (now: Date, tz: string) => dates('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)

export function statusOf(e: Event, now: Date): Status {
  if (e.official) return e.official
  const d = dayAt(now, e.tz)
  return d < e.from ? 'soon' : d > e.to ? 'done' : 'live'
}

/** Whole days between today at the venue and the first day of the event. */
export const daysTo = (e: Pick<Event, 'from' | 'tz'>, now: Date) => Math.round((Date.parse(e.from) - Date.parse(dayAt(now, e.tz))) / 86400000)

/** UTC instant of local midnight at the venue on a given day. */
export function localMidnight(day: string, tz: string) {
  const utc = new Date(`${day}T00:00:00Z`), n = 'numeric' as const
  const wall = (timeZone: string) => Date.parse(dates('en-US', { timeZone, year: n, month: n, day: n, hour: n, minute: n, second: n }).format(utc))
  return new Date(+utc + wall('UTC') - wall(tz))
}

export function countdown(target: Date, now: Date) {
  const s = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000))
  return { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60, over: s === 0 }
}
