'use client';

import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef } from 'react';
import { site } from '@/content/site';
import { LazyScope } from '@/motion/LazyScope';
import { useMotion } from '@/motion/MotionProvider';
import { CloseIcon } from '@/components/symbols/Icons';

export function LiveDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  const { stopScroll, startScroll, reduced } = useMotion();

  useEffect(() => {
    if (!open) return;
    stopScroll();
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        // Two focusable items: the close button and the player.
        const iframe = document.getElementById('live-frame');
        e.preventDefault();
        (document.activeElement === close.current ? iframe : close.current)?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      startScroll();
    };
  }, [open, onClose, stopScroll, startScroll]);

  return (
    <LazyScope>
      <AnimatePresence>
        {open && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Mississauga's Ram Mandir live stream"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="on-dark fixed inset-0 z-[90] grid place-items-center bg-[#0B1A17]/95 p-4 sm:p-10"
            onClick={(e) => e.target === e.currentTarget && onClose()}
          >
            <button
              ref={close}
              type="button"
              aria-label="Close the live stream"
              onClick={onClose}
              className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-white text-ink-900"
            >
              <CloseIcon />
            </button>
            <div className="aspect-video w-full max-w-[1100px] overflow-hidden rounded-3xl bg-black">
              <iframe
                id="live-frame"
                src={`https://www.youtube-nocookie.com/embed/${site.youtube.liveVideoId}?autoplay=1&rel=0`}
                title="Mississauga's Ram Mandir live stream"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="size-full border-0"
              />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyScope>
  );
}
