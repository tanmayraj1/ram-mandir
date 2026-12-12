import Link from 'next/link';
import { site } from '@/content/site';
import { Chakra } from '@/components/symbols/Chakra';
import { TempleEmblem } from '@/components/symbols/Decor';
import { NewsletterForm } from './NewsletterForm';
import { Socials } from './Socials';

const visit = [
  ['Puja and aarti timings', '/worship/timings'],
  ['Live darshan', '/live'],
  ['Events calendar', '/events'],
  ['Pujas and sanskars', '/services'],
  ['Banquet hall and ashes', '/facilities'],
  ['Gallery', '/gallery'],
] as const;
const give = [
  ['Donate', '/donate'],
  ['Campaigns', '/campaigns'],
  ['Courses and classes', '/courses'],
  ['Programs and volunteering', '/programs'],
  ['Pooja store', '/store'],
  ['Member sign in', '/login'],
] as const;

const linkCls = 'inline-flex min-h-8 items-center text-footer-text no-underline hover:text-white hover:underline';

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-footer text-[15px] leading-[1.6] text-footer-text">
      <div className="pointer-events-none absolute -top-[120px] -right-[140px]">
        <Chakra size={520} color="#E0A526" opacity={0.08} tilt={30} speed={120} drift three />
      </div>
      <div className="relative mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-10 px-6 pt-20">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <TempleEmblem size={44} color="#FF7A3D" door="#121518" />
            <span className="font-serif text-[22px] leading-[1.2] text-white">
              Mississauga&apos;s
              <br />
              Ram Mandir
            </span>
          </div>
          <p className="text-footer-muted">
            A federally registered charity and one of Canada&apos;s premier Hindu temples, serving the community for
            over 24 years with daily worship, festivals, classes and seva.
          </p>
        </div>
        <nav aria-labelledby="ft-visit" className="flex flex-col gap-1.5">
          <h2 id="ft-visit" className="mb-2 font-serif text-2xl text-white">
            Visit
          </h2>
          {visit.map(([label, href]) => (
            <Link key={href} href={href} className={linkCls}>
              {label}
            </Link>
          ))}
        </nav>
        <nav aria-labelledby="ft-give" className="flex flex-col gap-1.5">
          <h2 id="ft-give" className="mb-2 font-serif text-2xl text-white">
            Give and learn
          </h2>
          {give.map(([label, href]) => (
            <Link key={href} href={href} className={linkCls}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3.5">
          <h2 className="mb-0.5 font-serif text-2xl text-white">Newsletter</h2>
          <p className="text-footer-muted">Festival dates, event news and aarti updates in your inbox.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="relative mx-auto mt-14 flex max-w-[1200px] flex-wrap items-center gap-x-14 gap-y-6 border-t border-footer-line px-6 py-7">
        <div>
          <div className="text-[13px] text-footer-dim">Have a question?</div>
          <a href={`tel:${site.phone.tel}`} className="font-serif text-xl text-white no-underline hover:underline">
            {site.phone.display}
          </a>
        </div>
        <div>
          <div className="text-[13px] text-footer-dim">Send an email</div>
          <a href={`mailto:${site.email}`} className="font-serif text-xl text-white no-underline hover:underline">
            {site.email}
          </a>
        </div>
        <div>
          <div className="text-[13px] text-footer-dim">Address</div>
          <address className="font-serif text-xl text-white not-italic">{site.address.short}</address>
        </div>
        <Socials tone="saffron" className="lg:ml-auto" />
      </div>
      <div className="relative border-t border-footer-line px-6 py-5 text-center text-sm text-footer-dim">
        © {new Date().getFullYear()} {site.name} · Registered charity no. {site.charityNumber} ·{' '}
        <Link href="/contact" className="text-footer-text">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
