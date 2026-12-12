import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { events, eventGuidelines, getEvent, type TempleEvent } from '@/content/events';
import { isPlaceholder } from '@/content/placeholder';
import { site } from '@/content/site';
import { eventIcs, hasCalendar } from '@/lib/ics';
import { formatTime } from '@/lib/time';
import { TicketForm } from '@/components/events/TicketForm';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ArrowIcon, ClockIcon, FlameIcon, PinIcon } from '@/components/symbols/Icons';
import { Chip } from '@/components/ui/Chip';
import { PictureSlot } from '@/components/ui/PictureSlot';

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = getEvent((await params).slug);
  if (!e) return {};
  return { title: e.title, description: e.text.replace(/\s*\[[^\]]*\]/g, ''), alternates: { canonical: `/events/${e.slug}` } };
}

function dateLine(e: TempleEvent) {
  if (e.weekly) {
    const t = `${formatTime(e.weekly.start)}${e.weekly.end ? ` to ${formatTime(e.weekly.end)}` : ''}`;
    return `${e.when} · ${t}`;
  }
  return `${e.date ?? e.when} · ${e.start ?? e.time} to ${e.end ?? ''}`.trim();
}

/** Event JSON-LD, only when the date is real. */
function eventJsonLd(e: TempleEvent) {
  if (e.weekly || !e.date || isPlaceholder(e.date) || !e.start || isPlaceholder(e.start)) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    startDate: `${e.date}T${e.start}`,
    location: { '@type': 'Place', name: site.name, address: site.address.full },
    url: `${site.url}/events/${e.slug}`,
  };
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const event = getEvent((await params).slug);
  if (!event) notFound();
  const i = events.indexOf(event);
  const prev = events[(i - 1 + events.length) % events.length]!;
  const next = events[(i + 1) % events.length]!;
  const calendarHref = hasCalendar(event) && eventIcs(event) ? `/events/${event.slug}/ics` : undefined;
  const ld = eventJsonLd(event);

  const rows = [
    { Icon: FlameIcon, label: 'Event type', value: event.eventType },
    { Icon: ClockIcon, label: 'Date and time', value: dateLine(event) },
    { Icon: PinIcon, label: 'Location', value: `${event.venue}, ${site.address.short}` },
  ];

  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />}
      <PageHero title="Event Details" crumb={event.title} parent={{ label: 'Events', href: '/events' }} />

      <div className="wrap flex flex-wrap items-start gap-8 pt-10 pb-[100px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px]">
          <Chip>About the event</Chip>
          <h2 className="text-[clamp(30px,3.4vw,40px)]">{event.title}</h2>
          <p className="text-ink-500">{event.description}</p>
          <dl className="m-0 flex flex-col gap-4 rounded-3xl bg-peach-50 p-[22px]">
            {rows.map(({ Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3.5">
                <span className="grid size-11 flex-none place-items-center rounded-full bg-saffron-600 text-white">
                  <Icon size={18} />
                </span>
                <div>
                  <dt className="text-[13px] text-ink-500">{label}</dt>
                  <dd className="m-0 font-serif text-ink-900">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          {event.poster ? (
            <figure className="m-0 flex flex-col gap-2">
              <PictureSlot label="Official event poster" src={event.poster.src} alt={event.poster.alt} fit="contain" sizes="(min-width: 1200px) 760px, 100vw" className="aspect-[4/3] rounded-[28px]" />
              <figcaption className="text-sm text-ink-500">{event.poster.caption}</figcaption>
            </figure>
          ) : (
            <PictureSlot label="Official event poster" className="aspect-[4/3] rounded-[28px]" />
          )}
          {event.ticketed && (
            <>
              <h2 className="text-[28px]">Event guidelines</h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {eventGuidelines.map((g) => (
                  <li key={g} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-2 flex-none rounded-full bg-saffron-600" />
                    {g}
                  </li>
                ))}
              </ul>
            </>
          )}
          <nav aria-label="More events" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-3.5">
            <Link href={`/events/${prev.slug}`} rel="prev" className="rounded-[20px] border border-line p-[18px] text-ink-900 no-underline hover:border-saffron-600">
              <span className="text-[13px] text-ink-500">Previous</span>
              <span className="block font-serif">{prev.title}</span>
            </Link>
            <Link href={`/events/${next.slug}`} rel="next" className="rounded-[20px] border border-line p-[18px] text-right text-ink-900 no-underline hover:border-saffron-600">
              <span className="text-[13px] text-ink-500">Next</span>
              <span className="block font-serif">{next.title}</span>
            </Link>
          </nav>
        </div>

        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-[22px]">
          <div className="flex flex-col gap-3.5 rounded-[28px] bg-peach-50 p-[26px]">
            {event.ticketed ? (
              <>
                <h2 className="text-2xl">Book tickets</h2>
                <TicketForm event={event} calendarHref={calendarHref} />
              </>
            ) : (
              <>
                <h2 className="text-2xl">Join us</h2>
                <p>Entry is free and everyone is welcome. No booking is needed.</p>
                {calendarHref && (
                  <a href={calendarHref} download className="btn justify-center">
                    Add to calendar
                    <span className="ar">
                      <ArrowIcon />
                    </span>
                  </a>
                )}
                <Link href="/worship/timings" className="font-semibold">
                  See the full weekly schedule
                </Link>
              </>
            )}
          </div>
          {event.sponsorTiers && (
            <div className="flex flex-col gap-3 rounded-[28px] border border-line p-[26px]">
              <h2 className="text-[22px]">Sponsor this event</h2>
              <dl className="m-0">
                {event.sponsorTiers.map((t, k) => (
                  <div key={t.name} className={`flex justify-between py-3 ${k < event.sponsorTiers!.length - 1 ? 'border-b border-[#F3E7E0]' : ''}`}>
                    <dt>{t.name}</dt>
                    <dd className="m-0 font-bold">{t.amount}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/donate" className="font-semibold">
                Sponsor with a donation
              </Link>
            </div>
          )}
          <div className="on-dark relative flex flex-col gap-2.5 overflow-hidden rounded-[28px] bg-forest-900 p-[26px] text-white">
            <div className="pointer-events-none absolute -right-[60px] -bottom-[60px]">
              <Chakra size={200} color="#E0A526" opacity={0.25} tilt={45} />
            </div>
            <h2 className="relative text-[22px] text-white">Volunteer at this event</h2>
            <p className="relative text-mist">Help with seating, kitchen or stage. Students earn volunteer hours.</p>
            <Link href="/programs#volunteer" className="relative font-semibold text-saffron-200 hover:text-white">
              Sign up to volunteer
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
