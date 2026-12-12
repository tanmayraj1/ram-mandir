import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

import { courses } from '@/content/courses';
import { events } from '@/content/events';

/** Grows as each page lands. */
const routes = ['/', '/donate', '/courses', ...courses.map((c) => `/courses/${c.slug}`), '/events', ...events.map((e) => `/events/${e.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: 'weekly', priority: r === '/' ? 1 : 0.7 }));
}
