import { site } from './site';

export interface Program {
  id: string;
  title: string;
  text: string;
  imageLabel: string;
  action: { href: string; label: string };
  extra?: { href: string; label: string };
  note?: string;
  tone?: 'dark';
}

export const programs: Program[] = [
  {
    id: 'youth',
    title: 'Youth Group',
    text: "The mandir's group for young people. [Activities, ages and meeting times to confirm.]",
    imageLabel: 'Youth group photo',
    action: { href: '/contact?topic=youth', label: 'Join the Youth Group' },
  },
  {
    id: 'seniors',
    title: "Senior's Program",
    text: 'A weekly seniors program with weekly meals delivered, plus the annual seniors gala, picnic and walkathon.',
    imageLabel: 'Seniors dinner photo',
    action: { href: '/contact?topic=seniors', label: 'Register a senior' },
    extra: { href: '/donate', label: "Sponsor a seniors' meal" },
    tone: 'dark',
  },
  {
    id: 'care',
    title: 'Social, Spiritual and Economical Care',
    text: `A solution-focused service of spiritual care, guidance and counselling provided by Pandit ${site.founder.replace('Pt. ', '')}. Requests are kept confidential.`,
    imageLabel: 'Pt. Sharma photo',
    action: { href: '/contact?topic=care', label: 'Request a session' },
  },
  {
    id: 'shaadi',
    title: 'Shaadi and Matrimonial',
    text: 'The program brings together men and women who wish to marry, in the hope that they find a lifelong partner. Fill in the registration form and the mandir will contact you.',
    imageLabel: 'Meet and greet photo',
    action: { href: '/contact?topic=shaadi', label: 'Register' },
    note: 'Your details are seen only by the program coordinators.',
  },
];

export const studentVolunteerForm =
  'https://docs.google.com/forms/d/e/1FAIpQLSdubhDVcPeoy2oDRXoQw_vsFJrO4RzvL16s0K7rFgrHqkQepw/viewform?usp=pp_url';

export const volunteerRoles = [
  { title: 'Kitchen and Preeti Bhoj', text: 'Cooking, serving and cleanup' },
  { title: 'Festival events', text: 'Setup, seating and stage' },
  { title: 'Livestream crew', text: 'Camera and streaming for aartis' },
  { title: 'Parking and welcome', text: 'Guide visitors on busy days' },
  { title: 'Seniors program', text: 'Meal delivery and companionship' },
  { title: 'Urgent calls', text: 'Turn on alerts to hear when help is needed now' },
] as const;
