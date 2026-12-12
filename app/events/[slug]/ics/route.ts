import { events, getEvent } from '@/content/events';
import { eventIcs, hasCalendar } from '@/lib/ics';

export function generateStaticParams() {
  return events.filter(hasCalendar).map((e) => ({ slug: e.slug }));
}

/** Add-to-calendar download (.ics) for an event. 404 until the event's date is confirmed. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const event = getEvent((await params).slug);
  const body = event && eventIcs(event);
  if (!event || !body) return new Response('Not found', { status: 404 });
  return new Response(body, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${event.slug}.ics"`,
    },
  });
}
