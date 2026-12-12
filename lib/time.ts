import { DAYS, TIME_ZONE, weekly, type Day, type ScheduleItem } from '@/content/schedule';

export interface TorontoNow {
  dayIndex: number;
  day: Day;
  minutes: number;
}

/** Current weekday and minutes since midnight in America/Toronto. */
export function torontoNow(date: Date = new Date()): TorontoNow {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = get('weekday') as Day;
  const dayIndex = Math.max(0, DAYS.indexOf(day));
  return { dayIndex, day: DAYS[dayIndex]!, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

/** "20:00" -> "8:00 PM" */
export function formatTime(hhmm: string): string {
  const mins = toMinutes(hhmm);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
}

export interface NextAarti {
  item: ScheduleItem & { start: string };
  day: Day;
  when: 'now' | 'today' | 'tomorrow' | 'later';
}

/**
 * The next aarti from the weekly schedule. An aarti counts as "now" for 30 minutes after it starts
 * (or until its listed end time).
 */
export function nextAarti(date: Date = new Date()): NextAarti {
  const now = torontoNow(date);
  for (let offset = 0; offset < 8; offset++) {
    const idx = (now.dayIndex + offset) % 7;
    const day = DAYS[idx]!;
    for (const item of weekly[day]) {
      if (item.kind !== 'aarti' || !item.start) continue;
      const start = toMinutes(item.start);
      const end = item.end ? toMinutes(item.end) : start + 30;
      if (offset === 0) {
        if (now.minutes >= start && now.minutes < end) return { item: { ...item, start: item.start }, day, when: 'now' };
        if (now.minutes >= start) continue;
      }
      const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : 'later';
      return { item: { ...item, start: item.start }, day, when };
    }
  }
  // Unreachable with a non-empty schedule.
  const first = weekly.Monday[0]!;
  return { item: { ...first, start: first.start ?? '08:00' }, day: 'Monday', when: 'later' };
}

export function nextAartiLabel(n: NextAarti): string {
  switch (n.when) {
    case 'now':
      return 'Aarti happening now';
    case 'today':
      return 'Next aarti today';
    case 'tomorrow':
      return 'Next aarti tomorrow';
    default:
      return `Next aarti ${n.day}`;
  }
}
