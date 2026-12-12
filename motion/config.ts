/** Calm, devotional motion: nothing bouncy, nothing fast (brief section 7). */
export const EASE = {
  enter: 'power3.out',
  transition: 'power2.inOut',
  scrub: 'none',
} as const;

export const DUR = {
  reveal: 0.8,
  hover: 0.35,
  page: 0.5,
} as const;

export const LENIS = { lerp: 0.09, smoothWheel: true, syncTouch: false } as const;

/** Sticky header height used for anchor offsets. */
export const HEADER_OFFSET = 110;

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
