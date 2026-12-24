import { dayAt, localMidnight } from '../content/events.ts'

const TZ = 'America/Los_Angeles', H = 3600000
/** Published phone hours of the Corona office: Monday to Friday, 8 to 17 local time. `next` is when that changes. */
export function office(now: Date): { open: boolean; next: Date } {
  for (let i = 0; i < 8; i++) {
    const day = dayAt(new Date(+now + i * 24 * H), TZ), week = new Date(day + 'T00:00:00Z').getUTCDay(), at = +localMidnight(day, TZ)
    if (week === 0 || week === 6) continue
    if (+now < at + 8 * H) return { open: false, next: new Date(at + 8 * H) }
    if (+now < at + 17 * H) return { open: true, next: new Date(at + 17 * H) }
  }
  throw new Error('no weekday in eight days')
}
