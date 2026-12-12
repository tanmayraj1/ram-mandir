import type { Placeholder } from './placeholder';

export type ServiceIcon = 'katha' | 'path' | 'havan' | 'home' | 'child' | 'vivah' | 'antim' | 'calendar';

export interface Service {
  id: string;
  title: string;
  text: string;
  where: string;
  dakshina: Placeholder | string;
  icon: ServiceIcon;
  tone?: 'saffron' | 'forest';
  link?: { href: string; label: string };
  /** Name used in the booking request's select. */
  option: string;
}

export const servicesIntro = "[Service list and dakshina amounts to be confirmed with the mandir's pandits.]";

export const services: Service[] = [
  { id: 'satya-narayan', title: 'Satya Narayan Katha', text: 'For new beginnings, milestones and thanksgiving.', where: 'Mandir or home', dakshina: '[AMOUNT]', icon: 'katha', option: 'Satya Narayan Katha' },
  { id: 'sunderkand', title: 'Sunderkand Path', text: 'Recitation of the Sunderkand from the Ramcharitmanas.', where: 'Mandir or home', dakshina: '[AMOUNT]', icon: 'path', tone: 'saffron', option: 'Sunderkand Path' },
  { id: 'havan', title: 'Havan', text: 'Sacred fire ceremony for peace and blessings.', where: 'Mandir or home', dakshina: '[AMOUNT]', icon: 'havan', option: 'Havan' },
  { id: 'griha-pravesh', title: 'Griha Pravesh', text: 'Blessing a new home before moving in.', where: 'At your home', dakshina: '[AMOUNT]', icon: 'home', option: 'Griha Pravesh' },
  { id: 'namkaran', title: 'Namkaran and Mundan', text: 'Naming and first haircut ceremonies for children.', where: 'Mandir or home', dakshina: '[AMOUNT]', icon: 'child', option: 'Namkaran or Mundan' },
  { id: 'vivah', title: 'Vivah', text: 'Hindu wedding ceremonies, with the banquet hall and mandap available.', where: 'Mandir or venue', dakshina: '[AMOUNT]', icon: 'vivah', option: 'Vivah', link: { href: '/facilities', label: 'Banquet hall' } },
  { id: 'antim', title: 'Antim Sanskar', text: 'Last rites, and guidance on the approved ashes disposition sites.', where: 'Disposition of ashes', dakshina: '[AMOUNT]', icon: 'antim', option: 'Antim Sanskar', link: { href: '/facilities#ashes', label: 'Disposition of ashes' } },
  { id: 'sponsor', title: 'Sponsor an Aarti or Preeti Bhoj', text: 'For a birthday, anniversary or memorial tithi.', where: 'At the mandir', dakshina: '[AMOUNT]', icon: 'calendar', tone: 'forest', option: 'Sponsor an Aarti or Preeti Bhoj' },
];

export const bookingWhere = ['At the mandir', 'At my home', 'On my behalf'] as const;
