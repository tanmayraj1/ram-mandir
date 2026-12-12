import type { ReactNode } from 'react';
import { Chakra } from '@/components/symbols/Chakra';
import { ButtonLink } from './Button';

/** Saffron rounded call-to-action band with a chakra in the corner. */
export function CtaBand({
  title,
  action,
  children,
}: {
  title: ReactNode;
  action: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <section className="wrap py-[100px]">
      <div
        data-reveal=""
        className="on-saffron relative flex flex-col items-center gap-[22px] overflow-hidden rounded-[32px] bg-saffron-600 px-6 py-16 text-center sm:px-8 sm:py-[72px]"
      >
        <div className="pointer-events-none absolute -bottom-[100px] -left-20">
          <Chakra size={340} color="#FFFFFF" opacity={0.14} tilt={40} scroll />
        </div>
        <h2 className="relative max-w-[760px] text-white">{title}</h2>
        {children && <div className="relative max-w-[620px] text-peach-50">{children}</div>}
        <ButtonLink href={action.href} variant="white" className="relative">
          {action.label}
        </ButtonLink>
      </div>
    </section>
  );
}
