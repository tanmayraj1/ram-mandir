import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Chip } from './Chip';

/** Chip, H2 (line-masked reveal) and optional intro, centred by default. */
export function SectionHeading({
  chip,
  title,
  intro,
  align = 'center',
  chipTone = 'peach',
  dark = false,
  titleClassName,
  className,
  id,
}: {
  chip: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'center' | 'left';
  chipTone?: 'peach' | 'white' | 'forest';
  dark?: boolean;
  titleClassName?: string;
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      <Chip tone={chipTone}>{chip}</Chip>
      <h2 id={id} data-split="" className={cn('split-target', dark && 'text-white', titleClassName)}>
        {title}
      </h2>
      {intro && (
        <p data-reveal="" className={cn('max-w-[640px]', dark ? 'text-mist text-lg' : 'text-ink-500')}>
          {intro}
        </p>
      )}
    </div>
  );
}
