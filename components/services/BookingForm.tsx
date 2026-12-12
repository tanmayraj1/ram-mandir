'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { bookingWhere, services } from '@/content/services';
import { bookingSchema, type BookingValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ArrowIcon } from '@/components/symbols/Icons';

/**
 * Puja and sanskar booking request. Arriving on /services#sponsor (from Donate and Campaigns) preselects
 * "Sponsor an Aarti or Preeti Bhoj". Phase 2: a server action emails admin@rammandir.ca.
 */
export function BookingForm() {
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { service: services[0]!.option, where: bookingWhere[0] },
  });

  useEffect(() => {
    const pick = () => {
      const s = services.find((x) => `#${x.id}` === window.location.hash);
      if (s) setValue('service', s.option);
    };
    pick();
    window.addEventListener('hashchange', pick);
    return () => window.removeEventListener('hashchange', pick);
  }, [setValue]);
  useEffect(() => {
    if (sent) ref.current?.focus();
  }, [sent]);

  if (sent) {
    return (
      <div className="rounded-[28px] bg-peach-50 p-[30px]">
        <FormSuccess title="Request received" headingRef={ref}>
          <p>The mandir office will contact you to confirm the date, pandit and dakshina.</p>
        </FormSuccess>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  return (
    <form
      noValidate
      id="book"
      onSubmit={handleSubmit(() => setSent(true))}
      className="relative grid scroll-mt-32 grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3.5 rounded-[28px] bg-peach-50 p-6 sm:p-[30px]"
    >
      <Field as="select" label="Service" className="col-span-full" error={errors.service?.message} {...register('service')}>
        {services.map((s) => (
          <option key={s.id}>{s.option}</option>
        ))}
      </Field>
      <Field label="Preferred date" type="date" min={today} error={errors.date?.message} {...register('date')} />
      <Field as="select" label="Where" error={errors.where?.message} {...register('where')}>
        {bookingWhere.map((w) => (
          <option key={w}>{w}</option>
        ))}
      </Field>
      <Field label="Name" placeholder="Full name" autoComplete="name" error={errors.name?.message} {...register('name')} />
      <Field label="Gotra" placeholder="Optional" {...register('gotra')} />
      <Field label="Email" type="email" placeholder="you@example.com" autoComplete="email" error={errors.email?.message} {...register('email')} />
      <Field label="Phone" type="tel" placeholder="905-000-0000" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
      <Honeypot register={register('website')} />
      <button type="submit" className="btn col-span-full">
        Send request
        <span className="ar">
          <ArrowIcon />
        </span>
      </button>
    </form>
  );
}
