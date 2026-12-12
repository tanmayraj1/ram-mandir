import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { site } from '@/content/site';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageHero } from '@/components/layout/PageHero';
import { Diya } from '@/components/symbols/Diya';
import { MailIcon, PhoneIcon, PinIcon } from '@/components/symbols/Icons';
import { Chip } from '@/components/ui/Chip';
import { MapEmbed } from '@/components/ui/MapEmbed';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Call ${site.phone.display}, email ${site.email} or visit ${site.name} at ${site.address.full}.`,
  alternates: { canonical: '/contact' },
};

function Info({ icon, label, children, href }: { icon: ReactNode; label: string; children: ReactNode; href?: string }) {
  const body = (
    <>
      <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-full bg-saffron-600 text-white">
        {icon}
      </span>
      <span>
        <span className="block text-[13px] text-ink-500">{label}</span>
        <span className="font-serif text-[19px] break-words text-ink-900">{children}</span>
      </span>
    </>
  );
  const cls = 'flex items-center gap-3.5 rounded-[22px] bg-peach-50 p-[18px] text-ink-900 no-underline';
  return href ? (
    <a href={href} className={`${cls} card-lift`}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" crumb="Contact Us" />
      <section className="wrap flex flex-wrap items-start gap-9 pt-10 pb-[90px]">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <Chip>Get in touch</Chip>
          <h2 data-split="">Contact info</h2>
          <address className="flex flex-col gap-4 not-italic">
            <Info icon={<PhoneIcon size={20} />} label={`Phone (ext ${site.phone.officeExt})`} href={`tel:${site.phone.tel}`}>
              {site.phone.display}
            </Info>
            <Info icon={<MailIcon size={20} />} label="Email" href={`mailto:${site.email}`}>
              {site.email}
            </Info>
            <Info icon={<PinIcon size={20} />} label="Address">
              {site.address.full}
            </Info>
          </address>
          <Diya size={150} className="hidden sm:block" />
        </div>
        <ContactForm />
      </section>
      <section aria-label="Map" className="wrap pb-[100px]">
        <MapEmbed className="aspect-[4/5] sm:aspect-[21/8]" />
      </section>
    </>
  );
}
