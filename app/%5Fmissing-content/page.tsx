import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import * as about from '@/content/about';
import * as campaigns from '@/content/campaigns';
import * as contact from '@/content/contact';
import * as courses from '@/content/courses';
import * as donate from '@/content/donate';
import * as events from '@/content/events';
import * as facilities from '@/content/facilities';
import * as faqs from '@/content/faqs';
import * as gallery from '@/content/gallery';
import * as programs from '@/content/programs';
import * as schedule from '@/content/schedule';
import * as services from '@/content/services';
import * as site from '@/content/site';
import * as store from '@/content/store';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = {
  title: 'Missing content',
  robots: { index: false, follow: false },
};

// site first, so values other modules re-use from it are listed once, under site.ts.
const modules: [string, Record<string, unknown>][] = [
  ['site.ts', site],
  ['about.ts', about],
  ['schedule.ts', schedule],
  ['events.ts', events],
  ['courses.ts', courses],
  ['campaigns.ts', campaigns],
  ['donate.ts', donate],
  ['services.ts', services],
  ['facilities.ts', facilities],
  ['programs.ts', programs],
  ['gallery.ts', gallery],
  ['store.ts', store],
  ['contact.ts', contact],
  ['faqs.ts', faqs],
];

const TOKEN = /\[[^\]\n]{2,}\]/g;

interface Hit {
  path: string;
  tokens: string[];
  text: string;
}

/** Every string under `value` with a bracketed placeholder in it, with the path to reach it. */
function collect(value: unknown, path: string, seen: WeakSet<object>, out: Hit[]) {
  if (typeof value === 'string') {
    const tokens = value.match(TOKEN);
    if (tokens) out.push({ path, tokens: [...new Set(tokens)], text: value });
    return;
  }
  if (!value || typeof value !== 'object' || seen.has(value)) return;
  seen.add(value);
  if (Array.isArray(value)) {
    value.forEach((v, i) => collect(v, `${path}[${i}]`, seen, out));
    return;
  }
  // Name array items by slug or id where they have one, so the path is easy to find in the file.
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === 'function') continue;
    collect(v, path ? `${path}.${k}` : k, seen, out);
  }
}

function label(path: string, root: Record<string, unknown>) {
  // events[3].price -> events[diwali-show].price
  return path.replace(/^(\w+)\[(\d+)\]/, (m, name: string, i: string) => {
    const item = (root[name] as Record<string, unknown>[] | undefined)?.[Number(i)];
    const key = item && (item.slug ?? item.id);
    return typeof key === 'string' ? `${name}[${key}]` : m;
  });
}

/** Dev-only checklist of everything the temple still has to supply (brief section 12). */
export default function MissingContentPage() {
  if (process.env.NODE_ENV === 'production') notFound();
  const seen = new WeakSet<object>();
  const groups = modules.map(([file, mod]) => {
    const hits: Hit[] = [];
    for (const [name, v] of Object.entries(mod)) if (typeof v !== 'function') collect(v, name, seen, hits);
    return { file, hits: hits.map((h) => ({ ...h, path: label(h.path, mod) })) };
  });
  const total = groups.reduce((n, g) => n + g.hits.length, 0);
  const tokens = new Map<string, number>();
  for (const g of groups) for (const h of g.hits) for (const t of h.tokens) tokens.set(t, (tokens.get(t) ?? 0) + 1);

  return (
    <>
      <PageHero title="Missing content" crumb="Missing content" />
      <section className="wrap flex flex-col gap-10 pt-10 pb-24">
        <div className="flex flex-col gap-3">
          <p className="text-ink-500">
            Development only: this page returns 404 in production. It lists every bracketed placeholder still in{' '}
            <code>/content</code>. Photo slots without a photo show their label on the page and are not listed here.
          </p>
          <p className="font-serif text-2xl text-ink-900">
            {total} placeholders in {groups.filter((g) => g.hits.length).length} files
          </p>
          <ul aria-label="Placeholder tokens" className="m-0 flex list-none flex-wrap gap-2 p-0">
            {[...tokens.entries()]
              .sort((a, b) => b[1] - a[1])
              .map(([t, n]) => (
                <li key={t} className="rounded-full bg-peach-50 px-3 py-1.5 text-sm text-ink-900">
                  {t} <span className="text-ink-500">× {n}</span>
                </li>
              ))}
          </ul>
        </div>
        {groups
          .filter((g) => g.hits.length)
          .map((g) => (
            <section key={g.file} aria-labelledby={`f-${g.file}`} className="flex flex-col gap-3">
              <h2 id={`f-${g.file}`} className="text-2xl">
                content/{g.file} <span className="text-ink-500">({g.hits.length})</span>
              </h2>
              <div className="overflow-x-auto rounded-2xl border border-line" role="region" aria-label={`${g.file} placeholders`} tabIndex={0}>
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-peach-25">
                    <tr>
                      <th scope="col" className="px-4 py-2.5 font-semibold">
                        Where
                      </th>
                      <th scope="col" className="px-4 py-2.5 font-semibold">
                        Text
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {g.hits.map((h) => (
                      <tr key={h.path} className="border-t border-line align-top">
                        <td className="px-4 py-2.5 font-mono text-[13px] whitespace-nowrap text-ink-900">{h.path}</td>
                        <td className="px-4 py-2.5 text-ink-700">{h.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
      </section>
    </>
  );
}
