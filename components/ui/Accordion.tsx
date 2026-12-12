'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { cn } from '@/lib/cn';
import { ChevronDown } from '@/components/symbols/Icons';

export interface AccordionItem {
  q: string;
  a: string;
  link?: { href: string; label: string };
}

/**
 * FAQ accordion: the first item starts open; open items turn saffron. Height and opacity animate with a
 * CSS grid-rows transition (no JS animation library on the initial page load).
 */
export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const base = useId();
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className={cn('flex flex-col gap-3.5', className)}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div
            key={item.q}
            className={cn(
              'rounded-[20px] px-[22px] transition-colors duration-300',
              isOpen ? 'on-saffron bg-saffron-600 text-white' : 'bg-peach-50',
            )}
          >
            <h3 className="m-0 text-[17px]">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                className={cn(
                  'flex min-h-[60px] w-full items-center justify-between gap-4 bg-transparent py-3 text-left font-serif text-[17px]',
                  isOpen ? 'text-white' : 'text-ink-900',
                )}
              >
                {item.q}
                <ChevronDown
                  className={cn('flex-none transition-transform duration-300', isOpen && 'rotate-180')}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className="grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.215,0.61,0.355,1)]"
              style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
            >
              <div className="overflow-hidden">
                <div className="pb-[18px]">
                  <p>{item.a}</p>
                  {item.link && (
                    <Link href={item.link.href} className="mt-2 inline-block font-semibold text-white underline">
                      {item.link.label}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
