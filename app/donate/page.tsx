import type { Metadata } from 'next';
import Link from 'next/link';
import { donationQr, donateIntro, eTransferEmail, membership } from '@/content/donate';
import { cn } from '@/lib/cn';
import { DonateForm } from '@/components/donate/DonateForm';
import { PageHero } from '@/components/layout/PageHero';
import { Diya } from '@/components/symbols/Diya';
import { CtaBand } from '@/components/ui/CtaBand';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Donate',
  description:
    "Give to Mississauga's Ram Mandir online through KindPath, at the front office or by e-transfer. Every online gift receives an official tax receipt by email.",
  alternates: { canonical: '/donate' },
};

const way = 'flex flex-col gap-2.5 rounded-3xl p-[26px]';
const light = cn(way, 'border border-line bg-white');

export default function DonatePage() {
  return (
    <>
      <PageHero title="Donation" crumb="Donation" />

      <section className="relative pt-10 pb-[100px]">
        <div className="pointer-events-none absolute top-[180px] -left-[120px] hidden xl:block">
          <Diya size={260} />
        </div>
        <SectionHeading
          className="wrap"
          chip="Help and donate"
          title="Our donation and support center"
          intro={donateIntro}
        />
        <div className="wrap">
          <DonateForm />
        </div>
      </section>

      <section className="bg-peach-25 py-[100px]">
        <div className="wrap flex flex-col gap-10">
          <SectionHeading chip="More ways to give" chipTone="white" title="Give in the way that suits you" />
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5 p-0">
            <li data-reveal="" className={light}>
              <h3>At the front office</h3>
              <p className="text-ink-500">
                Visit the front office and ask the administration assistant. We accept bank card, credit card, cash,
                cheque and e-transfer.
              </p>
            </li>
            <li data-reveal="" className={light}>
              <h3>E-transfer</h3>
              <p className="text-ink-500">
                Send an Interac e-transfer to <a href={`mailto:${eTransferEmail}`}>{eTransferEmail}</a> and include
                your name and fund in the message.
              </p>
            </li>
            <li data-reveal="" className={cn(light, 'flex-row items-center gap-[18px]')}>
              <PictureSlot
                label="QR code"
                src={donationQr.src}
                alt={donationQr.alt}
                fit="contain"
                sizes="120px"
                className="size-[120px] flex-none rounded-2xl text-[13px]"
              />
              <div className="flex flex-col gap-1.5">
                <h3>Scan to donate</h3>
                <p className="text-ink-500">Scan the QR code at the mandir or here to open the giving page.</p>
              </div>
            </li>
            <li data-reveal="" className={cn(way, 'on-dark bg-forest-900')}>
              <h3 className="text-white">Pledge to the Expansion Project</h3>
              <p className="text-mist">Spread a larger gift over 12 to 36 months with gentle reminders.</p>
              <Link
                href="/campaigns/mandir-expansion-project"
                className="font-semibold text-saffron-200 hover:text-white"
              >
                See the project
              </Link>
            </li>
            <li data-reveal="" className={light}>
              <h3>Sponsor an aarti or bhojan</h3>
              <p className="text-ink-500">
                Mark a birthday, anniversary or memorial by sponsoring a day&apos;s aarti or Preeti Bhoj.
              </p>
              <Link href="/services#sponsor" className="font-semibold">
                Choose a date
              </Link>
            </li>
            <li data-reveal="" className={light}>
              <h3>Become a member</h3>
              <p className="text-ink-500">Membership supports the mandir all year. {membership.tiers}</p>
              <Link href="/login" className="font-semibold">
                Join or renew
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Serving families in Mississauga for over 24 years"
        action={{ href: '/contact', label: 'Get in touch' }}
      />
    </>
  );
}
