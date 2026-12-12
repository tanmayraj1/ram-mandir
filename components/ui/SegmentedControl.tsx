'use client';

import { cn } from '@/lib/cn';

/** Pill segmented control of toggle buttons (aria-pressed), forest when selected. */
export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cn('flex w-max gap-1.5 rounded-full bg-peach-50 p-1', className)}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={cn(
            'min-h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-300',
            value === o ? 'bg-forest-900 text-white' : 'bg-transparent text-ink-900 hover:bg-white',
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
