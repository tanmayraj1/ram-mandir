'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useRef, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { modeLabel, type Course, type CourseMode } from '@/content/courses';
import { isPlaceholder } from '@/content/placeholder';
import { cn } from '@/lib/cn';
import { enrollSchema, type EnrollValues } from '@/lib/schemas';
import { Field, Honeypot } from '@/components/forms/Field';
import { FormSuccess } from '@/components/forms/FormSuccess';
import { ButtonLink } from '@/components/ui/Button';
import { ArrowIcon } from '@/components/symbols/Icons';

/**
 * Enrollment form (design/CourseDetails.dc.html). Phase 1: validates, then shows the success state.
 * Phase 2: a server action stores the enrollment, emails admin@rammandir.ca and the Meet invite,
 * and sends the payer to [PAYMENT_GATEWAY_LINK].
 */
export function EnrollForm({ course }: { course: Course }) {
  const [done, setDone] = useState<CourseMode | null>(null);
  const successRef = useRef<HTMLParagraphElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<EnrollValues>({
    resolver: zodResolver(enrollSchema),
    defaultValues: { mode: course.modes.includes('online') ? 'online' : 'mandir' },
  });
  const mode = useWatch({ control, name: 'mode' });
  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  if (done) {
    return (
      <FormSuccess title="Enrollment received" headingRef={successRef}>
        <p className="text-ink-700">
          {done === 'online'
            ? 'Your Google Meet link and a calendar invite are on their way by email. The link is also in the classes portal.'
            : 'Your class details are on their way by email. See you at the mandir.'}
        </p>
        <ButtonLink href="/login?portal=classes">Go to the classes portal</ButtonLink>
      </FormSuccess>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit((v) => setDone(v.mode))} className="relative flex flex-col gap-3.5">
      <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
        <legend className="mb-1.5 text-sm font-semibold">How will the student attend?</legend>
        {course.modes.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setValue('mode', m)}
            className={cn(
              'min-h-[50px] rounded-2xl border-[1.5px] bg-white px-4 text-left text-[15px] font-medium text-ink-900 transition-colors duration-300',
              mode === m ? 'border-saffron-600' : 'border-[#EBDCD2] hover:border-saffron-600',
            )}
          >
            {modeLabel[m]}
          </button>
        ))}
      </fieldset>
      <Field label="Student name" placeholder="Full name" autoComplete="name" error={errors.student?.message} {...register('student')} />
      <Field label="Student age" type="number" inputMode="numeric" min={3} placeholder="Age" error={errors.age?.message} {...register('age')} />
      <Field label="Parent or student email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <Field label="Phone" type="tel" autoComplete="tel" placeholder="905-000-0000" error={errors.phone?.message} {...register('phone')} />
      <Honeypot register={register('website')} />
      <div className="flex items-baseline justify-between border-t border-[#EBD3C5] pt-1.5">
        <span className="font-semibold">Term fee</span>
        <span className="font-serif text-2xl text-ink-900">
          {course.fee}
          {isPlaceholder(course.fee) && <span className="sr-only"> (to be confirmed)</span>}
        </span>
      </div>
      <button type="submit" className="btn justify-center">
        Enroll and pay
        <span className="ar">
          <ArrowIcon />
        </span>
      </button>
    </form>
  );
}
