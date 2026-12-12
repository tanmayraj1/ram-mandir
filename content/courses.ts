import type { Placeholder } from './placeholder';

export type CourseMode = 'mandir' | 'online';
export type CourseCategory = 'children' | 'language' | 'music' | 'dance';

export interface Course {
  slug: string;
  name: string;
  /** Title used on the Courses page cards. */
  title: string;
  /** Devanagari initial shown on cards (lang="hi"). */
  letter: string;
  line: string;
  /** Card and detail intro, from the design. */
  summary: string;
  /** Short audience line for the card meta row, e.g. "Children" or "All ages". */
  audience: string;
  level: string;
  /** Detail-page paragraph; ends with the placeholder for the teacher's outline where the design has one. */
  about: string;
  batches: { name: string; day: Placeholder | string; time: Placeholder | string; where: string }[];
  categories: CourseCategory[];
  modes: CourseMode[];
  googleForm: string;
  flyer?: string;
  ages: Placeholder | string;
  days: Placeholder | string;
  time: Placeholder | string;
  fee: Placeholder | string;
  seats: Placeholder | string;
  teacher: Placeholder | string;
}

const unknown = {
  ages: '[AGES]',
  days: '[DAYS]',
  time: '[TIME]',
  fee: '[FEE]',
  seats: '[SEATS]',
  teacher: '[TEACHER]',
} as const;

const batch = (name: string, where = 'At the mandir') => ({ name, day: '[DAY]', time: '[TIME]', where });

export const courses: Course[] = [
  {
    slug: 'baal-vihaar',
    name: 'Baal Vihaar',
    title: 'Baal Vihaar',
    letter: 'बा',
    line: 'Weekly values, stories and bhajans for children',
    categories: ['children'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSfMThcz3K8m0XKOy5nVt6u_q1FGfxTgOObsZXoURZtmKjifjw/viewform',
    flyer: '/images/classes/baal-vihaar.png',
    summary: "Weekly children's program of stories, shlokas, bhajans and values.",
    audience: 'Children',
    level: 'Ages [AGES]',
    about: "Baal Vihaar is the mandir's weekly program for children: stories, shlokas, bhajans and values. [Teacher to confirm course outline.]",
    batches: [batch('Children'), batch('Children, online', 'Google Meet')],
    ...unknown,
  },
  {
    slug: 'hindi',
    name: 'Hindi',
    title: 'Hindi Classes',
    letter: 'हि',
    line: 'Reading, writing and conversation',
    categories: ['language'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLScD0jR0zDErnFMhSx26bhnPNa2eVH2deCuHpU6xvXvwyCByzw/viewform',
    flyer: '/images/classes/hindi.png',
    summary: 'Read, write and speak Hindi, from the alphabet to conversation.',
    audience: 'All ages',
    level: 'Beginner up',
    about: 'Students read, write and speak Hindi, starting from the alphabet and building toward conversation. [Teacher to confirm course outline.]',
    batches: [batch('Beginner'), batch('Beginner, online', 'Google Meet'), batch('Intermediate')],
    ...unknown,
  },
  {
    slug: 'music',
    name: 'Music',
    title: 'Music Classes',
    letter: 'सं',
    line: 'Vocal music and bhajan singing',
    categories: ['music'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSeXaNZAASJW0te700azfXxDIcKng82-tgIu0pHdUO5OReN24w/viewform?usp=pp_url',
    flyer: '/images/classes/music.png',
    summary: 'Vocal music and bhajan singing for every level.',
    audience: 'All ages',
    level: 'Beginner up',
    about: 'Vocal music and bhajan singing for every level, so students can join the singing at the mandir. [Teacher to confirm course outline.]',
    batches: [batch('Beginner'), batch('Beginner, online', 'Google Meet'), batch('Intermediate')],
    ...unknown,
  },
  {
    slug: 'tabla',
    name: 'Tabla',
    title: 'Tabla Classes',
    letter: 'ता',
    line: 'Rhythm and tabla technique',
    categories: ['music'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSdIMyhxKiR1F561TqaNOsVr8UPttA2KkIGydQXkJRBiQUfxlQ/viewform?usp=pp_url',
    flyer: '/images/classes/tabla.png',
    summary: 'Learn bols, taals and technique on the tabla.',
    audience: 'Ages [AGES]',
    level: 'Beginner up',
    about: 'The tabla is the heartbeat of bhajan and kirtan. Students learn to sit and hold the instrument, play the basic bols, and keep common taals, building toward accompanying bhajans at the mandir. [Teacher to confirm course outline.]',
    batches: [batch('Beginner'), batch('Beginner, online', 'Google Meet'), batch('Intermediate')],
    ...unknown,
  },
  {
    slug: 'flute',
    name: 'Flute',
    title: 'Flute Class',
    letter: 'बां',
    line: 'Bansuri for beginners and up',
    categories: ['music'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSeVkDcAq-wSIKwOvCkGk7EhMZ0OxZ_uhkpWOm2RxK3skb2mFg/viewform?usp=header',
    /** The current site shows a second tabla flyer for flute: confirm with the temple. */
    flyer: undefined,
    summary: 'Bansuri for beginners: breath, finger technique and simple ragas.',
    audience: 'Ages [AGES]',
    level: 'Beginner',
    about: 'Students learn breath control, finger technique and simple ragas on the bansuri. [Teacher to confirm course outline.]',
    batches: [batch('Beginner'), batch('Beginner, online', 'Google Meet')],
    ...unknown,
  },
  {
    slug: 'kathak',
    name: 'Kathak',
    title: 'Kathak Classes',
    letter: 'क',
    line: 'Classical Kathak dance',
    categories: ['dance'],
    modes: ['mandir'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSfgCkZu6LGxTowMnCyZmRSF1dhV_Qt6MThqjqIbd-QBfpIe8A/viewform?usp=pp_url',
    flyer: '/images/classes/kathak.png',
    summary: 'Classical Kathak dance: footwork, mudras and storytelling.',
    audience: 'Ages [AGES]',
    level: 'Beginner up',
    about: 'Classical Kathak dance: footwork, mudras and storytelling. [Teacher to confirm course outline.]',
    batches: [batch('Beginner')],
    ...unknown,
  },
];

export const modeLabel: Record<CourseMode, string> = {
  mandir: 'At the mandir',
  online: 'Online via Google Meet',
};

export const categoryLabel: Record<CourseCategory, string> = {
  children: 'Children',
  language: 'Language',
  music: 'Music',
  dance: 'Dance',
};

export const onlineSteps = [
  { title: 'Enroll and pay', text: "Choose a class and batch, add the student's details and pay the term fee." },
  { title: 'Get your Google Meet link', text: 'The link and a calendar invite arrive by email and appear in your classes portal.' },
  { title: 'Join and learn', text: 'Sign in to the classes portal and press Join. The link opens 15 minutes before class.' },
] as const;

export const joiningOnline = [
  'A Google Meet link is emailed after enrollment and shown in the classes portal.',
  'Use a laptop or tablet with the camera on so the teacher can see hand position.',
  'Online students are welcome to perform at mandir festivals with their class.',
] as const;

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
