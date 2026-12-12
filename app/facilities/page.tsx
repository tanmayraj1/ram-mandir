import type { Metadata } from 'next';
import Link from 'next/link';
import { ashesRules, ashesSites, hall } from '@/content/facilities';
import { site } from '@/content/site';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { PictureSlot } from '@/components/ui/PictureSlot';

export const metadata: Metadata = {
  title: 'Facilities',
  description:
    "The banquet hall at Mississauga's Ram Mandir for weddings and celebrations, and the five sites approved by the Hindu Federation for the disposition of ashes.",
  alternates: { canonical: '/facilities' },
};

export default function FacilitiesPage() {
  const { photos } = hall;
  return (
    <>
      <PageHero title="Facilities" crumb="Banquet Hall and Disposition of Ashes" />

      <section aria-labelledby="hall" className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-10 pt-10 pb-[90px]">
        <div data-reveal="" className="grid grid-cols-2 gap-3.5">
          <PictureSlot label="Banquet hall photo" src={photos.main.src} alt={photos.main.alt} priority sizes="(min-width: 1200px) 580px, 100vw" className="col-span-full aspect-[16/10] rounded-[28px]" />
          <PictureSlot label="Mandap" src={photos.mandap.src} alt={photos.mandap.alt} sizes="(min-width: 1200px) 290px, 50vw" className="aspect-square rounded-[22px]" />
          <PictureSlot label="Stage" src={photos.stage.src} alt={photos.stage.alt} sizes="(min-width: 1200px) 290px, 50vw" className="aspect-square rounded-[22px]" />
        </div>
        <div className="flex flex-col gap-[18px]">
          <Chip>Banquet hall</Chip>
          <h2 id="hall" data-split="">
            A hall for weddings and celebrations
          </h2>
          <p data-reveal="" className="text-ink-500">{hall.intro}</p>
          <ul data-reveal="" aria-label="Amenities" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-2.5 p-0">
            {hall.amenities.map((a) => (
              <li key={a} className="flex items-center gap-2.5 rounded-[18px] bg-peach-50 px-4 py-3.5 font-medium text-ink-900">
                <span aria-hidden="true" className="size-2.5 flex-none rounded-full bg-saffron-600" />
                {a}
              </li>
            ))}
          </ul>
          <dl data-reveal="" className="m-0 grid grid-cols-2 gap-3">
            {[
              ['Capacity', hall.capacity],
              ['Rental from', hall.rate],
            ].map(([k, v]) => (
              <div key={k} className="rounded-[20px] border border-line px-[18px] py-4">
                <dt className="text-[13px] text-ink-500">{k}</dt>
                <dd className="m-0 font-serif text-[22px] text-ink-900">{v}</dd>
              </div>
            ))}
          </dl>
          <div data-reveal="" className="flex flex-wrap items-center gap-3.5">
            <ButtonLink href="/contact?topic=hall">Request a booking</ButtonLink>
            <span className="text-ink-500">
              or call <a href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
            </span>
          </div>
        </div>
      </section>

      <section id="ashes" aria-labelledby="ashes-title" className="on-dark relative scroll-mt-24 overflow-hidden bg-forest-900 py-[100px]">
        <div className="pointer-events-none absolute top-[60px] -left-[140px]">
          <Chakra size={460} color="#E0A526" opacity={0.12} tilt={55} speed={90} />
        </div>
        <div className="wrap relative flex flex-col gap-8">
          <div className="flex max-w-[720px] flex-col gap-3.5">
            <Chip tone="forest">Disposition of ashes</Chip>
            <h2 id="ashes-title" data-split="" className="text-white">
              Approved sites for the disposition of ashes
            </h2>
            <p data-reveal="" className="text-mist">
              Five sites approved by the Hindu Federation, with directions for each.
            </p>
          </div>
          <ol data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-[18px] p-0">
            {ashesSites.map((s, i) => (
              <li key={s.name} className="flex flex-col gap-2 rounded-3xl border border-line bg-white p-6 text-ink-700">
                <b aria-hidden="true" className="font-serif text-[30px] font-normal text-saffron-600">
                  {String(i + 1).padStart(2, '0')}
                </b>
                <h3 className="text-xl">{s.name}</h3>
                <p className="text-[15px] text-ink-500">{s.text}</p>
                {'phone' in s && (
                  <a href={`tel:${s.phone}`} className="mt-auto text-sm font-semibold">
                    Call {s.name.includes('boat') ? 'Harbourfront Centre' : 'ahead'}
                  </a>
                )}
              </li>
            ))}
            <li className="on-saffron flex flex-col gap-2 rounded-3xl bg-saffron-600 p-6 text-white">
              <h3 className="text-xl text-white">Rules to follow on site</h3>
              <p className="text-[15px] text-peach-50">{ashesRules}</p>
              <Link href="/contact?topic=ashes" className="font-semibold text-white hover:text-white">
                Ask the office about a ceremony
              </Link>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
