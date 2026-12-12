import type { Metadata } from 'next';
import Link from 'next/link';
import { aboutWhat, aboutWho, journey, leaders } from '@/content/about';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { LiveModalButton } from '@/components/home/LiveModal';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { PhoneIcon, PlayRoundIcon } from '@/components/symbols/Icons';
import { Chip } from '@/components/ui/Chip';
import { CtaBand } from '@/components/ui/CtaBand';
import { PictureSlot } from '@/components/ui/PictureSlot';

export const metadata: Metadata = {
  title: 'About Us',
  description: `${site.name} has served families in Mississauga for over 24 years, from a unit on Timberlea Boulevard to its home at 270 Export Boulevard.`,
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" crumb="About Us" />

      <section className="wrap flex flex-col gap-8 pt-10 pb-[90px]">
        <Chip>Our mandir</Chip>
        <h2 data-split="" className="max-w-[900px]">
          One of Canada&apos;s premier Hindu temples, built by and for its community
        </h2>
        <div data-reveal="" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-8">
          <div className="flex flex-col gap-[18px]">
            <PictureSlot label="Mandir exterior photo" className="aspect-[4/3] rounded-[28px]" />
            <div className="grid grid-cols-2 gap-4">
              <LiveModalButton
                label="Watch the mandir live stream"
                className="grid min-h-[140px] place-items-center rounded-3xl bg-saffron-600 transition-colors hover:bg-saffron-700"
              >
                <span className="grid size-[60px] place-items-center rounded-full bg-white text-saffron-600">
                  <PlayRoundIcon size={22} />
                </span>
              </LiveModalButton>
              <div className="flex min-h-[140px] flex-col items-center justify-center rounded-3xl bg-peach-50 text-center font-serif text-ink-900">
                <span className="text-lg">Serving for</span>
                <span className="text-[clamp(30px,3.4vw,40px)]">{site.yearsOfService} years</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-[22px]">
            <div>
              <h3 className="mb-2 text-2xl">Who we are</h3>
              <p className="text-ink-500">{aboutWho}</p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl">What we do</h3>
              <p className="text-ink-500">{aboutWhat}</p>
            </div>
            <a href={`tel:${site.phone.tel}`} className="flex items-center gap-3 border-t border-line pt-[18px] text-ink-900 no-underline hover:text-saffron-ink">
              <span className="grid size-12 place-items-center rounded-full bg-peach-50 text-saffron-600">
                <PhoneIcon size={20} />
              </span>
              <span>
                <span className="block text-[13px] text-ink-500">Call the mandir</span>
                <span className="font-semibold">{site.phone.display}</span>
              </span>
            </a>
            <PictureSlot label="Festival crowd photo" className="aspect-video rounded-[28px]" />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-peach-25 py-[90px]">
        <div className="pointer-events-none absolute top-10 -right-[140px]">
          <Chakra size={440} color="#D63F0B" opacity={0.07} scroll />
        </div>
        <div className="relative mx-auto max-w-[900px] px-6">
          <h2 data-split="" className="mb-6">
            Our journey
          </h2>
          <ol className="m-0 list-none p-0">
            {journey.map((j) => (
              <li key={j.title} data-reveal="" className="grid grid-cols-[84px_minmax(0,1fr)] gap-4 border-t border-line py-6 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6">
                <b className="font-serif text-[22px] font-normal text-saffron-700 sm:text-[28px]">{j.when}</b>
                <div>
                  <h3 className="text-[21px]">{j.title}</h3>
                  <p className="text-ink-500">
                    {j.text}
                    {j.link && (
                      <>
                        {' '}
                        <Link href={j.link.href}>{j.link.label}</Link>.
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-10 pt-[90px] pb-[100px]">
        <div className="flex flex-col gap-4">
          <Chip>Leadership</Chip>
          <h2 data-split="">Our pandits and leadership</h2>
          <p data-reveal="" className="text-ink-500">
            The people who lead worship, teach and guide the mandir.
          </p>
          <Diya size={140} />
        </div>
        <ul data-reveal="" className="m-0 flex list-none flex-col gap-4 p-0">
          {leaders.map((p, i) => {
            const dark = i === 1;
            return (
              <li key={i} className={cn('grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] overflow-hidden rounded-3xl', dark ? 'on-dark bg-forest-900' : 'bg-peach-50')}>
                <PictureSlot label={p.photoLabel} src={p.photo?.src} alt={p.photo?.alt} tone={dark ? 'forest' : 'peach'} className="min-h-[180px]" />
                <div className="flex flex-col gap-1.5 p-[22px]">
                  <h3 className={cn('text-[22px]', dark && 'text-white')}>{p.name}</h3>
                  <span className={cn('text-sm font-semibold', dark ? 'text-saffron-200' : 'text-saffron-700')}>{p.role}</span>
                  <p className={cn('text-[15px]', dark ? 'text-mist' : 'text-ink-500')}>{p.bio}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand title="Visit the mandir, or support its work" action={{ href: '/donate', label: 'Donate Now' }} />
    </>
  );
}
