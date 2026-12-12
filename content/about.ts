import type { Placeholder } from './placeholder';
import { site } from './site';

export const aboutWho = `${site.name} is a federally registered charitable organization. Our worshippers come from India, Fiji, Mauritius, South Africa, Guyana and Trinidad, and the mandir is a spiritual and cultural home for all of them.`;

export const aboutWhat =
  'Daily worship, a summer camp, a School of Arts with vocal, tabla, flute, dance and Hindi classes, weekly Baala Vihar, a Youth Group, a weekly seniors program with meals delivered, and monthly Sunderkand, Satya Narayan Pooja and Jalaram Bapa Satsangs.';

export const journey: { when: Placeholder | string; title: string; text: string; link?: { href: string; label: string } }[] = [
  { when: 'Then', title: 'A unit on Timberlea Boulevard', text: 'The mandir began in a unit complex on Timberlea Boulevard in Mississauga.' },
  {
    when: '[2000]',
    title: 'A home at 270 Export Boulevard',
    text: 'The move to the current building was completed in July [2000 or 2001: to confirm].',
  },
  {
    when: 'Today',
    title: 'Worship, learning and seva',
    text: 'Daily aartis, seven major festivals, a School of Arts, youth and seniors programs, a banquet hall and a pooja store.',
  },
  {
    when: 'Next',
    title: 'The Mandir Expansion Project',
    text: 'More space for a growing community.',
    link: { href: '/campaigns/mandir-expansion-project', label: 'See the project' },
  },
];

export interface Leader {
  name: Placeholder | string;
  role: Placeholder | string;
  bio: Placeholder | string;
  photoLabel: string;
  photo?: { src: string; alt: string };
}

export const leaders: Leader[] = [
  {
    name: site.founder,
    role: site.founderTitle,
    bio: 'Provides spiritual care, guidance and counselling through the Social, Spiritual and Economical Care program.',
    photoLabel: 'Pt. Sharma photo',
  },
  { name: '[Name]', role: '[Role, e.g. Head Pandit]', bio: '[Short bio]', photoLabel: 'Photo' },
  { name: '[Name]', role: '[Role, e.g. President]', bio: '[Short bio]', photoLabel: 'Photo' },
];
