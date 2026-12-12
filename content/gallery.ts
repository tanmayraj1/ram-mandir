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

export type PhotoTag = 'festivals' | 'seniors' | 'community' | 'hall';
export type AlbumId = 'holi-2024' | 'seniors-2023' | 'seniors-2022';

export interface Photo {
  label: string;
  tag: PhotoTag;
  album?: AlbumId;
  src?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
}

export const photoFilters: { id: PhotoTag | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'festivals', label: 'Festivals' },
  { id: 'seniors', label: 'Seniors' },
  { id: 'community', label: 'Community' },
  { id: 'hall', label: 'Hall' },
];

export const galleryAlbums: { id: AlbumId; title: string; cover: string; coverPhoto?: { src: string; alt: string } }[] = [
  {
    id: 'holi-2024',
    title: 'Holi Celebration 2024',
    cover: 'Holi 2024 cover',
    coverPhoto: { src: '/images/posters/holi-2024.jpg', alt: 'Holi 2024 celebration poster' },
  },
  { id: 'seniors-2023', title: 'Seniors Dinner 2023', cover: 'Seniors dinner 2023 cover' },
  { id: 'seniors-2022', title: 'Seniors Dinner 2022', cover: 'Seniors dinner 2022 cover' },
];

/** Gallery page photos. Entries without `src` are labelled slots until the temple supplies the album photos. */
export const galleryPhotos: Photo[] = [
  { label: 'Holi 2024 poster', tag: 'festivals', album: 'holi-2024', src: '/images/posters/holi-2024.jpg', alt: 'Holi 2024 celebration poster', fit: 'contain' },
  { label: 'Holi 2024 photo', tag: 'festivals', album: 'holi-2024' },
  { label: 'Holi 2024 photo', tag: 'festivals', album: 'holi-2024' },
  { label: 'Holi 2024 photo', tag: 'festivals', album: 'holi-2024' },
  { label: 'Seniors dinner 2023 photo', tag: 'seniors', album: 'seniors-2023' },
  { label: 'Seniors dinner 2023 photo', tag: 'seniors', album: 'seniors-2023' },
  { label: 'Seniors dinner 2022 photo', tag: 'seniors', album: 'seniors-2022' },
  { label: 'Seniors dinner 2022 photo', tag: 'seniors', album: 'seniors-2022' },
  {
    label: 'Children in costume',
    tag: 'community',
    src: '/images/gallery/gallery-2022-06-26-a.jpg',
    alt: 'Children in costume with two adults at a mandir program, June 2022',
  },
  {
    label: 'Children presenting',
    tag: 'community',
    src: '/images/gallery/gallery-2022-06-26-b.jpg',
    alt: 'Children presenting in front of the murtis at the mandir, June 2022',
  },
  { label: 'Banquet hall', tag: 'hall', src: '/images/hall/hall-08.jpeg', alt: 'The banquet hall set for a wedding, with a decorated mandap and an aisle of flowers' },
  { label: 'Mandap', tag: 'hall', src: '/images/hall/hall-02.jpg', alt: 'A mandap with red and white flowers on the hall stage' },
  { label: 'Mandap', tag: 'hall', src: '/images/hall/hall-05.jpg', alt: 'A red and gold mandap prepared for a ceremony' },
  { label: 'Stage', tag: 'hall', src: '/images/hall/hall-01.jpg', alt: 'The hall stage dressed with peach drapes, flowers and two gold chairs' },
  { label: 'Mandap', tag: 'hall', src: '/images/hall/hall-04.jpg', alt: 'A lilac and white mandap with pink flowers on the hall stage' },
  { label: 'Mandap', tag: 'hall', src: '/images/hall/hall-10.jpg', alt: 'A mandap of white flowers and green drapes at the end of a candlelit aisle' },
];
