import type { Metadata } from 'next';
import { onlineSteps } from '@/content/courses';
import { CourseGrid } from '@/components/courses/CourseGrid';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { CtaBand } from '@/components/ui/CtaBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

export const metadata: Metadata = {
  title: 'Courses',
  description:
    "School of Arts 2025-26 at Mississauga's Ram Mandir: Baal Vihaar, Hindi, music, tabla, flute and Kathak. Learn at the mandir or join online.",
  alternates: { canonical: '/courses' },
};

export default function CoursesPage() {
  return (
    <>
      <PageHero title="Courses" crumb="Courses" />

      <section className="pt-10 pb-[100px]">
        <div className="wrap">
          <SectionHeading
            chip="School of Arts 2025-26"
            title="Learn at the mandir or join online"
            intro="Every class runs at the mandir, and most can also be joined online. Online students get a Google Meet link by email and in the classes portal."
          />
          <CourseGrid />
        </div>
      </section>

      <section className="relative overflow-hidden bg-peach-25 py-[100px]">
        <div className="pointer-events-none absolute top-10 -left-[120px]">
          <Chakra size={380} color="#D63F0B" opacity={0.07} scroll />
        </div>
        <div data-pin-steps="" className="wrap relative flex flex-col gap-10">
          <SectionHeading chip="Online classes" chipTone="white" title="How online classes work" />
          <ol data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5 p-0">
            {onlineSteps.map((s, i) => {
              const last = i === onlineSteps.length - 1;
              return (
                <li
                  key={s.title}
                  data-step=""
                  className={cn(
                    'flex flex-col gap-2.5 rounded-3xl p-7',
                    last ? 'on-dark bg-forest-900' : 'bg-white',
                  )}
                >
                  <span className={cn('font-serif text-[40px]', last ? 'text-saffron-200' : 'text-saffron-600')}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={cn('text-[21px]', last && 'text-white')}>{s.title}</h3>
                  <p className={last ? 'text-mist' : 'text-ink-500'}>{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Already enrolled? Your classes are one sign-in away"
        action={{ href: '/login?portal=classes', label: 'Open the classes portal' }}
      />
    </>
  );
}
