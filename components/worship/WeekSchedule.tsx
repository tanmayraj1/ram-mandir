'use client';

import { useEffect, useState } from 'react';
import { DAYS, monthlyTimings, weekly, type ScheduleItem } from '@/content/schedule';
import { cn } from '@/lib/cn';
import { formatTime, torontoNow } from '@/lib/time';

function timeLabel(i: ScheduleItem) {
  if (!i.start) return 'After aarti';
  if (!i.end) return formatTime(i.start);
  return `${formatTime(i.start).replace(/ (AM|PM)$/, '')} to ${formatTime(i.end)}`;
}

/** Shorter names used on the Timings design. */
const shortName = (n: string) =>
  n.replace('Sunday Morning Satsang', 'Morning Satsang').replace('Evening Hanuman Chalisa', 'Hanuman Chalisa');

/**
 * Weekly schedule cards. Today (America/Toronto) turns forest with a "Today" badge once the page has
 * mounted, so the static HTML never disagrees with the visitor's day.
 */
export function WeekSchedule() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setToday(torontoNow().dayIndex);
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  return (
    <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-[18px] p-0">
      {DAYS.map((day, d) => {
        const on = today === d;
        return (
          <li
            key={day}
            aria-current={on ? 'date' : undefined}
            className={cn(
              'flex flex-col gap-2.5 rounded-3xl border p-[22px] transition-colors duration-500',
              on ? 'on-dark border-forest-900 bg-forest-900 text-white' : 'border-line bg-white',
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className={cn('text-[22px]', on && 'text-white')}>{day}</h3>
              {on && <span className="rounded-full bg-saffron-600 px-2.5 py-[3px] text-xs font-bold text-white">Today</span>}
            </div>
            <dl className="m-0 flex flex-col gap-2 text-[15px]">
              {weekly[day].map((item, k, arr) => (
                <div
                  key={item.name}
                  className={cn(
                    'flex justify-between gap-3 pb-2',
                    k < arr.length - 1 && cn('border-b border-dashed', on ? 'border-[#3B5F57]' : 'border-slot'),
                  )}
                >
                  <dt>{shortName(item.name)}</dt>
                  <dd
                    className={cn(
                      'm-0 font-semibold whitespace-nowrap',
                      item.start ? (on ? 'text-white' : 'text-ink-900') : on ? 'text-saffron-200' : 'text-saffron-700',
                    )}
                  >
                    {timeLabel(item)}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
      <li className="flex flex-col gap-2.5 rounded-3xl border border-peach-50 bg-peach-50 p-[22px]">
        <h3 className="text-[22px]">Every month</h3>
        <dl className="m-0 flex flex-col gap-2 text-[15px]">
          {monthlyTimings.map((m, k) => (
            <div key={m.name} className={cn('flex justify-between gap-3 pb-2', k < monthlyTimings.length - 1 && 'border-b border-dashed border-slot')}>
              <dt>{m.name}</dt>
              <dd className="m-0 font-semibold whitespace-nowrap text-ink-900">{m.date}</dd>
            </div>
          ))}
        </dl>
      </li>
    </ul>
  );
}
