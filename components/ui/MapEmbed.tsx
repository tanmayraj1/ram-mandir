'use client';

import { useState } from 'react';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { PinIcon } from '@/components/symbols/Icons';

const query = encodeURIComponent(`${site.name}, ${site.address.full}`);

/**
 * Map slot: a labelled panel with directions. The Google Maps iframe only loads when the visitor asks
 * for it, so no third-party script or cookie runs on page load.
 */
export function MapEmbed({ className }: { className?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className={cn('relative overflow-hidden rounded-[28px] bg-slot-2', className)}>
      {show ? (
        <iframe
          title={`Map of ${site.address.short}`}
          src={`https://www.google.com/maps?q=${query}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center text-slot-ink">
          <span className="grid size-14 place-items-center rounded-full bg-saffron-600 text-white">
            <PinIcon size={24} />
          </span>
          <p className="font-serif text-xl text-ink-900">{site.address.full}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setShow(true)}
              className="min-h-12 rounded-full bg-white px-5 font-semibold text-ink-900 transition-colors hover:bg-peach-50"
            >
              Show the map
            </button>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${query}`}
              rel="noopener"
              className="inline-flex min-h-12 items-center rounded-full bg-forest-900 px-5 font-semibold text-white no-underline hover:bg-forest-700 hover:text-white"
            >
              Get directions
            </a>
          </div>
          <p className="text-[13px]">The map loads from Google Maps.</p>
        </div>
      )}
    </div>
  );
}
