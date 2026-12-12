'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { eventFilters, events, type EventTag, type TempleEvent } from '@/content/events';
import { isPlaceholder } from '@/content/placeholder';
import { DAYS, TIME_ZONE } from '@/content/schedule';
import { cn } from '@/lib/cn';
import { FilterChips } from '@/components/ui/FilterChips';
import { Pagination } from '@/components/ui/Pagination';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { EventCard } from './EventCard';

const PER_PAGE = 6;
type View = 'Grid' | 'Month';

/** Today's year and month (0-based) in Toronto. */
function torontoMonth() {
  const [y, m] = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit' })
    .format(new Date())
    .split('-')
    .map(Number);
  return { year: y!, month: m! - 1 };
}

function onDay(e: TempleEvent, date: Date) {
  if (e.weekly) return DAYS.indexOf(e.weekly.day) === date.getUTCDay();
  return typeof e.date === 'string' && !isPlaceholder(e.date) && e.date === date.toISOString().slice(0, 10);
}

/**
 * Month view: a 7-column calendar from 768px, an agenda list below it. Weekly pujas appear on their weekday;
 * dated events appear once their date is confirmed, and are listed under "Dates to be confirmed" until then.
 * Mounted only after the visitor picks Month, so reading today's date never causes a hydration mismatch.
 */
function MonthView({ list }: { list: TempleEvent[] }) {
  const [cursor, setCursor] = useState(torontoMonth);
  const days = useMemo(() => {
    const count = new Date(Date.UTC(cursor.year, cursor.month + 1, 0)).getUTCDate();
    return Array.from({ length: count }, (_, i) => {
      const date = new Date(Date.UTC(cursor.year, cursor.month, i + 1));
      return { date, items: list.filter((e) => onDay(e, date)) };
    });
  }, [cursor, list]);
  const lead = days[0]!.date.getUTCDay();
  const title = new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(days[0]!.date);
  const tbc = list.filter((e) => !e.weekly && (typeof e.date !== 'string' || isPlaceholder(e.date)));
  const move = (d: number) =>
    setCursor((c) => {
      const m = c.month + d;
      return { year: c.year + Math.floor(m / 12), month: ((m % 12) + 12) % 12 };
    });
  const weeks: ((typeof days)[number] | null)[][] = [];
  const cells = [...Array<null>(lead).fill(null), ...days];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7).concat(Array(Math.max(0, 7 - cells.slice(i, i + 7).length)).fill(null)));

  const nav = 'min-h-11 rounded-full bg-peach-50 px-[18px] font-semibold text-ink-900 transition-colors hover:bg-peach-100';
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-3">
        <button type="button" className={nav} onClick={() => move(-1)}>
          <span aria-hidden="true">‹ </span>Previous<span className="sr-only"> month</span>
        </button>
        <h2 aria-live="polite" className="text-[26px]">{title}</h2>
        <button type="button" className={nav} onClick={() => move(1)}>
          Next<span className="sr-only"> month</span>
          <span aria-hidden="true"> ›</span>
        </button>
      </div>

      <table className="hidden w-full table-fixed border-separate border-spacing-1.5 md:table">
        <caption className="sr-only">Events in {title}</caption>
        <thead>
          <tr>
            {DAYS.map((d) => (
              <th key={d} scope="col" className="pb-1 text-left text-[13px] font-semibold text-ink-500">
                <abbr title={d} className="no-underline">{d.slice(0, 3)}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((w, i) => (
            <tr key={i}>
              {w.map((cell, j) => (
                <td key={j} className={cn('h-28 rounded-2xl p-2 align-top', cell ? 'border border-line bg-white' : '')}>
                  {cell && (
                    <>
                      <div className="text-sm font-semibold text-ink-900">{cell.date.getUTCDate()}</div>
                      <ul className="m-0 mt-1 flex list-none flex-col gap-1 p-0">
                        {cell.items.map((e) => (
                          <li key={e.slug}>
                            <Link href={`/events/${e.slug}`} className="block rounded-lg bg-peach-50 px-2 py-1 text-xs leading-snug font-medium text-saffron-800 no-underline hover:bg-peach-100">
                              {e.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ol className="m-0 flex list-none flex-col gap-3 p-0 md:hidden">
        {days
          .filter((d) => d.items.length)
          .map((d) => (
            <li key={d.date.toISOString()} className="rounded-[20px] border border-line p-4">
              <div className="text-sm font-semibold text-ink-900">
                {new Intl.DateTimeFormat('en-CA', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d.date)}
              </div>
              <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0">
                {d.items.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="font-medium">
                      {e.title}
                    </Link>{' '}
                    <span className="text-sm text-ink-500">{e.time}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
      </ol>

      {tbc.length > 0 && (
        <div className="rounded-[24px] bg-peach-25 p-5">
          <h3 className="text-lg">Dates to be confirmed</h3>
          <ul className="m-0 mt-2 flex list-none flex-wrap gap-x-5 gap-y-1.5 p-0">
            {tbc.map((e) => (
              <li key={e.slug}>
                <Link href={`/events/${e.slug}`}>{e.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Filters, grid/month toggle, paginated grid and month view for /events. */
export function EventsBrowser() {
  const [filter, setFilter] = useState<EventTag | 'all'>('all');
  const [view, setView] = useState<View>('Grid');
  const [page, setPage] = useState(1);
  const list = events.filter((e) => filter === 'all' || e.tags.includes(filter));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <FilterChips
          label="Filter events"
          options={eventFilters}
          value={filter}
          onChange={(f) => {
            setFilter(f);
            setPage(1);
          }}
          tone="peach"
          className="justify-start"
        />
        <SegmentedControl label="View" options={['Grid', 'Month'] as const} value={view} onChange={setView} />
      </div>
      <p role="status" className="sr-only">
        {list.length} {list.length === 1 ? 'event' : 'events'}
        {view === 'Grid' && pages > 1 ? `, page ${current} of ${pages}` : ''}
      </p>

      {view === 'Grid' ? (
        <>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,460px),1fr))] gap-6 p-0">
            {shown.map((e) => (
              <li key={e.slug}>
                <EventCard event={e} />
              </li>
            ))}
          </ul>
          <Pagination
            page={current}
            pages={pages}
            onChange={(p) => {
              setPage(p);
              document.getElementById('events-top')?.scrollIntoView({ block: 'start' });
            }}
          />
        </>
      ) : (
        <MonthView list={list} />
      )}
    </div>
  );
}
