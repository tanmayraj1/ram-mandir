'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { Photo } from '@/content/gallery';
import { CloseIcon } from '@/components/symbols/Icons';

/**
 * Photo lightbox on the native <dialog>: focus is trapped and restored by the browser, Escape closes,
 * and the arrow keys or buttons move between photos.
 */
export function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: Photo[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const photo = index !== null ? photos[index] : undefined;
  const move = (step: number) => index !== null && onIndex((index + step + photos.length) % photos.length);
  const nav = 'grid size-12 place-items-center rounded-full bg-white/15 text-2xl text-white transition-colors hover:bg-white/30';

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') move(1);
        if (e.key === 'ArrowLeft') move(-1);
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-[#0b1714]/95 p-0 text-white backdrop:bg-transparent"
    >
      {photo?.src && (
        <div className="flex h-full flex-col gap-3 p-4 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-mist" aria-live="polite">
              {index! + 1} of {photos.length}
            </p>
            <button type="button" onClick={onClose} aria-label="Close photo viewer" className={nav} autoFocus>
              <CloseIcon />
            </button>
          </div>
          <figure className="relative m-0 min-h-0 flex-1">
            <Image src={photo.src} alt={photo.alt ?? photo.label} fill sizes="100vw" className="object-contain" />
          </figure>
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={() => move(-1)} aria-label="Previous photo" className={nav}>
              ‹
            </button>
            <p className="text-center text-[15px]">{photo.alt}</p>
            <button type="button" onClick={() => move(1)} aria-label="Next photo" className={nav}>
              ›
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
