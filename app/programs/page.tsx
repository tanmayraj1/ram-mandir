import type { Metadata } from 'next';
import Link from 'next/link';
import { programs, studentVolunteerForm, volunteerRoles } from '@/content/programs';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Programs and Volunteering',
  description:
    "Youth Group, seniors program, spiritual care and counselling, shaadi and matrimonial, and volunteering as seva at Mississauga's Ram Mandir.",
  alternates: { canonical: '/programs' },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero title="Programs" crumb="Programs and Volunteering" />

      <section className="wrap flex flex-col gap-6 pt-10 pb-[90px]">
        <SectionHeading chip="Community programs" title="Programs for every stage of life" className="mb-4" />
        {programs.map((p, i) => {
          const dark = p.tone === 'dark';
          const picture = (
            <PictureSlot label={p.imageLabel} tone={dark ? 'forest' : 'peach'} className="min-h-[300px]" />
          );
          return (
            <article
              key={p.id}
              id={p.id}
              data-reveal=""
              className={cn(
                'grid scroll-mt-32 grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] overflow-hidden rounded-[28px] border',
                dark ? 'on-dark border-forest-900 bg-forest-900' : 'border-line bg-white',
              )}
            >
              {i % 2 === 0 && picture}
              <div className="flex flex-col items-start gap-3.5 p-6 sm:p-8">
                <h3 className={cn('text-[28px]', dark && 'text-white')}>{p.title}</h3>
                <p className={dark ? 'text-mist' : 'text-ink-500'}>{p.text}</p>
                <ButtonLink href={p.action.href}>{p.action.label}</ButtonLink>
                {p.extra && (
                  <Link href={p.extra.href} className="font-semibold text-saffron-200 hover:text-white">
                    {p.extra.label}
                  </Link>
                )}
                {p.note && <p className="text-sm text-ink-500">{p.note}</p>}
              </div>
              {i % 2 === 1 && picture}
            </article>
          );
        })}
      </section>

      <section id="volunteer" aria-labelledby="volunteer-title" className="relative scroll-mt-24 overflow-hidden bg-peach-25 pt-[90px] pb-[100px]">
        <div className="pointer-events-none absolute top-10 -right-[120px]">
          <Chakra size={420} color="#D63F0B" opacity={0.07} tilt={40} />
        </div>
        <div className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-10">
          <div className="flex flex-col gap-4">
            <Chip tone="white">Volunteering</Chip>
            <h2 id="volunteer-title" data-split="">
              Give your time as seva
            </h2>
            <p data-reveal="" className="text-ink-500">
              Volunteers keep the mandir running. Students can log volunteer hours and download a certificate from the
              classes portal.
            </p>
            <div data-reveal="" className="flex flex-wrap gap-3">
              <ButtonLink href="/contact?topic=volunteer">General volunteer sign-up</ButtonLink>
              <ButtonLink href={studentVolunteerForm} variant="outline" arrow={false}>
                Student volunteer form
              </ButtonLink>
            </div>
          </div>
          <ul data-reveal="" aria-label="Volunteer roles" className="m-0 grid list-none content-start grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 p-0">
            {volunteerRoles.map((r, i) => {
              const hot = i === volunteerRoles.length - 1;
              return (
                <li key={r.title} className={cn('flex flex-col gap-1 rounded-[20px] px-5 py-[18px]', hot ? 'on-saffron bg-saffron-600' : 'bg-white')}>
                  <span className={cn('font-serif text-lg', hot ? 'text-white' : 'text-ink-900')}>{r.title}</span>
                  <span className={cn('text-sm', hot ? 'text-peach-50' : 'text-ink-500')}>{r.text}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
