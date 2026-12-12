import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categoryLabel, courses, getCourse, joiningOnline } from '@/content/courses';
import { site } from '@/content/site';
import { EnrollForm } from '@/components/courses/EnrollForm';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ClockIcon } from '@/components/symbols/Icons';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { TickList, InfoPills } from '@/components/ui/Detail';

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return {
    title: course.title,
    description: `${course.summary} School of Arts 2025-26 at Mississauga's Ram Mandir.`,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const online = course.modes.includes('online');

  return (
    <>
      <PageHero title="Course Details" crumb={course.title} parent={{ label: 'Courses', href: '/courses' }} />

      <div className="wrap flex flex-wrap items-start gap-8 pt-10 pb-[100px]">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
          <PictureSlot
            label={`${course.name} class photo or class flyer`}
            src={course.flyer}
            alt={`${course.title} flyer for the 2025-26 term`}
            fit="contain"
            priority
            sizes="(min-width: 1200px) 760px, 100vw"
            className="aspect-[16/9] rounded-[28px]"
          />
          <h2 className="text-[clamp(30px,3.4vw,40px)]">{course.title}</h2>
          <InfoPills
            items={[
              { Icon: ClockIcon, strong: 'Weekly', rest: 'Term 2025-26' },
              { Icon: ClockIcon, strong: categoryLabel[course.categories[0]!], rest: 'School of Arts' },
              { Icon: ClockIcon, strong: online ? 'Mandir or online' : 'At the mandir' },
            ]}
          />
          <p className="text-ink-500">{course.about}</p>

          <h2 className="text-[28px]">Batches and timings</h2>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Batches and timings">
            <table className="w-full border-separate border-spacing-0 overflow-clip rounded-[20px] border border-line text-[15px]">
              <thead>
                <tr className="[&>th]:border-b [&>th]:border-[#F3E7E0] [&>th]:bg-peach-50 [&>th]:px-[18px] [&>th]:py-3.5 [&>th]:text-left [&>th]:text-[13px] [&>th]:font-semibold">
                  <th scope="col">Batch</th>
                  <th scope="col">Day</th>
                  <th scope="col">Time</th>
                  <th scope="col">Where</th>
                </tr>
              </thead>
              <tbody className="[&_td]:border-b [&_td]:border-[#F3E7E0] [&_td]:px-[18px] [&_td]:py-3.5 [&_th]:border-b [&_th]:border-[#F3E7E0] [&_th]:px-[18px] [&_th]:py-3.5 [&_th]:text-left [&_th]:font-semibold [&_tr:last-child_td]:border-b-0 [&_tr:last-child_th]:border-b-0">
                {course.batches.map((b) => (
                  <tr key={b.name}>
                    <th scope="row">{b.name}</th>
                    <td>{b.day}</td>
                    <td>{b.time}</td>
                    <td>{b.where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {online && (
            <>
              <h2 className="text-[28px]">Joining online</h2>
              <TickList items={joiningOnline} />
            </>
          )}

          <div className="flex items-center gap-[18px] rounded-3xl border border-line p-5">
            <PictureSlot label="Photo" className="size-[84px] flex-none rounded-full text-xs" />
            <div>
              <div className="text-[13px] text-ink-500">Teacher</div>
              <div className="font-serif text-[21px] text-ink-900">
                {course.teacher === '[TEACHER]' ? '[Teacher name]' : course.teacher}
              </div>
              <p className="text-sm text-ink-500">[Short teacher bio]</p>
            </div>
          </div>
        </div>

        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-[22px]">
          <div className="flex flex-col gap-3.5 rounded-[28px] bg-peach-50 p-[26px]">
            <h2 className="text-2xl">Enroll in {course.name}</h2>
            <EnrollForm course={course} />
            <p className="text-sm text-ink-500">
              Prefer the current form? <a href={course.googleForm} rel="noopener">Register with the Google Form</a>.
            </p>
          </div>
          <div className="on-dark relative flex flex-col gap-3 overflow-hidden rounded-[28px] bg-forest-900 p-[26px] text-white">
            <div className="pointer-events-none absolute -right-[70px] -bottom-[70px]">
              <Chakra size={220} color="#E0A526" opacity={0.25} tilt={45} />
            </div>
            <h2 className="relative text-2xl text-white">Need help?</h2>
            <p className="relative text-mist">Questions about classes, fees or timings? Contact the mandir office.</p>
            <a href={`tel:${site.phone.tel}`} className="relative font-semibold text-white">{site.phone.display}</a>
            <a href={`mailto:${site.email}`} className="relative font-semibold text-white">{site.email}</a>
          </div>
        </aside>
      </div>
    </>
  );
}
