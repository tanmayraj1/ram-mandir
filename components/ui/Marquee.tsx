import type { ReactNode } from 'react';

/**
 * Continuous ticker. The track holds the items twice so the loop is seamless; the motion engine moves it
 * and reacts to scroll velocity. Decorative: the same links exist elsewhere on the page.
 */
export function Marquee({ items, separator, speed = 40 }: { items: string[]; separator: ReactNode; speed?: number }) {
  const row = [...items, ...items];
  return (
    <div aria-hidden="true" data-marquee={speed} className="overflow-hidden bg-saffron-600 py-[26px]">
      <div className="flex w-max items-center gap-10 font-serif text-[26px] whitespace-nowrap text-white sm:text-[34px]">
        {row.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {t}
            {separator}
          </span>
        ))}
      </div>
    </div>
  );
}
