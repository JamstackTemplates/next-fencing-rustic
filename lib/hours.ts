/** Optional weekly opening-hours model. Time zone stays in site.config.json. */
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
export type Day = typeof DAYS[number];
export interface OpeningHours {
  /** Every weekday occurs exactly once. */
  day: Day;
  /** Inclusive local HH:MM; omit both times for a closed day. */
  opens?: string;
  /** Exclusive local HH:MM; overnight intervals are deliberately unsupported. */
  closes?: string;
}
const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));

export function parseOpeningHours(schedule: string): OpeningHours[] {
  if (!schedule) return [];

  const abbreviations = DAYS.map(day => day.slice(0, 2));
  const hours: OpeningHours[] = DAYS.map(day => ({ day }));
  for (const interval of schedule.split('; ')) {
    const [days, times] = interval.split(' ');
    const [first, last = first] = days.split('-');
    const start = abbreviations.indexOf(first);
    const end = abbreviations.indexOf(last);
    const [opens, closes] = (times ?? '').split('–');
    if (start < 0 || end < start || !opens || !closes) throw new Error(`hours: invalid interval ${interval}`);
    for (const entry of hours.slice(start, end + 1)) {
      if (entry.opens) throw new Error(`hours: duplicate interval for ${entry.day}`);
      entry.opens = opens;
      entry.closes = closes;
    }
  }
  validateHours(hours);
  return hours;
}

export function displayClock(value: string): string {
  const hours = Number(value.slice(0, 2));
  const minute = value.slice(3);
  return `${hours % 12 || 12}:${minute} ${hours < 12 ? 'am' : 'pm'}`;
}

export function validateHours(hours: readonly OpeningHours[]): void {
  for (const day of DAYS) {
    const matches = hours.filter(entry => entry.day === day);
    if (matches.length !== 1) throw new Error(`hours: ${day} must occur exactly once`);
    const { opens, closes } = matches[0];
    if (opens === undefined && closes === undefined) continue;
    if (!opens || !closes || !clock.test(opens) || !clock.test(closes) || minutes(opens) >= minutes(closes)) {
      throw new Error(`hours: ${day} needs HH:MM opening before closing; overnight service is unsupported`);
    }
  }
  if (hours.length !== 7) throw new Error('hours: expected seven weekdays');
}
/** Browser callers supply the clock; build/static views never compute current availability. */
export function openingLabel(hours: readonly OpeningHours[], timeZone: string, now = new Date()): string {
  const fallback = 'See opening hours';
  if (!timeZone) return fallback;
  validateHours(hours);
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now);
  } catch { return fallback; }
  const part = (type: string) => parts.find(entry => entry.type === type)?.value ?? '';
  const index = DAYS.indexOf(part('weekday') as Day);
  if (index < 0) return fallback;
  const current = Number(part('hour')) * 60 + Number(part('minute'));
  const today = hours.find(entry => entry.day === DAYS[index])!;
  if (today.opens && today.closes && current >= minutes(today.opens) && current < minutes(today.closes)) return `Yard open until ${displayClock(today.closes)}`;
  for (let offset = 0; offset <= 7; offset++) {
    const day = DAYS[(index + offset) % 7];
    const entry = hours.find(value => value.day === day)!;
    if (entry.opens && (offset > 0 || current < minutes(entry.opens))) return `Yard closed, opens ${offset === 0 ? 'today' : day} ${displayClock(entry.opens)}`;
  }
  return 'Yard closed, see opening hours';
}
