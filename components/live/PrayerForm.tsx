'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { prayerSchema, type PrayerValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ArrowIcon } from '@/components/symbols/Icons';

/** Prayer request for the sankalp. Phase 2: a server action emails it to admin@rammandir.ca. */
export function PrayerForm() {
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PrayerValues>({ resolver: zodResolver(prayerSchema) });
  useEffect(() => {
    if (sent) ref.current?.focus();
  }, [sent]);

  return (
    <div className="flex flex-col gap-3 rounded-[28px] bg-peach-50 p-6">
      <h2 className="text-[22px]">Send a prayer request</h2>
      {sent ? (
        <FormSuccess title="Request sent" headingRef={ref}>
          <p>Your names will be passed to the pandit for the sankalp.</p>
        </FormSuccess>
      ) : (
        <form noValidate onSubmit={handleSubmit(() => setSent(true))} className="relative flex flex-col gap-3">
          <Field
            as="textarea"
            rows={3}
            label="Name and occasion"
            placeholder="Names to include in the sankalp"
            error={errors.request?.message}
            {...register('request')}
          />
          <Honeypot register={register('website')} />
          <button type="submit" className="btn justify-center">
            Send request
            <span className="ar">
              <ArrowIcon />
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
