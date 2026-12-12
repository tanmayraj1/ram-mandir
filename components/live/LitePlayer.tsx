'use client';

import { useState } from 'react';
import { site } from '@/content/site';
import { PlayRoundIcon } from '@/components/symbols/Icons';

/**
 * Lite YouTube embed: a forest frame with a play button. The iframe (and YouTube's scripts) load only
 * after the visitor presses play.
 */
export function LitePlayer({ live }: { live: boolean }) {
  const [play, setPlay] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-[28px] bg-forest-900">
      {play ? (
        <iframe
          title="Mississauga's Ram Mandir live stream"
          src={`https://www.youtube-nocookie.com/embed/${site.youtube.liveVideoId}?autoplay=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center pt-40 font-semibold text-[#E7ECEA]">
            Live stream from YouTube
          </div>
          {live && (
            <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-[#B91C1C]">
              <span className="live-dot size-2.5 rounded-full bg-live" aria-hidden="true" />
              LIVE
            </span>
          )}
          <button
            type="button"
            onClick={() => setPlay(true)}
            aria-label={live ? 'Play the live stream' : 'Play the latest stream'}
            className="absolute top-1/2 left-1/2 grid size-[84px] -translate-1/2 place-items-center rounded-full bg-saffron-600 text-white shadow-[0_0_0_16px_rgb(214_63_11/0.25)] transition-colors hover:bg-saffron-700 sm:size-[100px]"
          >
            <PlayRoundIcon size={32} />
          </button>
        </>
      )}
    </div>
  );
}
