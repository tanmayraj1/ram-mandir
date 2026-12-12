import type { TempleEvent } from '@/content/events';
import { isPlaceholder } from '@/content/placeholder';
import { DAYS, TIME_ZONE } from '@/content/schedule';
import { site } from '@/content/site';

const RRULE_DAY = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const;

/** Escapes text for an iCalendar property value. */
function esc(v: string) {
  return v.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

const stamp = (d: string, hhmm: string) => `${d.replace(/-/g, '')}T${hhmm.replace(':', '')}00`;

/** Today's date in Toronto as YYYY-MM-DD plus its weekday index. */
function torontoToday(now: Date) {
  const iso = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const [y, m, d] = iso.split('-').map(Number);
  const utc = new Date(Date.UTC(y!, m! - 1, d!));
  return { utc, dow: utc.getUTCDay() };
}

/** Whether the event has enough confirmed detail for a calendar file. */
export function hasCalendar(e: TempleEvent): boolean {
  if (e.weekly) return true;
  return [e.date, e.start].every((v) => typeof v === 'string' && !isPlaceholder(v));
}

/**
 * iCalendar file for an event: a weekly RRULE for recurring pujas, or a single dated event once the
 * temple confirms the date. Times are local to America/Toronto (TZID), so no VTIMEZONE maths is needed
 * by the calendar apps we target.
 */
export function eventIcs(e: TempleEvent, now = new Date()): string | null {
  if (!hasCalendar(e)) return null;
  let date: string;
  let start: string;
  let end: string;
  let rrule = '';
  if (e.weekly) {
    const { utc, dow } = torontoToday(now);
    const target = DAYS.indexOf(e.weekly.day);
    utc.setUTCDate(utc.getUTCDate() + ((target - dow + 7) % 7));
    date = utc.toISOString().slice(0, 10);
    start = e.weekly.start;
    end = e.weekly.end ?? e.weekly.start;
    rrule = `RRULE:FREQ=WEEKLY;BYDAY=${RRULE_DAY[target]}`;
  } else {
    date = e.date as string;
    start = e.start as string;
    end = typeof e.end === 'string' && !isPlaceholder(e.end) ? e.end : start;
  }
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mississauga Ram Mandir//Events//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${e.slug}@rammandir.ca`,
    `DTSTAMP:${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;TZID=${TIME_ZONE}:${stamp(date, start)}`,
    `DTEND;TZID=${TIME_ZONE}:${stamp(date, end)}`,
    ...(rrule ? [rrule] : []),
    `SUMMARY:${esc(e.title)}`,
    `DESCRIPTION:${esc(e.text)}`,
    `LOCATION:${esc(`${site.name}, ${site.address.full}`)}`,
    `URL:${site.url}/events/${e.slug}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n') + '\r\n';
}
