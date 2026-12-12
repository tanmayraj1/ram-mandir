import type { Placeholder } from './placeholder';

export interface Campaign {
  slug: string;
  title: string;
  summary: string;
  fund?: string;
  raised: Placeholder | number;
  goal: Placeholder | number;
  /** Design preview only: the fill width shown in development while raised/goal are unknown. */
  previewPercent: number;
  cta: string;
  image?: { src: string; alt: string; fit: 'cover' | 'contain'; position?: string; zoom?: number };
  imageLabel: string;
  tone: 'light' | 'dark';
}

export const campaigns: Campaign[] = [
  {
    slug: 'mandir-expansion-project',
    title: 'Mandir Expansion Project',
    summary:
      'Help the mandir grow so more families can worship, learn and celebrate together. Gifts go to the Building Fund.',
    fund: 'Building Fund',
    raised: '[AMOUNT]',
    goal: '[AMOUNT]',
    previewPercent: 62,
    cta: 'Donate Now',
    image: {
      src: '/images/home/expansion-project-flyer.jpg',
      alt: 'Expansion project flyer showing a render of the planned mandir building',
      fit: 'cover',
      position: '50% 40%',
      zoom: 1.3,
    },
    imageLabel: 'Expansion project render',
    tone: 'light',
  },
  {
    slug: 'jalaram-bapa-bhojan-sponsorship',
    title: 'Jalaram Bapa Bhojan Sponsorship',
    summary: 'Sponsor the bhojan served to devotees at the monthly Jalaram Bapa Satsang.',
    fund: 'Jalaram Bapa Bhojan Sponsorship',
    raised: '[AMOUNT]',
    goal: '[AMOUNT]',
    previewPercent: 45,
    cta: 'Sponsor a Bhojan',
    imageLabel: 'Bhojan seva photo',
    tone: 'dark',
  },
  {
    slug: 'shoebox-raiser-2026',
    title: 'Shoebox Raiser 2026',
    /** From the Shoebox Raiser 2026 poster. */
    summary:
      'The mandir Youth Group is collecting shoeboxes of essentials for local women affected by homelessness, November 26 to December 19.',
    raised: '[AMOUNT]',
    goal: '[AMOUNT]',
    previewPercent: 30,
    cta: 'See all campaigns',
    image: {
      src: '/images/home/shoebox-raiser-2026-1.jpg',
      alt: 'Shoebox Raiser poster from the Mississauga Ram Mandir Youth Group, November 26 to December 19',
      fit: 'contain',
    },
    imageLabel: 'Shoebox Raiser 2026 poster',
    tone: 'light',
  },
  {
    slug: 'sponsor-an-aarti-or-preeti-bhoj',
    title: 'Sponsor an Aarti or Preeti Bhoj',
    summary: '[Sponsor-a-day pricing and booked dates.]',
    raised: '[AMOUNT]',
    goal: '[AMOUNT]',
    previewPercent: 0,
    cta: 'Sponsor a day',
    imageLabel: 'Preeti Bhoj photo',
    tone: 'light',
  },
];

export function campaignPercent(c: Campaign): number | null {
  if (typeof c.raised !== 'number' || typeof c.goal !== 'number' || c.goal <= 0) return null;
  return Math.min(100, Math.round((c.raised / c.goal) * 100));
}

export const donationFunds = [
  'Building Fund (Expansion Project)',
  'General Fund',
  'Jalaram Bapa Bhojan Sponsorship',
] as const;
export const donationAmounts = [11, 21, 51, 101] as const;
export const donationFrequencies = ['One-time', 'Monthly'] as const;
