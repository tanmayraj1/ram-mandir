import type { ServiceIcon as Kind } from '@/content/services';

const paths: Record<Kind, React.ReactNode> = {
  katha: <path fill="currentColor" stroke="none" d="M12 3c1.5 3 3.5 4.5 3.5 7a3.5 3.5 0 0 1-7 0c0-2.5 2-4 3.5-7zM3 15h18c-1 3-4.5 5-9 5s-8-2-9-5z" />,
  path: <path d="M4 19h16M6 19V9h12v10M12 9V5M9 5h6" />,
  havan: <path d="M5 20h14l-2-6H7zM12 4c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" />,
  home: <path d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-6h4v6" />,
  child: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </>
  ),
  vivah: (
    <>
      <circle cx="9" cy="14" r="5" />
      <circle cx="15" cy="14" r="5" />
      <path d="m12 3 2 3h-4z" />
    </>
  ),
  antim: <path d="M12 3c1.5 3 3.5 4.5 3.5 7a3.5 3.5 0 0 1-7 0c0-2.5 2-4 3.5-7zM8 21h8" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
};

/** Line icons for the puja and sanskar cards (design/Services.dc.html). */
export function ServiceIcon({ kind }: { kind: Kind }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}
