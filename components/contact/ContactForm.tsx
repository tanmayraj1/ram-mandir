'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactTopics } from '@/content/contact';
import { contactSchema, type ContactValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ArrowIcon } from '@/components/symbols/Icons';

/**
 * Contact form. ?topic=hall (and others in content/contact.ts) starts the message for the visitor.
 * Phase 2: a server action emails admin@rammandir.ca.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  useEffect(() => {
    const topic = new URLSearchParams(window.location.search).get('topic');
    const line = topic ? contactTopics[topic] : undefined;
    if (line && !getValues('message')) setValue('message', line);
  }, [getValues, setValue]);
  useEffect(() => {
    if (sent) ref.current?.focus();
  }, [sent]);

  const box = 'min-w-0 flex-[999_1_520px] rounded-[28px] border border-line p-6 sm:p-9';
  if (sent) {
    return (
      <div className={box}>
        <FormSuccess title="Message sent" headingRef={ref}>
          <p className="text-ink-500">Thank you. The mandir office will reply by email or phone.</p>
        </FormSuccess>
      </div>
    );
  }
  return (
    <form
      noValidate
      aria-labelledby="contact-form-title"
      onSubmit={handleSubmit(() => setSent(true))}
      className={`${box} relative grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4`}
    >
      <h2 id="contact-form-title" className="col-span-full text-[32px]">
        Send us a message
      </h2>
      <Field tone="field" label="First name" autoComplete="given-name" placeholder="First name" error={errors.first?.message} {...register('first')} />
      <Field tone="field" label="Last name" autoComplete="family-name" placeholder="Last name" error={errors.last?.message} {...register('last')} />
      <Field tone="field" label="Phone number" type="tel" autoComplete="tel" placeholder="905-000-0000" error={errors.phone?.message} {...register('phone')} />
      <Field tone="field" label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <Field tone="field" as="textarea" rows={5} label="Message" placeholder="How can we help?" className="col-span-full" error={errors.message?.message} {...register('message')} />
      <Honeypot register={register('website')} />
      <div>
        <button type="submit" className="btn">
          Send message
          <span className="ar">
            <ArrowIcon />
          </span>
        </button>
      </div>
    </form>
  );
}
