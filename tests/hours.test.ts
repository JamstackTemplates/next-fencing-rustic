import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DAYS, openingLabel, validateHours, type OpeningHours } from '../lib/hours.ts';

const hours: OpeningHours[] = DAYS.map(day => day === 'Monday' ? { day } : { day, opens: '09:00', closes: '17:00' });
const at = (date: string, zone = 'America/New_York') => openingLabel(hours, zone, new Date(date));
test('opening inclusive, closing exclusive; business zone wins over visitor zone', () => {
  assert.equal(at('2026-11-17T13:59:00Z'), 'Yard closed, opens today 9:00 am');
  assert.equal(at('2026-11-17T14:00:00Z'), 'Yard open until 5:00 pm');
  assert.equal(at('2026-11-17T22:00:00Z'), 'Yard closed, opens Wednesday 9:00 am');
  assert.equal(at('2026-11-17T14:00:00Z', 'Asia/Tokyo'), 'Yard closed, opens Wednesday 9:00 am');
});
test('closed weekdays and week wrap find the next service', () => {
  assert.equal(at('2026-11-16T18:00:00Z'), 'Yard closed, opens Tuesday 9:00 am');
  assert.equal(at('2026-11-15T23:00:00Z'), 'Yard closed, opens Tuesday 9:00 am');
  assert.equal(openingLabel(DAYS.map(day => ({ day })), 'UTC'), 'Yard closed, see opening hours');
});
test('missing/invalid zones stay neutral and DST changes preserve local service times', () => {
  assert.equal(at('2026-11-17T14:00:00Z', ''), 'See opening hours');
  assert.equal(at('2026-11-17T14:00:00Z', 'Mars/Base'), 'See opening hours');
  assert.equal(at('2026-03-08T12:59:00Z'), 'Yard closed, opens today 9:00 am');
  assert.equal(at('2026-03-08T13:00:00Z'), 'Yard open until 5:00 pm');
  assert.equal(at('2026-11-01T13:59:00Z'), 'Yard closed, opens today 9:00 am');
  assert.equal(at('2026-11-01T14:00:00Z'), 'Yard open until 5:00 pm');
});
test('invalid/incomplete/overnight intervals name the weekday to fix', () => {
  assert.doesNotThrow(() => validateHours(hours));
  for (const opens of ['24:00', '9:00', '18:00']) assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, opens } : x)), /Tuesday/);
  assert.throws(() => validateHours(hours.slice(1)), /Monday/);
  assert.throws(() => validateHours(hours.map(x => x.day === 'Tuesday' ? { ...x, closes: undefined } : x)), /Tuesday/);
});

const melbourneHours: OpeningHours[] = DAYS.map(day => day === 'Sunday' ? { day } :
  day === 'Saturday' ? { day, opens: '08:00', closes: '12:00' } : { day, opens: '07:00', closes: '16:30' });
const melbourne = (date: string) => openingLabel(melbourneHours, 'Australia/Melbourne', new Date(date));
test('Melbourne yard boundaries use local time and close on Sundays', () => {
  assert.equal(melbourne('2026-11-26T19:59:00Z'), 'Yard closed, opens today 7:00 am');
  assert.equal(melbourne('2026-11-26T20:00:00Z'), 'Yard open until 4:30 pm');
  assert.equal(melbourne('2026-11-27T05:29:00Z'), 'Yard open until 4:30 pm');
  assert.equal(melbourne('2026-11-27T05:30:00Z'), 'Yard closed, opens Saturday 8:00 am');
  assert.equal(melbourne('2026-11-28T00:59:00Z'), 'Yard open until 12:00 pm');
  assert.equal(melbourne('2026-11-28T01:00:00Z'), 'Yard closed, opens Monday 7:00 am');
  assert.equal(melbourne('2026-11-29T02:30:00Z'), 'Yard closed, opens Monday 7:00 am');
});
test('Melbourne spring and autumn clock shifts keep the local Monday opening time', () => {
  for (const instant of ['2026-10-03T15:59:00Z', '2026-10-03T16:00:00Z', '2026-04-04T15:59:00Z', '2026-04-04T16:00:00Z']) {
    assert.equal(melbourne(instant), 'Yard closed, opens Monday 7:00 am');
  }
  assert.equal(melbourne('2026-10-04T19:59:00Z'), 'Yard closed, opens today 7:00 am');
  assert.equal(melbourne('2026-10-04T20:00:00Z'), 'Yard open until 4:30 pm');
  assert.equal(melbourne('2026-04-05T20:59:00Z'), 'Yard closed, opens today 7:00 am');
  assert.equal(melbourne('2026-04-05T21:00:00Z'), 'Yard open until 4:30 pm');
});
