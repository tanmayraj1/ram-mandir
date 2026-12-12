/**
 * The scroll-motion engine. Loaded as a separate chunk after hydration so it never blocks first paint.
 * Pages are server components that mark elements with data attributes; this file wires them up:
 *
 *   data-reveal                fade up (y 40 -> 0), siblings staggered 0.08, once
 *   data-split                 heading lines revealed with a mask (yPercent 100 -> 0), re-split on resize
 *   data-parallax              image moves yPercent -8 -> 8 inside its frame, scrubbed
 *   data-chakra-scroll         chakra rotates with scroll progress (scrub 0.6) on top of its idle spin
 *   data-drift                 large faint background chakra drifts in y and rotation
 *   data-count="24"            number counts up from 0 when it enters
 *   data-progress="62"         campaign bar fills from 0 with the tooltip following
 *   data-marquee               ticker loops; speed and direction follow scroll velocity
 *   data-slide="left|right"    event rows slide in from alternating sides
 *   data-hero-media            home hero media scales 1 -> 0.92 and gains a 28px radius on scroll
 *   data-hero-chakra           home hero chakra rotates faster on scroll
 *   data-pin-steps             (Courses) steps pinned and advanced on scroll, desktop only
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { DUR, EASE, HEADER_OFFSET, LENIS } from './config';

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenis: Lenis | null = null;

export function startSmoothScroll(): Lenis {
  if (lenis) return lenis;
  lenis = new Lenis({
    lerp: LENIS.lerp,
    smoothWheel: LENIS.smoothWheel,
    syncTouch: LENIS.syncTouch,
    autoRaf: false,
    anchors: { offset: -HEADER_OFFSET },
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}

const qa = <T extends Element = HTMLElement>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll<T & Element>(sel)) as T[];

function setupReveal(root: ParentNode) {
  const els = qa(root, '[data-reveal]');
  if (!els.length) return;
  ScrollTrigger.batch(els, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: DUR.reveal, ease: EASE.enter, stagger: 0.08, overwrite: true }),
  });
  // Anything already above the fold on load (e.g. after a hash jump) is shown at once.
  ScrollTrigger.refresh();
}

function setupSplit(root: ParentNode) {
  for (const el of qa(root, '[data-split]')) {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      linesClass: 'split-line',
      onSplit(self) {
        gsap.set(el, { visibility: 'visible' });
        return gsap.from(self.lines, {
          yPercent: 100,
          duration: 0.9,
          ease: EASE.enter,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      },
    });
  }
}

function setupParallax(root: ParentNode) {
  for (const el of qa(root, '[data-parallax]')) {
    gsap.fromTo(
      el,
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }
}

function setupChakras(root: ParentNode) {
  for (const el of qa(root, '[data-chakra-scroll]')) {
    gsap.to(el, {
      rotate: 240,
      ease: EASE.scrub,
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    });
  }
  for (const el of qa(root, '[data-drift]')) {
    gsap.fromTo(
      el,
      { y: -40, rotate: -6 },
      {
        y: 40,
        rotate: 6,
        ease: EASE.scrub,
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: 1 },
      },
    );
  }
}

function setupCounters(root: ParentNode) {
  for (const el of qa(root, '[data-count]')) {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) continue;
    const state = { v: 0 };
    el.textContent = '0';
    gsap.to(state, {
      v: target,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => {
        el.textContent = String(Math.round(state.v));
      },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  }
}

function setupProgress(root: ParentNode) {
  for (const el of qa(root, '[data-progress]')) {
    const target = Number(el.dataset.progress);
    if (!Number.isFinite(target)) continue;
    const label = el.querySelector<HTMLElement>('[data-progress-label]');
    const numeric = label?.dataset.progressLabel === 'number';
    const state = { p: 0 };
    el.style.setProperty('--p', '0');
    gsap.to(state, {
      p: target,
      duration: 1.4,
      ease: EASE.enter,
      onUpdate: () => {
        el.style.setProperty('--p', String(state.p));
        if (label && numeric) label.textContent = `${Math.round(state.p)}%`;
      },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  }
}

function setupMarquee(root: ParentNode) {
  for (const el of qa(root, '[data-marquee]')) {
    const track = el.firstElementChild as HTMLElement | null;
    if (!track) continue;
    const base = Number(el.dataset.marquee) || 40; // seconds per loop
    const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: base, repeat: -1 });
    let direction = 1;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        const v = self.getVelocity();
        if (Math.abs(v) < 5) return;
        direction = v < 0 ? -1 : 1;
        const boost = 1 + Math.min(Math.abs(v) / 600, 3);
        gsap.to(loop, { timeScale: direction * boost, duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.2, ease: 'power2.out', overwrite: false });
      },
    });
    void st;
  }
}

function setupSlides(root: ParentNode) {
  for (const el of qa(root, '[data-slide]')) {
    const from = el.dataset.slide === 'right' ? 80 : -80;
    gsap.fromTo(
      el,
      { x: from, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.9,
        ease: EASE.enter,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );
  }
}

function setupHero(root: ParentNode) {
  const media = root.querySelector<HTMLElement>('[data-hero-media]');
  const hero = media?.closest('section');
  if (media && hero) {
    gsap.fromTo(
      media,
      { scale: 1, borderRadius: 0 },
      {
        scale: 0.92,
        borderRadius: 28,
        ease: EASE.scrub,
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      },
    );
  }
  const chakra = root.querySelector<HTMLElement>('[data-hero-chakra]');
  if (chakra && hero) {
    gsap.to(chakra, {
      rotate: 180,
      ease: EASE.scrub,
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
  }
}

function setupPinnedSteps(root: ParentNode) {
  const mm = gsap.matchMedia();
  for (const el of qa(root, '[data-pin-steps]')) {
    mm.add('(min-width: 1024px)', () => {
      const steps = qa(el, '[data-step]');
      if (steps.length < 2) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: `top ${HEADER_OFFSET + 40}px`,
          end: `+=${steps.length * 60}%`,
          pin: true,
          scrub: 0.6,
        },
      });
      steps.forEach((step, i) => {
        tl.fromTo(step, { opacity: 0.35 }, { opacity: 1, duration: 1 }, i);
        if (i > 0) tl.to(steps[i - 1]!, { opacity: 0.35, duration: 1 }, i);
        step.dataset.active = 'true';
      });
    });
  }
}

/** Wires up every data-attribute motion inside `root`. Returns a cleanup that reverts all of it. */
export function setupPage(root: HTMLElement): () => void {
  const ctx = gsap.context(() => {
    setupHero(root);
    setupSplit(root);
    setupReveal(root);
    setupParallax(root);
    setupChakras(root);
    setupCounters(root);
    setupProgress(root);
    setupMarquee(root);
    setupSlides(root);
    setupPinnedSteps(root);
  }, root);
  // Recalculate once images and fonts settle.
  const refresh = () => ScrollTrigger.refresh();
  window.addEventListener('load', refresh, { once: true });
  void document.fonts?.ready.then(refresh);
  return () => {
    window.removeEventListener('load', refresh);
    ctx.revert();
  };
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
  ScrollTrigger.refresh();
}

export { gsap, ScrollTrigger };
