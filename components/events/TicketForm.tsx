'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import type { TempleEvent } from '@/content/events';
import { ticketSchema, type TicketValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ArrowIcon } from '@/components/symbols/Icons';
import { Stepper } from '@/components/ui/Stepper';

const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

/**
 * Ticket booking (design/EventDetails.dc.html). Phase 1 validates and shows the confirmation.
 * Phase 2: a server action stores the booking, emails the tickets and admin@rammandir.ca, and takes
 * payment through [PAYMENT_GATEWAY_LINK].
 */
export function TicketForm({ event, calendarHref }: { event: TempleEvent; calendarHref?: string }) {
  const [booked, setBooked] = useState<number | null>(null);
  const ref = useRef<HTMLParagraphElement>(null);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TicketValues>({ resolver: zodResolver(ticketSchema), defaultValues: { people: 2 } });
  const people = useWatch({ control, name: 'people' }) ?? 1;
  useEffect(() => {
    if (booked) ref.current?.focus();
  }, [booked]);

  if (booked) {
    return (
      <FormSuccess title="Booking confirmed" headingRef={ref}>
        <p>
          Your {booked} {booked === 1 ? 'ticket has' : 'tickets have'} been emailed. Show them at the door.
        </p>
        {calendarHref ? (
          <a
            href={calendarHref}
            download
            className="grid min-h-12 w-full place-items-center rounded-full border border-[#E2D3CA] bg-white font-semibold text-ink-900 no-underline hover:bg-peach-25"
          >
            Add to calendar
          </a>
        ) : (
          <p className="text-sm text-ink-500">A calendar invite will be available once the date is confirmed.</p>
        )}
      </FormSuccess>
    );
  }

  const total = typeof event.price === 'number' ? cad.format(event.price * people) : `${people} × ${event.price}`;
  return (
    <form noValidate onSubmit={handleSubmit((v) => setBooked(v.people))} className="relative flex flex-col gap-3.5">
      <Field label="Name" placeholder="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
      <Field label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <Field label="Phone" type="tel" autoComplete="tel" placeholder="905-000-0000" error={errors.phone?.message} {...register('phone')} />
      <Honeypot register={register('website')} />
      <Controller
        control={control}
        name="people"
        render={({ field }) => <Stepper label="People" value={field.value} onChange={field.onChange} />}
      />
      <div className="flex items-baseline justify-between border-t border-[#EBD3C5] pt-2.5">
        <span className="font-semibold">Total</span>
        <span className="font-serif text-[22px] text-ink-900" aria-live="polite">
          {total}
        </span>
      </div>
      <button type="submit" className="btn justify-center">
        Book now
        <span className="ar">
          <ArrowIcon />
        </span>
      </button>
    </form>
  );
}
