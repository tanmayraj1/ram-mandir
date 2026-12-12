import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { FlameIcon } from '@/components/symbols/Icons';

/** Section label chip: pill with a saffron circle holding a white flame. */
export function Chip({
  children,
  tone = 'peach',
  className,
  reveal = true,
}: {
  children: ReactNode;
  tone?: 'peach' | 'white' | 'forest';
  className?: string;
  reveal?: boolean;
}) {
  return (
    <span
      data-reveal={reveal ? '' : undefined}
      className={cn(
        'chip relative',
        tone === 'white' && 'bg-white',
        tone === 'forest' && 'bg-forest-700 text-white',
        className,
      )}
    >
      <i className="chip-dot text-white">
        <FlameIcon />
      </i>
      {children}
    </span>
  );
}
