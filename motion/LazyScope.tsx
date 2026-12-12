'use client';

import { LazyMotion, domAnimation } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Framer Motion features for components that are themselves loaded on demand (drawer, modals, login
 * steps), so the animation library never lands in the initial bundle.
 */
export function LazyScope({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
