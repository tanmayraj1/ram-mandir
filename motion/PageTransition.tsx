'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChakraMark } from '@/components/symbols/ChakraMark';
import { prefersReducedMotion } from './config';

type Phase = 'idle' | 'cover' | 'covered' | 'reveal';
const HALF = 250; // ms; cover + reveal is about 500ms in total

function internalHref(a: HTMLAnchorElement): string | null {
  if (a.target && a.target !== '_self') return null;
  if (a.hasAttribute('download') || a.dataset.noTransition !== undefined) return null;
  const url = new URL(a.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null; // same page or hash jump
  return url.pathname + url.search + url.hash;
}

/** Saffron panel wipes up with a small rotating chakra, then wipes away. Skipped on reduced motion. */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (prefersReducedMotion()) return;
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!(a instanceof HTMLAnchorElement)) return;
      const href = internalHref(a);
      if (!href) return;
      e.preventDefault();
      pending.current = href;
      setPhase('cover');
      window.setTimeout(() => {
        setPhase('covered');
        router.push(href);
      }, HALF);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    setPhase('reveal');
    const t = window.setTimeout(() => setPhase('idle'), HALF + 40);
    return () => window.clearTimeout(t);
  }, [pathname]);

  const y = phase === 'cover' || phase === 'covered' ? '0%' : phase === 'reveal' ? '-100%' : '100%';
  const animate = phase === 'cover' || phase === 'reveal';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-saffron-600"
      style={{
        transform: `translate3d(0, ${y}, 0)`,
        transition: animate ? `transform ${HALF}ms cubic-bezier(0.455, 0.03, 0.515, 0.955)` : 'none',
        visibility: phase === 'idle' ? 'hidden' : 'visible',
      }}
    >
      <ChakraMark className="spin size-16 text-white" style={{ animationDuration: '2.4s' }} />
    </div>
  );
}
