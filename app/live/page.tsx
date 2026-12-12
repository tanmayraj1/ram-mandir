import type { Metadata } from 'next';
import { videoLibrary } from '@/content/gallery';
import { site } from '@/content/site';
import { LitePlayer } from '@/components/live/LitePlayer';
import { PrayerForm } from '@/components/live/PrayerForm';
import { TodayStreams } from '@/components/live/TodayStreams';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { PictureSlot } from '@/components/ui/PictureSlot';

export const metadata: Metadata = {
  title: 'Live Darshan',
  description:
    "Watch the aarti live from Mississauga's Ram Mandir on YouTube, send a prayer request and make an offering from wherever you are.",
  alternates: { canonical: '/live' },
};

export default function LivePage() {
  const live = site.isLive;
  return (
    <>
      <PageHero title="Live Darshan" crumb="Live Darshan" />

      <div className="wrap flex flex-wrap items-start gap-7 pt-10 pb-[90px]">
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-[18px]">
          <LitePlayer live={live} />
          <div className="flex flex-wrap items-center justify-between gap-3.5">
            <div>
              <h2 className="text-[clamp(24px,2.6vw,30px)]">Mississauga&apos;s Ram Mandir Live Channel</h2>
              <p className="text-ink-500">
                {live ? 'Streaming now' : 'Aartis are streamed live on YouTube. Press play for the latest stream.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`${site.youtube.channel}?sub_confirmation=1`}
                rel="noopener"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#E2D3CA] bg-white px-5 font-semibold text-ink-900 no-underline hover:bg-peach-25 hover:text-ink-900"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" />
                </svg>
                Notify me when live
              </a>
              <a
                href={site.youtube.channel}
                rel="noopener"
                className="inline-flex min-h-12 items-center rounded-full bg-ink-900 px-5 font-semibold text-white no-underline hover:bg-ink-700 hover:text-white"
              >
                Open YouTube channel
              </a>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
          <div className="on-saffron relative flex flex-col gap-3 overflow-hidden rounded-[28px] bg-saffron-600 p-[26px] text-white">
            <div className="pointer-events-none absolute -right-10 -bottom-10" aria-hidden="true">
              <Diya size={160} />
            </div>
            <h2 className="relative text-2xl text-white">Offer during this aarti</h2>
            <p className="relative max-w-[220px]">Make an offering from wherever you are watching.</p>
            <a
              href={site.kindPathUrl}
              rel="noopener"
              className="relative inline-flex min-h-12 items-center self-start rounded-full bg-white px-[22px] font-semibold text-ink-900 no-underline hover:bg-peach-50 hover:text-ink-900"
            >
              Make an offering
            </a>
          </div>
          <TodayStreams isLive={live} />
          <PrayerForm />
        </aside>
      </div>

      <section className="relative overflow-hidden bg-peach-25 pt-[90px] pb-[100px]">
        <div className="pointer-events-none absolute top-5 -right-[120px]">
          <Chakra size={380} color="#D63F0B" opacity={0.07} tilt={30} />
        </div>
        <div className="wrap relative flex flex-col gap-8">
          <h2 data-split="" className="text-[clamp(30px,3vw,42px)]">
            Video library
          </h2>
          <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-[22px] p-0">
            {videoLibrary.map((v) => (
              <li key={v.title}>
                <a href={v.href} rel="noopener" className="card-lift flex flex-col gap-2.5 rounded-[22px] text-ink-900 no-underline hover:text-saffron-ink">
                  <PictureSlot label="Video thumbnail" className="aspect-video rounded-[22px]" />
                  <span className="font-serif text-[19px]">{v.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
