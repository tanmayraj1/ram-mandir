'use client';

import { useEffect, useState } from 'react';
import { weekly } from '@/content/schedule';
import { cn } from '@/lib/cn';
import { formatTime, toMinutes, torontoNow, type TorontoNow } from '@/lib/time';

/** Today's aartis (America/Toronto) with Ended / Live / Upcoming. Rendered after mount to match the visitor's clock. */
export function TodayStreams({ isLive }: { isLive: boolean }) {
  const [now, setNow] = useState<TorontoNow | null>(null);
  useEffect(() => {
    const tick = () => setNow(torontoNow());
    tick();
    const t = setInterval(tick, 60_000);
    return () => clearInterval(t);
  }, []);

  const items = now ? weekly[now.day].filter((i) => i.kind === 'aarti' && i.start) : [];
  return (
    <div className="rounded-[28px] border border-line px-6 py-[22px]">
      <h2 className="mb-1.5 text-[22px]">Today&apos;s streams</h2>
      {!now ? (
        <p className="py-3.5 text-ink-500">Loading today&apos;s times…</p>
      ) : (
        <dl className="m-0">
          {items.map((i, k) => {
            const start = toMinutes(i.start!);
            const end = i.end ? toMinutes(i.end) : start + 30;
            const state = now.minutes >= end ? 'Ended' : now.minutes >= start && isLive ? 'Live' : now.minutes >= start ? 'Now' : 'Upcoming';
            const hot = state === 'Live';
            return (
              <div key={i.name} className={cn('flex items-center justify-between gap-3 py-3.5', k < items.length - 1 && 'border-b border-[#F3E7E0]')}>
                <dt className={hot ? 'font-semibold' : ''}>{i.name}</dt>
                <dd className={cn('m-0', hot ? 'font-semibold text-[#B91C1C]' : 'text-ink-500')}>
                  {formatTime(i.start!)} · {state}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}
