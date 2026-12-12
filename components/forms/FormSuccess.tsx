import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Success state shown in place of a form: forest tick, serif heading and a short line. Announced politely. */
export function FormSuccess({
  title,
  children,
  className,
  headingRef,
}: {
  title: string;
  children?: ReactNode;
  className?: string;
  headingRef?: React.Ref<HTMLParagraphElement>;
}) {
  return (
    <div role="status" className={cn('flex fade-in flex-col items-start gap-3', className)}>
      <span className="grid size-12 place-items-center rounded-full bg-forest-900" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5">
          <path d="m5 12 5 5 9-10" />
        </svg>
      </span>
      <p ref={headingRef} tabIndex={-1} className="font-serif text-xl text-ink-900 outline-none">
        {title}
      </p>
      {children}
    </div>
  );
}
