'use client';

import { cn } from '@/lib/cn';

/** Client-side pagination: numbered circles plus "Next page". The current page carries aria-current. */
export function Pagination({
  page,
  pages,
  onChange,
  label = 'Pages',
}: {
  page: number;
  pages: number;
  onChange: (p: number) => void;
  label?: string;
}) {
  if (pages <= 1) return null;
  return (
    <nav aria-label={label} className="flex flex-wrap justify-center gap-2.5">
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? 'page' : undefined}
          aria-label={`Page ${p}`}
          onClick={() => onChange(p)}
          className={cn(
            'grid size-11 place-items-center rounded-full transition-colors duration-300',
            p === page ? 'bg-saffron-600 font-semibold text-white' : 'bg-peach-50 text-ink-900 hover:bg-peach-100',
          )}
        >
          {p}
        </button>
      ))}
      {page < pages && (
        <button
          type="button"
          onClick={() => onChange(page + 1)}
          className="min-h-11 rounded-full bg-peach-50 px-[18px] text-ink-900 transition-colors duration-300 hover:bg-peach-100"
        >
          Next page
        </button>
      )}
    </nav>
  );
}
