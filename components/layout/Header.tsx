'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { ArrowIcon, MenuIcon, UserIcon } from '@/components/symbols/Icons';
import { TempleEmblem } from '@/components/symbols/Decor';
import { activeNav, mainNav } from './nav';
import dynamic from 'next/dynamic';

const MobileDrawer = dynamic(() => import('./MobileDrawer').then((m) => m.MobileDrawer), { ssr: false });

const COMPACT_AFTER = 120;

/**
 * Sticky main navigation with the hanging logo badge. The top bar above it scrolls away naturally;
 * after 120px the header turns compact (badge shrinks to 96px tall) using transforms only, so there is
 * no layout shift.
 */
export function Header() {
  const pathname = usePathname();
  const active = activeNav(pathname);
  const [compact, setCompact] = useState(false);
  const [drawer, setDrawer] = useState(false);
  /** The drawer code loads on first intent (hover, focus or tap) and then stays mounted. */
  const [drawerReady, setDrawerReady] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setDrawer(false);
  }

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > COMPACT_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep the badge aligned with the top of the top bar, whatever its height.
  useEffect(() => {
    const tb = document.getElementById('topbar');
    if (!tb) return;
    const set = () =>
      document.documentElement.style.setProperty(
        '--tb-h',
        `${Math.round(tb.getBoundingClientRect().height)}px`,
      );
    set();
    const ro = new ResizeObserver(set);
    ro.observe(tb);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <header
        data-compact={compact ? 'true' : 'false'}
        className={cn(
          'sticky top-0 z-40 bg-peach-50 transition-shadow duration-300',
          compact && 'shadow-[0_8px_24px_-16px_rgba(24,30,36,0.35)]',
        )}
      >
        <div className="flex min-h-16 items-center gap-x-6 gap-y-3 py-2 pr-4 pl-[124px] sm:pl-[150px] nav:min-h-[84px] nav:py-3 nav:pr-6 nav:pl-[196px]">
          <nav aria-label="Main" className="hidden nav:block">
            <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-1.5 p-0 text-[15px]">
              {mainNav.map((l) => {
                const on = l.label === active;
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={on ? 'page' : undefined}
                      className={cn(
                        'inline-flex min-h-11 items-center no-underline transition-colors duration-300',
                        on
                          ? 'font-bold text-saffron-700 shadow-[inset_0_-2px_0_#D63F0B]'
                          : 'font-medium text-ink-900 hover:text-saffron-700',
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/login"
              className="hidden min-h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-saffron-700 no-underline shadow-[inset_0_0_0_1.5px_#D63F0B] transition-colors duration-300 hover:bg-peach-50 hover:text-saffron-700 sm:inline-flex"
            >
              <UserIcon />
              Sign in
            </Link>
            <Link href="/donate" className="btn">
              <span>
                Donate<span className="hidden sm:inline"> Now</span>
              </span>
              <span className="ar">
                <ArrowIcon />
              </span>
            </Link>
            <button
              ref={menuBtn}
              type="button"
              aria-label="Open menu"
              aria-expanded={drawer}
              aria-controls="mobile-drawer"
              onPointerEnter={() => setDrawerReady(true)}
              onFocus={() => setDrawerReady(true)}
              onClick={() => {
                setDrawerReady(true);
                setDrawer(true);
              }}
              className="grid size-12 place-items-center rounded-full bg-forest-900 text-white nav:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="logo-badge absolute left-4 flex flex-col items-center justify-center gap-1.5 bg-saffron-600 pb-[18px] text-white no-underline hover:text-white sm:left-6 lg:left-8"
        >
          <TempleEmblem className="logo-emblem" />
          <span className="logo-name text-center font-serif leading-[1.1] font-bold">Ram Mandir</span>
          <span className="logo-city font-semibold tracking-[0.12em] uppercase">Mississauga</span>
        </Link>
      </header>
      {drawerReady && (
        <MobileDrawer
          open={drawer}
          onClose={() => {
            setDrawer(false);
            menuBtn.current?.focus();
          }}
          active={active}
        />
      )}
    </>
  );
}
