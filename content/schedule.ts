import type { Placeholder } from './placeholder';

export type ItemKind = 'aarti' | 'puja' | 'satsang' | 'bhoj';

export interface ScheduleItem {
  name: string;
  kind: ItemKind;
  /** 24h "HH:MM" in America/Toronto. Undefined when the time is relative (e.g. after the aarti). */
  start?: string;
  end?: string;
  note?: string;
}

export const TIME_ZONE = 'America/Toronto';

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export type Day = (typeof DAYS)[number];

const bhoj: ScheduleItem = { name: 'Preeti Bhoj', kind: 'bhoj', note: 'after the aarti' };

/** Weekly schedule, exactly as listed in content.md. Index 0 = Sunday. */
export const weekly: Record<Day, ScheduleItem[]> = {
  Sunday: [
    { name: 'Sunday Morning Satsang', kind: 'satsang', start: '10:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Evening Aarti', kind: 'aarti', start: '20:00' },
    bhoj,
  ],
  Monday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Shiv Poojan', kind: 'puja', start: '19:00', end: '20:00' },
    bhoj,
  ],
  Tuesday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Hanuman Poojan', kind: 'puja', start: '19:00', end: '20:30' },
    bhoj,
  ],
  Wednesday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Evening Aarti', kind: 'aarti', start: '20:00' },
  ],
  Thursday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Evening Aarti', kind: 'aarti', start: '20:00' },
  ],
  Friday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Afternoon Aarti', kind: 'aarti', start: '12:00' },
    { name: 'Devi Poojan', kind: 'puja', start: '19:00', end: '20:00' },
    bhoj,
  ],
  Saturday: [
    { name: 'Morning Aarti', kind: 'aarti', start: '08:00' },
    { name: 'Evening Hanuman Chalisa and Aarti', kind: 'aarti', start: '19:45', end: '20:00' },
  ],
};

export interface MonthlyItem {
  name: string;
  date: Placeholder | string;
  time: Placeholder | string;
}

export const monthly: MonthlyItem[] = [
  { name: 'Sunderkand Path and Satya Narayan Pooja', date: '[DATE]', time: '[TIME]' },
  { name: 'Jalaram Bapa Satsang', date: '[DATE]', time: '[TIME]' },
];

/** Summary cards used on Home and in the TopBar (copy from the design). */
export const aartiSummary = [
  { label: 'Morning Aarti', time: '8:00 AM', days: 'Monday to Saturday' },
  { label: 'Afternoon Aarti', time: '12:00 PM', days: 'Sunday to Friday' },
  { label: 'Evening Aarti', time: '8:00 PM', days: 'Preeti Bhoj follows on Sun, Mon, Tue, Fri' },
] as const;

export const weeklySpecials = 'Mon Shiv Poojan · Tue Hanuman Poojan · Fri Devi Poojan';

export const preetiBhojNote = 'Preeti Bhoj is served after the aarti on Sunday, Monday, Tuesday and Friday.';

/** Monthly items as shown on the Timings page (the path and the pooja share a date). */
export const monthlyTimings = [
  { name: 'Sunderkand Path', date: '[DATE]' },
  { name: 'Satya Narayan Pooja', date: '[DATE]' },
  { name: 'Jalaram Bapa Satsang', date: '[DATE]' },
] as const;

export const visitGuidance = [
  'Remove your shoes before entering the mandir.',
  '[Dress and conduct guidance to confirm with the mandir office.]',
] as const;
