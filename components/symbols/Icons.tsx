import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size: number, rest: SVGProps<SVGSVGElement>) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  'aria-hidden': true as const,
  focusable: 'false' as const,
  ...rest,
});

export const ArrowIcon = ({ size = 14, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const FlameIcon = ({ size = 12, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M12 2c2 4 5 6 5 10a5 5 0 0 1-10 0c0-4 3-6 5-10z" />
  </svg>
);
export const PlayIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M7 4v16l13-8z" />
  </svg>
);
export const PlayRoundIcon = ({ size = 30, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);
export const ClockIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const PinIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const PhoneIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
export const MailIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const UserIcon = ({ size = 16, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);
export const MenuIcon = ({ size = 22, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = ({ size = 22, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ChevronRight = ({ size = 12, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="m9 6 6 6-6 6" />
  </svg>
);
export const ChevronDown = ({ size = 18, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/* Social marks, simplified as in the design. */
export const XIcon = ({ size = 14, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);
export const FacebookIcon = ({ size = 14, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />
  </svg>
);
export const InstagramIcon = ({ size = 15, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
  </svg>
);
export const YoutubeIcon = ({ size = 15, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zm4 4v6l5-3z" />
  </svg>
);

/* Service icons from the Home design (24px grid, drawn at 32px). */
export const DiyaLineIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="currentColor">
    <path d="M12 3c1.5 3 3.5 4.5 3.5 7a3.5 3.5 0 0 1-7 0c0-2.5 2-4 3.5-7zM3 15h18c-1 3-4.5 5-9 5s-8-2-9-5z" />
  </svg>
);
export const KalashIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M8 21h8M9 21c0-3-3-4-3-8h12c0 4-3 5-3 8M6 13c0-4 2.5-7 6-7s6 3 6 7M12 6V3M9 4l3 2 3-2" />
  </svg>
);
export const HallIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6" />
  </svg>
);
export const BagIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
export const DrumIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <ellipse cx="9" cy="8" rx="5" ry="2" />
    <path d="M4 8v8c0 1.1 2.2 2 5 2s5-.9 5-2V8" />
    <ellipse cx="18" cy="12" rx="3" ry="1.4" />
    <path d="M15 12v6c0 .8 1.3 1.4 3 1.4s3-.6 3-1.4v-6" />
  </svg>
);
export const HeartIcon = ({ size = 32, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
  </svg>
);
export const TempleLineIcon = ({ size = 28, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 21h18M5 21V10l7-6 7 6v11" />
  </svg>
);
export const BookIcon = ({ size = 28, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 6h16v12H4zM8 10h8M8 14h5" />
  </svg>
);
export const StarIcon = ({ size = 28, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
  </svg>
);
export const ShieldIcon = ({ size = 18, ...r }: P) => (
  <svg {...base(size, r)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);
