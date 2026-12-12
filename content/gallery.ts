export type GalleryTag = 'festivals' | 'aarti' | 'community' | 'banquet';

export interface GalleryPhoto {
  label: string;
  tag: GalleryTag;
  src?: string;
  alt?: string;
}

export const galleryFilters: { id: GalleryTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'aarti', label: 'Aarti' },
  { id: 'community', label: 'Community' },
  { id: 'banquet', label: 'Banquet hall' },
];

/** Home gallery tiles, in design order. Tiles without `src` show a labelled slot until photos arrive. */
export const homeGallery: GalleryPhoto[] = [
  { label: 'Holi celebration', tag: 'festivals' },
  { label: 'Evening aarti', tag: 'aarti' },
  { label: 'Mandir murtis', tag: 'aarti' },
  { label: 'Seniors dinner', tag: 'community' },
  { label: 'Diwali diyas', tag: 'festivals' },
  {
    label: 'Banquet hall',
    tag: 'banquet',
    src: '/images/hall/hall-08.jpeg',
    alt: 'The banquet hall set for a wedding, with a decorated mandap and an aisle of flowers',
  },
];

export const albums = ['Holi Celebration 2024', 'Seniors Dinner 2023', 'Seniors Dinner 2022'] as const;

export interface NewsItem {
  kind: string;
  title: string;
  linkLabel: string;
  href: string;
  imageLabel: string;
  image?: { src: string; alt: string; fit: 'cover' | 'contain' };
}

export const homeNews: NewsItem[] = [
  {
    kind: 'Message',
    title: "Pandit Sharma's message for Navratri",
    linkLabel: 'Watch the message',
    href: '/gallery',
    imageLabel: 'Navratri message',
  },
  {
    kind: 'Gallery',
    title: 'Holi Celebration 2024 photos',
    linkLabel: 'View the album',
    href: '/gallery',
    imageLabel: 'Holi 2024',
    image: { src: '/images/posters/holi-2024.jpg', alt: 'Holi 2024 celebration poster', fit: 'contain' },
  },
  {
    kind: 'Gallery',
    title: 'Seniors Dinner 2023 photos',
    linkLabel: 'View the album',
    href: '/gallery',
    imageLabel: 'Seniors dinner 2023',
  },
];

/** Hero crossfade until the temple supplies /public/video/mandir.mp4. */
export const heroSlides = [
  { src: '/images/hall/hall-08.jpeg', alt: 'The mandir banquet hall decorated for a wedding' },
  { src: '/images/hall/hall-02.jpg', alt: 'A mandap with red and white flowers on the hall stage' },
  { src: '/images/hall/hall-05.jpg', alt: 'A red and gold mandap prepared for a ceremony' },
];

/** Pandit Sharma's video messages (content.md). Individual video links to confirm; until then each opens the channel. */
export const videoLibrary = [
  { title: "Pandit Sharma's message for Shivratri", href: 'https://www.youtube.com/c/MississaugaRamMandir' },
  { title: "Pandit Sharma's message for Navratri", href: 'https://www.youtube.com/c/MississaugaRamMandir' },
  { title: "Pandit Sharma's message for New Year", href: 'https://www.youtube.com/c/MississaugaRamMandir' },
] as const;
