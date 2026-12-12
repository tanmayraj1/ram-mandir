import type { Placeholder } from './placeholder';

export interface TempleEvent {
  slug: string;
  title: string;
  text: string;
  badge: string;
  when: string;
  time: string;
  where: string;
  recurring: boolean;
  category: 'weekly' | 'monthly' | 'festival' | 'community';
  date?: Placeholder | string;
  price?: Placeholder | string;
  poster?: string;
}

const where = '270 Export Blvd, Mississauga';

/** Recurring weekly pujas are real (content.md). Festival dates, prices and descriptions are placeholders. */
export const events: TempleEvent[] = [
  {
    slug: 'sunday-morning-satsang',
    title: 'Sunday Morning Satsang',
    text: 'Bhajans, katha and prayer, followed by the afternoon aarti.',
    badge: 'Every Sunday',
    when: 'Every Sunday',
    time: '10:00 AM',
    where,
    recurring: true,
    category: 'weekly',
  },
  {
    slug: 'hanuman-chalisa-and-aarti',
    title: 'Hanuman Chalisa and Aarti',
    text: 'Recite the Hanuman Chalisa together before the evening aarti.',
    badge: 'Every Saturday',
    when: 'Every Saturday',
    time: '7:45 PM to 8:00 PM',
    where,
    recurring: true,
    category: 'weekly',
  },
  {
    slug: 'sunderkand-path-and-satya-narayan-pooja',
    title: 'Sunderkand Path and Satya Narayan Pooja',
    text: 'A monthly path and pooja open to all families.',
    badge: 'Monthly',
    when: '[DATE]',
    time: '[TIME]',
    where,
    recurring: true,
    category: 'monthly',
    poster: '/images/posters/sunderkand-path.png',
  },
];

/** The three events featured on Home, in design order. */
export const homeEvents = events.slice(0, 3);
