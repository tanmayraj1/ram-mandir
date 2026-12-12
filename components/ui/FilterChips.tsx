'use client';

import { cn } from '@/lib/cn';

/** Toggle-button filter group (aria-pressed), as in the design. */
export function FilterChips<T extends string>({
  label,
  options,
  value,
  onChange,
  tone = 'white',
  className,
}: {
  label: string;
  options: { id: T; label: string; tint?: 'forest' }[];
  value: T;
  onChange: (id: T) => void;
  tone?: 'white' | 'peach';
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap justify-center gap-2.5', className)}>
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={cn(
              'min-h-11 rounded-full px-[22px] text-[15px] transition-colors duration-300',
              on
                ? 'bg-saffron-600 font-semibold text-white'
                : o.tint === 'forest'
                  ? 'bg-forest-100 font-semibold text-forest-900 hover:bg-mist'
                  : cn('font-medium text-ink-900 hover:bg-peach-100', tone === 'white' ? 'bg-white' : 'bg-peach-50'),
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
