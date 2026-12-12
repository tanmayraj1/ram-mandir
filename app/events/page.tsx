import type { Metadata } from 'next';
import { annualFestivals } from '@/content/events';
import { EventsBrowser } from '@/components/events/EventsBrowser';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { CtaBand } from '@/components/ui/CtaBand';

export const metadata: Metadata = {
  title: 'Events',
  description:
    "Weekly pujas, monthly satsangs and festivals at Mississauga's Ram Mandir, from Maha Shivratri and Holi to Navratri and Diwali.",
  alternates: { canonical: '/events' },
};

export default function EventsPage() {
  return (
    <>
      <PageHero title="Events" crumb="Events" />

      <section id="events-top" aria-label="Upcoming events" className="wrap scroll-mt-28 pt-10 pb-[100px]">
        <EventsBrowser />
      </section>

      <section className="relative overflow-hidden bg-peach-25 py-[90px]">
        <div className="pointer-events-none absolute top-5 -right-[100px]">
          <Chakra size={360} color="#D63F0B" opacity={0.07} tilt={30} />
        </div>
        <div className="wrap relative flex flex-col gap-6">
          <h2 data-split="" className="text-[clamp(30px,3vw,40px)]">
            Festivals we celebrate each year
          </h2>
          <ul data-reveal="" className="m-0 flex list-none flex-wrap gap-3 p-0">
            {annualFestivals.map((f) => (
              <li key={f} className="rounded-full border border-line bg-white px-5 py-2.5">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Help the mandir celebrate every festival"
        action={{ href: '/donate', label: 'Sponsor with a donation' }}
      />
    </>
  );
}
