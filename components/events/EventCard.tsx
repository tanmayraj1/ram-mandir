import Link from 'next/link';
import type { TempleEvent } from '@/content/events';
import { isPlaceholder } from '@/content/placeholder';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
import { PictureSlot } from '@/components/ui/PictureSlot';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function priceLabel(e: TempleEvent) {
  return typeof e.price === 'number' ? `$${e.price}` : e.price;
}

/** Date badge: weekday for weekly events, day/month/year for dated ones (placeholders until confirmed). */
function DateBadge({ event }: { event: TempleEvent }) {
  let big: string;
  let small: [string, string];
  if (event.weekly) {
    big = event.weekly.day.slice(0, 3);
    small = ['Every', 'week'];
  } else if (event.date && !isPlaceholder(event.date)) {
    const [y, m, d] = event.date.split('-');
    big = String(Number(d));
    small = [MONTHS[Number(m) - 1] ?? '', y ?? ''];
  } else {
    big = '[00]';
    small = event.category === 'monthly' ? ['Every', 'month'] : ['[Month]', '[Year]'];
  }
  return (
    <div aria-hidden="true" className="absolute top-5 left-5 flex items-center gap-2.5 rounded-2xl bg-saffron-600 px-4 py-1.5 text-white">
      <b className="font-serif text-[34px] leading-[1.1] font-normal">{big}</b>
      <span className="text-[13px] leading-[1.3]">
        {small[0]}
        <br />
        {small[1]}
      </span>
    </div>
  );
}

export function EventCard({ event }: { event: TempleEvent }) {
  const dark = event.tone === 'dark';
  return (
    <article
      className={cn(
        'card-lift flex h-full flex-col overflow-hidden rounded-[28px] border',
        dark ? 'on-dark border-forest-900 bg-forest-900' : 'border-line bg-white',
      )}
    >
      <div className="relative">
        <PictureSlot label={event.imageLabel} tone={dark ? 'forest' : 'peach'} className="aspect-[16/8]" />
        <DateBadge event={event} />
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <h3 className={cn('text-2xl', dark && 'text-white')}>
          <Link href={`/events/${event.slug}`} className="text-inherit no-underline hover:underline">
            {event.title}
          </Link>
        </h3>
        <p className={dark ? 'text-mist' : 'text-ink-500'}>{event.text}</p>
        <div
          className={cn(
            'mt-auto flex flex-wrap items-center justify-between gap-3 rounded-[20px] px-[18px] py-4 text-sm text-ink-700',
            dark ? 'bg-white' : 'bg-peach-50',
          )}
        >
          <dl className="m-0 flex flex-col gap-1">
            <div>
              <dt className="inline font-bold">{event.ticketed ? 'Tickets:' : 'Entry:'}</dt> <dd className="inline">{priceLabel(event)}</dd>
            </div>
            <div>
              <dt className="inline font-bold">When:</dt> <dd className="inline">{event.when}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Time:</dt> <dd className="inline">{event.time}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Location:</dt> <dd className="inline">{event.venue}</dd>
            </div>
          </dl>
          <ButtonLink href={`/events/${event.slug}`} aria-label={`Event details: ${event.title}`} className="min-h-[46px] text-sm">
            Event details
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
