import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

/** Grows as each page lands. */
import { courses } from '@/content/courses';

const routes = ['/', '/donate', '/courses', ...courses.map((c) => `/courses/${c.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: 'weekly', priority: r === '/' ? 1 : 0.7 }));
}
