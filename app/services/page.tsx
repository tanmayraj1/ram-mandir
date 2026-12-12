import type { Metadata } from 'next';
import Link from 'next/link';
import { services, servicesIntro } from '@/content/services';
import { cn } from '@/lib/cn';
import { PageHero } from '@/components/layout/PageHero';
import { BookingForm } from '@/components/services/BookingForm';
import { ServiceIcon } from '@/components/services/ServiceIcon';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { Chip } from '@/components/ui/Chip';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Pujas and Sanskars',
  description:
    'Book a Satya Narayan Katha, Sunderkand Path, havan, griha pravesh, namkaran, vivah or antim sanskar with the pandits of Mississauga’s Ram Mandir, or sponsor an aarti.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Pujas and Sanskars" crumb="Services" />

      <section className="wrap flex flex-col gap-9 pt-10 pb-[90px]">
        <SectionHeading
          chip="Priest services"
          title="Pujas and sanskars at the mandir, at home or on your behalf"
          titleClassName="max-w-[760px]"
          intro={servicesIntro}
        />
        <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-[18px] p-0">
          {services.map((s) => {
            const saffron = s.tone === 'saffron';
            const forest = s.tone === 'forest';
            const dark = saffron || forest;
            return (
              <li
                key={s.id}
                id={s.id}
                className={cn(
                  'card-lift flex scroll-mt-32 flex-col gap-2.5 rounded-3xl border p-[26px]',
                  saffron && 'on-saffron border-saffron-600 bg-saffron-600',
                  forest && 'on-dark border-forest-900 bg-forest-900',
                  !dark && 'border-line bg-white',
                )}
              >
                <span
                  className={cn(
                    'grid size-14 place-items-center rounded-full',
                    saffron ? 'bg-white text-saffron-600' : forest ? 'bg-forest-700 text-saffron-200' : 'bg-peach-50 text-saffron-600',
                  )}
                >
                  <ServiceIcon kind={s.icon} />
                </span>
                <h3 className={cn('text-[21px]', dark && 'text-white')}>{s.title}</h3>
                <p className={saffron ? 'text-peach-50' : forest ? 'text-mist' : 'text-ink-500'}>{s.text}</p>
                <div
                  className={cn(
                    'mt-auto flex justify-between gap-3 border-t pt-2.5 text-sm',
                    saffron ? 'border-[#E8704A] text-peach-50' : forest ? 'border-[#3B5F57] text-mist' : 'border-[#F3E7E0] text-ink-500',
                  )}
                >
                  <span>
                    {s.link ? (
                      <Link href={s.link.href} className={dark ? 'text-white' : undefined}>
                        {s.link.label}
                      </Link>
                    ) : (
                      s.where
                    )}
                  </span>
                  <strong className={dark ? 'text-white' : 'text-ink-900'}>
                    <span className="sr-only">Dakshina: </span>
                    {s.dakshina}
                  </strong>
                </div>
                <a href="#book" className={cn('text-sm font-semibold', dark && 'text-white hover:text-white')}>
                  Request {s.id === 'sponsor' ? 'a date' : 'this service'}
                  <span className="sr-only">: {s.title}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="relative overflow-hidden bg-peach-25 pt-[90px] pb-[100px]">
        <div className="pointer-events-none absolute -right-[120px] -bottom-[100px]">
          <Chakra size={420} color="#D63F0B" opacity={0.07} tilt={40} />
        </div>
        <div className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-start gap-10">
          <div className="flex flex-col gap-4">
            <Chip tone="white">Book a puja</Chip>
            <h2 data-split="">Request a puja or sanskar</h2>
            <p data-reveal="" className="text-ink-500">
              Send your request and the mandir office will confirm the date, pandit and dakshina with you.
            </p>
            <Diya size={180} className="hidden sm:block" />
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}
