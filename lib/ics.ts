import { SERIES, type Event } from '../content/events.ts'
import type { Lang } from './i18n.ts'

const esc = (s: string) => s.replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n')
const plain = (iso: string) => iso.replaceAll('-', '')
const after = (iso: string) => new Date(Date.parse(iso + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10)
/** RFC 5545: lines are at most 75 bytes, continued with a space. */
function fold(line: string) {
  const out: string[] = []
  let cur = '', size = 0
  for (const ch of line) {
    const b = new TextEncoder().encode(ch).length
    if (size + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; size = 0 }
    cur += ch; size += b
  }
  return [...out, cur].join('\r\n ')
}

/** Whole-day entries: the organisers publish days, not gate times. The end day is exclusive. */
export function ics(events: Event[], lang: Lang, stamp = '20261224T000000Z') {
  const rows = events.flatMap(e => {
    const s = SERIES[e.series], what = `${s.full}: ${e.name[lang]}`
    return ['BEGIN:VEVENT', `UID:${e.id}-${e.from}@monster-energy-concept`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${plain(e.from)}`, `DTEND;VALUE=DATE:${plain(after(e.to))}`,
      `SUMMARY:${esc(what)}`, `LOCATION:${esc(`${e.venue}, ${e.city}, ${e.state}`)}`, `URL:${e.source}`, ...(e.official === 'cancelled' ? ['STATUS:CANCELLED'] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT']
  })
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Monster Energy concept//Calendar//' + lang.toUpperCase(), 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${lang === 'es' ? 'Calendario Monster Energy' : 'Monster Energy calendar'}`, ...rows, 'END:VCALENDAR', ''].map(fold).join('\r\n')
}
