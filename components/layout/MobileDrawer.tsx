'use client';

import Link from 'next/link';
import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef } from 'react';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { LazyScope } from '@/motion/LazyScope';
import { useMotion } from '@/motion/MotionProvider';
import { Chakra } from '@/components/symbols/Chakra';
import { ArrowIcon, CloseIcon, PhoneIcon, UserIcon } from '@/components/symbols/Icons';
import { mainNav } from './nav';
import { Socials } from './Socials';

/** Full-screen forest drawer with staggered links and the chakra turning behind. */
export function MobileDrawer({
  open,
  onClose,
  active,
}: {
  open: boolean;
  onClose: () => void;
  active: string | null;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const { stopScroll, startScroll, reduced } = useMotion();

  useEffect(() => {
    if (!open) return;
    stopScroll();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const first = panel.current?.querySelector<HTMLElement>('button, a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button'));
      if (!f.length) return;
      const firstEl = f[0]!;
      const lastEl = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      html.style.overflow = prev;
      startScroll();
    };
  }, [open, onClose, stopScroll, startScroll]);

  const t = reduced ? { duration: 0 } : undefined;

  return (
    <LazyScope>
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-drawer"
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={t ?? { duration: 0.35 }}
            className="on-dark fixed inset-0 z-[60] overflow-y-auto bg-forest-900 text-white"
          >
            <Chakra
              size={560}
              color="#E0A526"
              opacity={0.12}
              tilt={40}
              speed={50}
              className="pointer-events-none absolute -right-48 -bottom-40"
            />
            <div className="relative flex min-h-full flex-col gap-8 px-6 pt-5 pb-10">
              <div className="flex items-center justify-between">
                <span className="font-serif text-xl">{site.name}</span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={onClose}
                  className="grid size-12 place-items-center rounded-full bg-forest-700 text-white"
                >
                  <CloseIcon />
                </button>
              </div>
              <nav aria-label="Main">
                <ul className="m-0 flex list-none flex-col p-0">
                  {mainNav.map((l, i) => (
                    <m.li
                      key={l.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        t ?? { delay: 0.08 + i * 0.05, duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }
                      }
                    >
                      <Link
                        href={l.href}
                        aria-current={l.label === active ? 'page' : undefined}
                        className={cn(
                          'flex min-h-14 items-center border-b border-forest-700 font-serif text-[28px] no-underline',
                          l.label === active ? 'text-saffron-200' : 'text-white hover:text-saffron-200',
                        )}
                      >
                        {l.label}
                      </Link>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto flex flex-wrap gap-3">
                <Link href="/donate" className="btn">
                  Donate Now
                  <span className="ar">
                    <ArrowIcon />
                  </span>
                </Link>
                <Link href="/login" className="btn btn-dark">
                  <UserIcon />
                  Sign in
                </Link>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 text-mist">
                <a
                  href={`tel:${site.phone.tel}`}
                  className="inline-flex min-h-11 items-center gap-2 text-white"
                >
                  <PhoneIcon /> {site.phone.display}
                </a>
                <Socials tone="saffron" />
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyScope>
  );
}
