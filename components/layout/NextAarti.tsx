'use client';

import { useEffect, useState } from 'react';
import { formatTime, nextAarti, nextAartiLabel } from '@/lib/time';

/** Computes the next aarti from the weekly schedule in America/Toronto time; refreshes every minute. */
export function useNextAarti() {
  const [n, setN] = useState(() => nextAarti());
  useEffect(() => {
    // The server-rendered value may be minutes old: refresh right after mount, then every minute.
    const tick = () => setN(nextAarti());
    const first = window.setTimeout(tick, 0);
    const t = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
  }, []);
  return { label: nextAartiLabel(n), name: n.item.name, time: formatTime(n.item.start) };
}

export function NextAartiText({ variant }: { variant: 'topbar' | 'card' }) {
  const { label, name, time } = useNextAarti();
  if (variant === 'topbar') {
    return (
      <span suppressHydrationWarning>
        {label.replace(' today', '')}: {time}
      </span>
    );
  }
  return (
    <span>
      <span className="block text-[13px] text-ink-500" suppressHydrationWarning>
        {label}
      </span>
      <span className="block font-serif text-[19px] text-ink-900" suppressHydrationWarning>
        {name} · {time}
      </span>
    </span>
  );
}
