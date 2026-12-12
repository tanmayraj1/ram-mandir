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
    ...unknown,
  },
  {
    slug: 'kathak',
    name: 'Kathak',
    title: 'Kathak Classes',
    letter: 'क',
    line: 'Classical Kathak dance',
    categories: ['dance'],
    modes: ['mandir', 'online'],
    googleForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSfgCkZu6LGxTowMnCyZmRSF1dhV_Qt6MThqjqIbd-QBfpIe8A/viewform?usp=pp_url',
    flyer: '/images/classes/kathak.png',
    ...unknown,
  },
];

export const modeLabel: Record<CourseMode, string> = {
  mandir: 'At the mandir',
  online: 'Online via Google Meet',
};
