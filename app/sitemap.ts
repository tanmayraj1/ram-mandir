import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

import { courses } from '@/content/courses';
import { events } from '@/content/events';
import { campaigns } from '@/content/campaigns';

/** Grows as each page lands. */
const routes = ['/', '/donate', '/courses', ...courses.map((c) => `/courses/${c.slug}`), '/events', ...events.map((e) => `/events/${e.slug}`),
  '/campaigns',
  ...campaigns.filter((c) => c.detail).map((c) => `/campaigns/${c.slug}`),
  '/worship/timings',
  '/live',
  '/about',
  '/services',
  '/facilities',
  '/programs',
  '/gallery',
  '/store',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: 'weekly', priority: r === '/' ? 1 : 0.7 }));
}
