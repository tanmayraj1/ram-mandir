import type { Placeholder } from './placeholder';
import type { Day } from './schedule';
import { site } from './site';

export type EventTag = 'weekly' | 'festival' | 'seniors' | 'youth';

export interface SponsorTier {
  name: string;
  amount: Placeholder | string;
}

export interface TempleEvent {
  slug: string;
  title: string;
  /** Card text. */
  text: string;
  /** Detail-page description. */
  description: string;
  eventType: string;
  badge: string;
  when: string;
  time: string;
  where: string;
  /** Short location shown on the Events cards. */
  venue: 'Main mandir hall' | 'Banquet hall';
  recurring: boolean;
  category: 'weekly' | 'monthly' | 'festival' | 'community';
  tags: EventTag[];
  /** Weekly events: day of the week and 24h start/end in America/Toronto (used for the month view and .ics). */
  weekly?: { day: Day; start: string; end?: string };
  /** Dated events: ISO date (YYYY-MM-DD) once confirmed, and 24h start/end. */
  date?: Placeholder | string;
  start?: Placeholder | string;
  end?: Placeholder | string;
  /** Ticket price per person in CAD, 'Free', or a placeholder. */
  price: Placeholder | number | 'Free';
  ticketed: boolean;
  sponsorTiers?: SponsorTier[];
  imageLabel: string;
  /** A poster from a previous year, shown with a caption until this year's arrives. */
  poster?: { src: string; alt: string; caption: string };
  tone?: 'dark';
}

const where = site.address.short;
const dated = { date: '[DATE]', start: '[START]', end: '[END]' } as const;
const sponsorTiers: SponsorTier[] = [
  { name: 'Diya sponsor', amount: '[AMOUNT]' },
  { name: 'Prasad sponsor', amount: '[AMOUNT]' },
  { name: 'Main sponsor', amount: '[AMOUNT]' },
];

/** Recurring weekly pujas are real (content.md). Festival dates, prices and descriptions are placeholders. */
export const events: TempleEvent[] = [
  {
    slug: 'sunday-morning-satsang',
    title: 'Sunday Morning Satsang',
    text: 'Bhajans, katha and prayer with the community, followed by the afternoon aarti.',
    description:
      'Bhajans, katha and prayer with the community every Sunday morning, followed by the afternoon aarti at 12:00 PM.',
    eventType: 'Weekly satsang',
    badge: 'Every Sunday',
    when: 'Every Sunday',
    time: '10:00 AM',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'weekly',
    tags: ['weekly'],
    weekly: { day: 'Sunday', start: '10:00', end: '12:00' },
    price: 'Free',
    ticketed: false,
    imageLabel: 'Sunday satsang photo',
  },
  {
    slug: 'diwali-show',
    title: 'Diwali Show',
    text: "An evening of music, dance and drama by the mandir's students and community. [Details from the event poster.]",
    description:
      'Celebrate the festival of lights with the mandir family. Students of the School of Arts and members of the community present music, dance and drama. [Full description from the event poster.]',
    eventType: 'Festival celebration and cultural show',
    badge: '[DATE]',
    when: '[DATE]',
    time: '[TIME]',
    where,
    venue: 'Banquet hall',
    recurring: false,
    category: 'festival',
    tags: ['festival'],
    ...dated,
    price: '[PRICE]',
    ticketed: true,
    sponsorTiers,
    imageLabel: 'Diwali show photo',
    poster: {
      src: '/images/posters/diwali-show-2024.jpg',
      alt: 'Poster for the 2024 Diwali Show at the mandir',
      caption: "Poster from the 2024 show. This year's poster is to come.",
    },
    tone: 'dark',
  },
  {
    slug: 'shiv-poojan',
    title: 'Shiv Poojan',
    text: 'Weekly worship of Bhagwan Shiv, followed by Preeti Bhoj after the aarti.',
    description: 'Weekly worship of Bhagwan Shiv every Monday evening, followed by Preeti Bhoj after the aarti.',
    eventType: 'Weekly puja',
    badge: 'Every Monday',
    when: 'Every Monday',
    time: '7:00 PM to 8:00 PM',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'weekly',
    tags: ['weekly'],
    weekly: { day: 'Monday', start: '19:00', end: '20:00' },
    price: 'Free',
    ticketed: false,
    imageLabel: 'Shiv poojan photo',
  },
  {
    slug: 'hanuman-poojan',
    title: 'Hanuman Poojan',
    text: 'Weekly worship of Hanuman ji, followed by Preeti Bhoj after the aarti.',
    description: 'Weekly worship of Hanuman ji every Tuesday evening, followed by Preeti Bhoj after the aarti.',
    eventType: 'Weekly puja',
    badge: 'Every Tuesday',
    when: 'Every Tuesday',
    time: '7:00 PM to 8:30 PM',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'weekly',
    tags: ['weekly'],
    weekly: { day: 'Tuesday', start: '19:00', end: '20:30' },
    price: 'Free',
    ticketed: false,
    imageLabel: 'Hanuman poojan photo',
  },
  {
    slug: 'navratri-mata-ki-chowki-and-garba',
    title: 'Navratri Mata Ki Chowki and Garba',
    text: 'Nine nights of devotion to Devi Maa with chowki, garba and aarti.',
    description: 'Nine nights of devotion to Devi Maa with chowki, garba and aarti. [Full description from the event poster.]',
    eventType: 'Festival celebration',
    badge: '[DATE]',
    when: '[DATE]',
    time: '[TIME]',
    where,
    venue: 'Banquet hall',
    recurring: false,
    category: 'festival',
    tags: ['festival'],
    ...dated,
    price: '[PRICE]',
    ticketed: true,
    sponsorTiers,
    imageLabel: 'Navratri photo',
    poster: {
      src: '/images/posters/navratri-mata-ki-chowki.png',
      alt: 'Poster for Navratri Mata Ki Chowki at the mandir',
      caption: "Poster from a previous year. This year's poster is to come.",
    },
  },
  {
    slug: 'devi-poojan',
    title: 'Devi Poojan',
    text: 'Weekly worship of Devi Maa, followed by Preeti Bhoj after the aarti.',
    description: 'Weekly worship of Devi Maa every Friday evening, followed by Preeti Bhoj after the aarti.',
    eventType: 'Weekly puja',
    badge: 'Every Friday',
    when: 'Every Friday',
    time: '7:00 PM to 8:00 PM',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'weekly',
    tags: ['weekly'],
    weekly: { day: 'Friday', start: '19:00', end: '20:00' },
    price: 'Free',
    ticketed: false,
    imageLabel: 'Devi poojan photo',
    tone: 'dark',
  },
  {
    slug: 'hanuman-chalisa-and-aarti',
    title: 'Hanuman Chalisa and Aarti',
    text: 'Recite the Hanuman Chalisa together before the evening aarti.',
    description: 'Recite the Hanuman Chalisa together every Saturday evening before the aarti.',
    eventType: 'Weekly satsang',
    badge: 'Every Saturday',
    when: 'Every Saturday',
    time: '7:45 PM to 8:00 PM',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'weekly',
    tags: ['weekly'],
    weekly: { day: 'Saturday', start: '19:45', end: '20:00' },
    price: 'Free',
    ticketed: false,
    imageLabel: 'Hanuman Chalisa photo',
  },
  {
    slug: 'sunderkand-path-and-satya-narayan-pooja',
    title: 'Sunderkand Path and Satya Narayan Pooja',
    text: 'A monthly path and pooja open to all families.',
    description: 'A monthly Sunderkand Path and Satya Narayan Pooja, open to all families.',
    eventType: 'Monthly pooja',
    badge: 'Monthly',
    when: '[DATE]',
    time: '[TIME]',
    where,
    venue: 'Main mandir hall',
    recurring: true,
    category: 'monthly',
    tags: ['weekly'],
    ...dated,
    price: 'Free',
    ticketed: false,
    imageLabel: 'Sunderkand path photo',
    poster: {
      src: '/images/posters/sunderkand-path.png',
      alt: 'Poster for the monthly Sunderkand Path at the mandir',
      caption: 'Poster for the monthly path.',
    },
  },
  {
    slug: 'seniors-dinner',
    title: 'Seniors Dinner',
    text: "The annual dinner for the mandir's seniors program. [Details to confirm.]",
    description: "The annual gala dinner for the mandir's weekly seniors program. [Full description to confirm.]",
    eventType: 'Seniors program',
    badge: '[DATE]',
    when: '[DATE]',
    time: '[TIME]',
    where,
    venue: 'Banquet hall',
    recurring: false,
    category: 'community',
    tags: ['seniors'],
    ...dated,
    price: '[PRICE]',
    ticketed: true,
    imageLabel: 'Seniors dinner photo',
  },
  {
    slug: 'march-break-camp',
    title: 'March Break Camp',
    text: 'A March Break camp for children and youth at the mandir. [Details to confirm.]',
    description: 'A March Break camp for children and youth at the mandir. [Ages, activities and fees to confirm.]',
    eventType: 'Youth program',
    badge: '[DATE]',
    when: '[DATE]',
    time: '[TIME]',
    where,
    venue: 'Main mandir hall',
    recurring: false,
    category: 'community',
    tags: ['youth'],
    ...dated,
    price: '[PRICE]',
    ticketed: true,
    imageLabel: 'March Break camp photo',
  },
];

export const eventFilters: { id: EventTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'weekly', label: 'Weekly pujas' },
  { id: 'festival', label: 'Festivals' },
  { id: 'seniors', label: 'Seniors' },
  { id: 'youth', label: 'Youth' },
];

export const eventGuidelines = [
  'Please remove shoes before entering the mandir area.',
  'Bring your ticket on your phone or printed.',
  '[Further guidelines to be confirmed by the mandir office.]',
] as const;

/** Festival names from the current site (content.md); dates are confirmed each year. */
export const annualFestivals = [
  'Lohri',
  'Vasant Panchami',
  'Maha Shivratri',
  'Holika Dahan and Holi',
  'Chaitra Navratri',
  'Ram Navami',
  'Hanuman Jayanti',
  'Krishna Janmashtami',
  'Ganesh Visarjan',
  'Pitri Paksha',
  'Sharad Navratri and Garba',
  'Ramleela',
  'Karwa Chauth',
  'Diwali',
  'Tulsi Vivah',
  'Gita Jayanti',
] as const;

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

/** The three events featured on Home, in design order. */
export const homeEvents = ['sunday-morning-satsang', 'hanuman-chalisa-and-aarti', 'sunderkand-path-and-satya-narayan-pooja']
  .map((s) => getEvent(s))
  .filter((e): e is TempleEvent => Boolean(e));
