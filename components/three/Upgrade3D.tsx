'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import { can3D, reducedMotionQuery } from './capability';
import type { ChakraOptions, DiyaOptions, PetalOptions, Scene3DProps } from './types';

type Kinds = {
  chakra: ChakraOptions;
  diya: DiyaOptions;
  petals: PetalOptions;
};

// Each scene is its own chunk, fetched only when a device passes can3D() and the slot nears the viewport.
const loaders: { [K in keyof Kinds]: () => Promise<{ default: ComponentType<Scene3DProps<Kinds[K]>> }> } = {
  chakra: () => import('./SudarshanChakra3D'),
  diya: () => import('./Diya3D'),
  petals: () => import('./MarigoldPetals'),
};

function whenIdle(fn: () => void) {
  if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(fn, { timeout: 2500 });
  else setTimeout(fn, 600);
}

/**
 * Shows the SVG fallback (children), then swaps in the WebGL scene once it has drawn its first frame.
 * The SVG stays for good on devices that fail can3D(), and comes back if reduced motion is switched on.
 */
export function Upgrade3D<K extends keyof Kinds>({
  kind,
  options,
  children,
}: {
  kind: K;
  options: Kinds[K];
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [Scene, setScene] = useState<ComponentType<Scene3DProps<Kinds[K]>> | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !can3D()) return;
    let live = true;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        whenIdle(() => {
          loaders[kind]()
            .then((m) => live && setScene(() => m.default as ComponentType<Scene3DProps<Kinds[K]>>))
            .catch(() => {
              /* chunk failed to load: the SVG simply stays */
            });
        });
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    const mq = matchMedia(reducedMotionQuery);
    const onMotion = () => {
      if (!mq.matches) return;
      setScene(null);
      setReady(false);
    };
    mq.addEventListener('change', onMotion);
    return () => {
      live = false;
      io.disconnect();
      mq.removeEventListener('change', onMotion);
    };
  }, [kind]);

  return (
    <div ref={ref} className="relative size-full" data-3d={ready ? 'on' : 'off'} style={{ transformStyle: 'preserve-3d' }}>
      {children && (
        <div
          className="size-full transition-opacity duration-700"
          style={{ opacity: ready ? 0 : 1, transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      )}
      {Scene && (
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
          <Scene options={options} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
