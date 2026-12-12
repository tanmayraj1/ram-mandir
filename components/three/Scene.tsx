'use client';

import { Canvas, useFrame, type CameraProps } from '@react-three/fiber';
import { useEffect, useRef, useState, type ReactNode } from 'react';

function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

/**
 * Shared canvas setup for the decorative scenes: transparent, DPR clamped to 1-1.75, no pointer events,
 * and the render loop paused whenever the canvas is off screen.
 */
export function Scene({ children, camera, onReady }: { children: ReactNode; camera: CameraProps; onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={camera}
        events={undefined}
        style={{ pointerEvents: 'none' }}
      >
        <FirstFrame onReady={onReady} />
        {children}
      </Canvas>
    </div>
  );
}

/** 0 when `el` enters at the bottom of the viewport, 1 when it leaves at the top. */
export function passProgress(el: Element | null) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
}
