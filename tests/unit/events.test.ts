import assert from 'node:assert/strict'
import { test } from 'node:test'
import { EVENTS, countdown, daysTo, localMidnight, statusOf } from '../../content/events.ts'
import { office } from '../../lib/hours.ts'
import { ics } from '../../lib/ics.ts'

const anaheim = EVENTS.find(e => e.id === 'sx-1-anaheim')!

test('an event changes state at midnight where it happens, not where it is read', () => {
  assert.equal(statusOf(anaheim, new Date('2027-01-09T07:59:00Z')), 'soon') // still the 8th in California
  assert.equal(statusOf(anaheim, new Date('2027-01-09T08:01:00Z')), 'live')
  assert.equal(statusOf(anaheim, new Date('2027-01-10T08:01:00Z')), 'done')
  assert.equal(statusOf({ ...anaheim, official: 'cancelled' }, new Date('2020-01-01')), 'cancelled')
})
test('local midnight follows daylight saving', () => {
  assert.equal(localMidnight('2027-01-09', 'America/Los_Angeles').toISOString(), '2027-01-09T08:00:00.000Z')
  assert.equal(localMidnight('2027-05-15', 'America/Denver').toISOString(), '2027-05-15T06:00:00.000Z')
})
test('the countdown never goes below zero', () => {
  assert.deepEqual(countdown(new Date(90061000), new Date(0)), { days: 1, hours: 1, minutes: 1, seconds: 1, over: false })
  assert.deepEqual(countdown(new Date(0), new Date(5000)), { days: 0, hours: 0, minutes: 0, seconds: 0, over: true })
})
test('calendar files are valid: CRLF, lines of 75 bytes at most, exclusive end day', () => {
  const file = ics(EVENTS, 'es')
  assert.equal(file.match(/BEGIN:VEVENT/g)!.length, EVENTS.length)
  assert.ok(file.endsWith('END:VCALENDAR\r\n')); assert.ok(!/[^\r]\n/.test(file))
  for (const l of file.split('\r\n')) assert.ok(new TextEncoder().encode(l).length <= 75, l)
  assert.match(ics([anaheim], 'en'), /DTSTART;VALUE=DATE:20270109\r\nDTEND;VALUE=DATE:20270110/)
})
test('the phone is answered Monday to Friday, 8 to 17 in California', () => {
  const at = (iso: string) => { const o = office(new Date(iso)); return [o.open, o.next.toISOString()] }
  assert.deepEqual(at('2027-01-04T15:59:00Z'), [false, '2027-01-04T16:00:00.000Z']) // Monday 7:59
  assert.deepEqual(at('2027-01-04T16:00:00Z'), [true, '2027-01-05T01:00:00.000Z'])
  assert.deepEqual(at('2027-01-09T02:00:00Z'), [false, '2027-01-11T16:00:00.000Z']) // Friday 18:00, next is Monday
})
test('days to go are counted at the venue, not at the visitor’s desk', () => {
  assert.equal(daysTo(anaheim, new Date('2027-01-09T07:59:00Z')), 1) // still the 8th in California
  assert.equal(daysTo(anaheim, new Date('2026-12-24T20:00:00Z')), 16)
})
