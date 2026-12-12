export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Worship', href: '/worship/timings' },
  { label: 'Live', href: '/live' },
  { label: 'Events', href: '/events' },
  { label: 'Campaigns', href: '/campaigns' },
  { label: 'Courses', href: '/courses' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
] as const;

/** Which top-level nav item a pathname belongs to. */
export function activeNav(pathname: string): string | null {
  if (pathname === '/') return 'Home';
  if (pathname.startsWith('/worship')) return 'Worship';
  if (pathname.startsWith('/facilities') || pathname.startsWith('/programs')) return 'Services';
  const hit = mainNav.find((n) => n.href !== '/' && pathname.startsWith(n.href));
  return hit?.label ?? null;
}
