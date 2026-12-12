import type { ComponentType, ReactNode, SVGProps } from 'react';
import { cn } from '@/lib/cn';

/** Pill row of icon + label facts, used at the top of detail pages. */
export function InfoPills({
  items,
}: {
  items: { Icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>; strong: string; rest?: string }[];
}) {
  return (
    <ul className="m-0 flex max-w-full list-none flex-wrap gap-2.5 rounded-[28px] bg-peach-50 p-2 sm:w-max sm:rounded-full">
      {items.map(({ Icon, strong, rest }) => (
        <li key={strong} className="inline-flex items-center gap-2 py-1 pr-3.5 pl-1 text-sm">
          <span className="grid size-9 flex-none place-items-center rounded-full bg-saffron-600 text-white">
            <Icon size={16} />
          </span>
          <span>
            <strong>{strong}</strong>
            {rest && ` · ${rest}`}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** List with a saffron tick before each line. */
export function TickList({ items, className }: { items: readonly ReactNode[]; className?: string }) {
  return (
    <ul className={cn('m-0 flex list-none flex-col gap-2.5 p-0', className)}>
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#D63F0B" strokeWidth="2.5" className="mt-[3px] flex-none" aria-hidden="true">
            <path d="m5 12 5 5 9-10" />
          </svg>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}
