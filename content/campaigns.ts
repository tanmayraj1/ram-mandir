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
  /** Small label above the progress bar on the Campaigns page. */
  label: string;
  /** Where the card's button goes. Defaults to the campaign's detail page. */
  href?: string;
  /** Sponsor-a-day counts days instead of dollars. */
  dayCount?: { sponsored: Placeholder | number; open: Placeholder | number };
  detail?: CampaignDetail;
}

export interface CampaignDetail {
  heroLabel: string;
  intro: string;
  donors: Placeholder | number;
  photos: string[];
  sections: { title: string; text?: string; list?: string[] }[];
  namingTiers?: { name: string; amount: Placeholder | string }[];
  /** Offer 12/24/36-month pledges as well as a one-time gift. */
  pledges: boolean;
  give: { label: string; href: string; note: string };
}

const kindPath = 'https://www.kind-path.org/give/mississauga-s-ram-mandir';
const givingNote = 'Secure giving by KindPath. Official tax receipt emailed automatically.';

export const pledgePlans = [
  { id: 'One-time', text: 'A single gift to the Building Fund.' },
  { id: '12 months', text: 'Pledge an amount and pay it over 12 months, with a reminder each month.' },
  { id: '24 months', text: 'Pledge an amount and pay it over 24 months, with a reminder each month.' },
  { id: '36 months', text: 'Pledge an amount and pay it over 36 months, with a reminder each month.' },
] as const;
export type PledgePlan = (typeof pledgePlans)[number]['id'];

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
    label: 'Building Fund',
    detail: {
      heroLabel: 'Expansion project render or site photo',
      intro:
        'For more than 24 years the mandir has grown with its community, from a unit on Timberlea Boulevard to 270 Export Boulevard. The expansion project will give more room for worship, classes and celebrations. [Project scope, timeline and plans from the expansion project flyer.]',
      donors: '[COUNT]',
      photos: ['Floor plan or render', 'Current hall photo'],
      sections: [
        {
          title: 'Why it matters',
          text: 'Festivals, classes and seniors programs regularly fill the current space. [Add attendance or class figures from the mandir office.]',
        },
        { title: 'What your gift builds', list: ['[Project element 1]', '[Project element 2]', '[Project element 3]'] },
      ],
      namingTiers: [
        { name: 'Brick', amount: '[AMOUNT]' },
        { name: 'Tile', amount: '[AMOUNT]' },
        { name: 'Pillar', amount: '[AMOUNT]' },
      ],
      pledges: true,
      give: { label: 'Give to the Building Fund', href: kindPath, note: givingNote },
    },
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
    label: 'Jalaram Bapa Bhojan',
    detail: {
      heroLabel: 'Bhojan seva photo',
      intro:
        'Each month the mandir holds a Jalaram Bapa Satsang, and a bhojan is served to every devotee who attends. Sponsoring the bhojan is a way to serve the community and mark a family occasion. [Sponsorship amounts and how sponsors are acknowledged, from the mandir office.]',
      donors: '[COUNT]',
      photos: ['Jalaram Bapa Satsang photo', 'Bhojan being served'],
      sections: [{ title: 'When the satsang is held', text: 'Monthly at the mandir. Dates: [to confirm].' }],
      pledges: false,
      give: { label: 'Sponsor a Bhojan', href: kindPath, note: givingNote },
    },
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
    image: {
      src: '/images/home/shoebox-raiser-2026-1.jpg',
      alt: 'Shoebox Raiser poster from the Mississauga Ram Mandir Youth Group, November 26 to December 19',
      fit: 'contain',
    },
    imageLabel: 'Shoebox Raiser 2026 poster',
    tone: 'light',
    label: 'Community seva',
    cta: 'Donate Now',
    detail: {
      heroLabel: 'Shoebox Raiser 2026 poster',
      intro:
        'The mandir Youth Group is collecting shoeboxes of essentials for local women affected by homelessness, November 26 to December 19. [What to put in a shoebox and where to drop it off, from the poster.]',
      donors: '[COUNT]',
      photos: [],
      sections: [],
      pledges: false,
      give: { label: 'Give to the General Fund', href: kindPath, note: givingNote },
    },
  },
  {
    slug: 'sponsor-an-aarti-or-preeti-bhoj',
    title: 'Sponsor an Aarti or Preeti Bhoj',
    summary: "Mark a birthday, anniversary or memorial by sponsoring a day's aarti or the Preeti Bhoj that follows.",
    raised: '[AMOUNT]',
    goal: '[AMOUNT]',
    previewPercent: 0,
    cta: 'Choose a date',
    imageLabel: 'Preeti Bhoj photo',
    tone: 'light',
    label: 'Sponsor a day',
    href: '/services#sponsor',
    dayCount: { sponsored: '[COUNT]', open: '[COUNT]' },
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

export function getCampaign(slug: string) {
  return campaigns.find((c) => c.slug === slug);
}

export const campaignHref = (c: Campaign) => c.href ?? `/campaigns/${c.slug}`;
