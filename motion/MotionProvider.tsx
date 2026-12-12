'use client';

import { usePathname } from 'next/navigation';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

type Engine = typeof import('./engine');

interface MotionApi {
  /** True once the user allows motion and the engine has loaded. */
  enabled: boolean;
  reduced: boolean;
  stopScroll(): void;
  startScroll(): void;
}

const MotionContext = createContext<MotionApi>({
  enabled: false,
  reduced: false,
  stopScroll() {},
  startScroll() {},
});

export const useMotion = () => useContext(MotionContext);

const QUERY = '(prefers-reduced-motion: reduce)';
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/** Live `prefers-reduced-motion` value (false on the server). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * Inline script for <head>: hides motion targets before first paint only when motion will run,
 * and shows everything again if the engine has not started within 3.5s.
 */
export const motionBootScript = `(function(){try{var d=document.documentElement;if(!matchMedia('${QUERY}').matches){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},3500)}}catch(e){}})();`;

export function MotionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const engineRef = useRef<Engine | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [enabled, setEnabled] = useState(false);
  const firstPath = useRef(true);

  // Load the engine after hydration, unless the user prefers reduced motion. If the preference turns on
  // mid-visit, tear everything down; if it turns off, the next load picks motion up.
  useEffect(() => {
    const html = document.documentElement;
    if (reduced) {
      cleanupRef.current?.();
      cleanupRef.current = null;
      engineRef.current?.getLenis()?.destroy();
      html.classList.remove('js-motion');
      html.classList.add('motion-ready');
      return;
    }
    if (engineRef.current) return;
    let cancelled = false;
    import('./engine')
      .then((engine) => {
        if (cancelled) return;
        engineRef.current = engine;
        engine.startSmoothScroll();
        const main = document.getElementById('main');
        if (main) cleanupRef.current = engine.setupPage(main);
        html.classList.add('motion-ready');
        setEnabled(true);
      })
      .catch(() => html.classList.remove('js-motion'));
    return () => {
      cancelled = true;
    };
  }, [reduced]);

  // Re-wire motion on every client navigation.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    const engine = engineRef.current;
    if (!engine || reduced) return;
    cleanupRef.current?.();
    engine.scrollToTop();
    const id = requestAnimationFrame(() => {
      const main = document.getElementById('main');
      if (main) cleanupRef.current = engine.setupPage(main);
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, reduced]);

  const api = useMemo<MotionApi>(
    () => ({
      enabled: enabled && !reduced,
      reduced,
      stopScroll: () => engineRef.current?.getLenis()?.stop(),
      startScroll: () => engineRef.current?.getLenis()?.start(),
    }),
    [enabled, reduced],
  );

  return <MotionContext.Provider value={api}>{children}</MotionContext.Provider>;
}
