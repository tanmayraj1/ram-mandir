import type { Metadata } from 'next';
import { preetiBhojNote, visitGuidance } from '@/content/schedule';
import { site } from '@/content/site';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { CtaBand } from '@/components/ui/CtaBand';
import { Chip } from '@/components/ui/Chip';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { WeekSchedule } from '@/components/worship/WeekSchedule';

export const metadata: Metadata = {
  title: 'Puja and Aarti Timings',
  description:
    "Daily aarti and weekly puja times at Mississauga's Ram Mandir: morning aarti 8:00 AM, afternoon 12:00 PM, evening 8:00 PM, with Shiv, Hanuman and Devi Poojan.",
  alternates: { canonical: '/worship/timings' },
};

export default function TimingsPage() {
  const info = [
    { label: 'Address', value: site.address.full },
    {
      label: 'Phone and email',
      value: (
        <>
          <a href={`tel:${site.phone.tel}`} className="text-ink-900">{site.phone.display}</a> ·{' '}
          <a href={`mailto:${site.email}`} className="text-ink-900">{site.email}</a>
        </>
      ),
    },
    { label: 'Parking', value: site.parking === '[PARKING DETAILS]' ? '[Parking details to confirm]' : site.parking },
  ];
  return (
    <>
      <PageHero title="Puja and Aarti Timings" crumb="Worship" />

      <section className="wrap flex flex-col gap-8 pt-10 pb-[90px]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex max-w-[640px] flex-col gap-3.5">
            <Chip>Daily puja and aarti schedule</Chip>
            <h2 data-split="">Join us for aarti, every day of the week</h2>
            <p data-reveal="" className="text-ink-500">{preetiBhojNote}</p>
          </div>
          <Diya size={180} className="hidden sm:block" />
        </div>
        <WeekSchedule />
      </section>

      <section className="relative overflow-hidden bg-peach-25 pt-[90px] pb-[100px]">
        <div className="pointer-events-none absolute -bottom-[120px] -left-[120px]">
          <Chakra size={420} color="#D63F0B" opacity={0.07} tilt={40} />
        </div>
        <div className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-10">
          <div className="flex flex-col gap-[18px]">
            <Chip tone="white">Plan your visit</Chip>
            <h2 data-split="">Visiting the mandir</h2>
            <dl data-reveal="" className="m-0 flex flex-col gap-3.5">
              {info.map((r) => (
                <div key={r.label} className="rounded-[20px] bg-white px-5 py-[18px]">
                  <dt className="text-[13px] text-ink-500">{r.label}</dt>
                  <dd className="m-0 font-serif text-[19px] text-ink-900">{r.value}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-2 text-[22px]">When you visit</h3>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {visitGuidance.map((g) => (
                <li key={g} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 size-2 flex-none rounded-full bg-saffron-600" />
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <MapEmbed className="min-h-[360px] sm:min-h-[460px]" />
        </div>
      </section>

      <CtaBand title="Can't make it to the mandir? Join the aarti live" action={{ href: '/live', label: 'Watch live darshan' }} />
    </>
  );
}
