'use client';

/** People counter: minus, value, plus. The value is announced when it changes. */
export function Stepper({
  label,
  value,
  onChange,
  min = 1,
  max = 20,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  const btn =
    'grid size-11 place-items-center rounded-full bg-peach-50 text-xl text-ink-900 transition-colors hover:bg-peach-100 disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="flex items-center justify-between gap-3">
      <span id="stepper-label" className="text-sm font-semibold">
        {label}
      </span>
      <div role="group" aria-labelledby="stepper-label" className="flex items-center gap-1.5 rounded-full bg-white p-1">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} className={btn} disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))}>
          −
        </button>
        <output aria-live="polite" className="min-w-7 text-center font-bold text-ink-900">
          {value}
        </output>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} className={btn} disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))}>
          +
        </button>
      </div>
    </div>
  );
}
