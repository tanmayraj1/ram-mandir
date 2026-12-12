import { cn } from '@/lib/cn';

/**
 * Campaign progress bar with a value tooltip that follows the fill (animated by the motion engine
 * through the --p custom property).
 */
export function ProgressBar({
  percent,
  label,
  tone = 'light',
}: {
  /** 0 to 100. */
  percent: number;
  /** Tooltip text. A number shows "62%" and counts up; a placeholder stays as written. */
  label: string;
  tone?: 'light' | 'dark';
}) {
  const numeric = /^\d+%$/.test(label);
  return (
    <div
      data-progress={percent}
      className={cn('relative mt-8 h-1.5 rounded-md', tone === 'dark' ? 'bg-white' : 'bg-ink-900')}
      style={{ ['--p' as string]: percent }}
      role="presentation"
    >
      <div
        className={cn('h-full rounded-md', tone === 'dark' ? 'bg-saffron-400' : 'bg-saffron-600')}
        style={{ width: 'calc(var(--p) * 1%)' }}
      />
      <span
        data-progress-label={numeric ? 'number' : 'text'}
        className={cn(
          'absolute -top-[30px] -translate-x-1/2 rounded-md px-2 py-0.5 text-xs whitespace-nowrap',
          tone === 'dark' ? 'bg-white text-ink-900' : 'bg-ink-900 text-white',
        )}
        style={{ left: 'calc(var(--p) * 1%)' }}
      >
        {label}
      </span>
    </div>
  );
}
