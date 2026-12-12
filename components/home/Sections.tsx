import Link from 'next/link';
import { aartiSummary, weeklySpecials } from '@/content/schedule';
import { campaigns, campaignPercent, type Campaign } from '@/content/campaigns';
import { courses, modeLabel } from '@/content/courses';
import { homeEvents } from '@/content/events';
import { homeFaqs } from '@/content/faqs';
import { homeNews } from '@/content/gallery';
import { isPlaceholder } from '@/content/placeholder';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { Chakra } from '@/components/symbols/Chakra';
import { ChakraMark } from '@/components/symbols/ChakraMark';
import { Diya } from '@/components/symbols/Diya';
import {
  BagIcon,
  BookIcon,
  DiyaLineIcon,
  DrumIcon,
  HallIcon,
  HeartIcon,
  KalashIcon,
  PhoneIcon,
  PlayRoundIcon,
  StarIcon,
  TempleLineIcon,
} from '@/components/symbols/Icons';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Marquee } from '@/components/ui/Marquee';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeading } from '@/components/ui/SectionHeading';

/* 1. Aarti times strip */
export function AartiStrip() {
  return (
    <section aria-label="Daily aarti times" className="wrap pt-12" data-reveal="">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 rounded-[28px] bg-peach-50 p-5 sm:p-7">
        {aartiSummary.map((a) => (
          <div key={a.label} className="rounded-[20px] bg-white px-[22px] py-5">
            <div className="text-[13px] text-ink-500">{a.label}</div>
            <div className="font-serif text-[26px] text-ink-900">{a.time}</div>
            <div className="text-sm text-ink-500">{a.days}</div>
          </div>
        ))}
        <div className="on-dark flex flex-col gap-1.5 rounded-[20px] bg-forest-900 px-[22px] py-5 text-white">
          <div className="text-[13px] text-mist-2">Weekly special pujas</div>
          <div className="text-[15px]">{weeklySpecials}</div>
          <Link href="/worship/timings" className="text-sm font-semibold text-saffron-200 hover:text-white">
            Full weekly schedule
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 2. Services */
const services = [
  { title: 'Daily Puja and Aarti', text: 'Three aartis daily and weekly special pujas', href: '/worship/timings', Icon: DiyaLineIcon },
  { title: 'Pujas and Sanskars', text: 'Home pujas, weddings, naming and more', href: '/services', Icon: KalashIcon, featured: true },
  { title: 'Banquet Hall', text: 'Weddings and social events with mandap', href: '/facilities', Icon: HallIcon },
  { title: 'Pooja Store', text: 'Samagri, diyas and murtis at the mandir', href: '/store', Icon: BagIcon },
  { title: 'Cultural Classes', text: 'Hindi, music, tabla, flute and Kathak', href: '/courses', Icon: DrumIcon },
  { title: 'Care and Counselling', text: 'Spiritual guidance with Pt. Roopnauth Sharma', href: '/programs', Icon: HeartIcon },
];

export function Services() {
  return (
    <section className="pt-[90px] pb-[60px] sm:pt-[110px]">
      <SectionHeading
        className="wrap"
        chip="Our services"
        title="Helping and serving our community together"
        titleClassName="max-w-[720px]"
        intro="Daily worship, sanskars, celebrations and care, offered by the mandir and its volunteers for every family."
      />
      <ul className="wrap mt-12 grid list-none grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-[18px] p-0">
        {services.map(({ title, text, href, Icon, featured }) => (
          <li key={title} data-reveal="">
            <Link
              href={href}
              className={cn(
                'card-lift flex h-full flex-col items-center gap-3 rounded-[999px_999px_24px_24px] px-[18px] pt-11 pb-7 text-center no-underline',
                featured
                  ? 'on-saffron bg-saffron-600 text-white hover:bg-saffron-700 hover:text-white'
                  : 'bg-peach-50 text-ink-900 hover:text-ink-900',
              )}
            >
              <span className="grid size-[72px] place-items-center rounded-full bg-white text-saffron-600">
                <Icon />
              </span>
              <h3 className={cn('text-[19px]', featured && 'text-white')}>{title}</h3>
              <span className={cn('text-sm', featured ? 'text-peach-50' : 'text-ink-500')}>{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 3. Our story */
const storyPoints = [
  'Daily worship and aarti',
  'Weekly Baala Vihar classes',
  'School of Arts and summer camp',
  'Youth Group and seniors program',
  'Monthly Sunderkand and Satya Narayan Pooja',
  'Monthly Jalaram Bapa Satsang',
];

export function Story() {
  return (
    <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-14 pt-[60px] pb-10">
      <div data-reveal="" className="relative min-h-[420px] sm:min-h-[520px]">
        <PictureSlot
          label="Mandir exterior photo"
          className="absolute top-0 left-0 h-[340px] w-[86%] rounded-[28px] sm:h-[440px] sm:w-[78%]"
        />
        <div className="on-saffron absolute right-0 bottom-0 flex w-[230px] flex-col gap-1 rounded-3xl bg-saffron-600 p-[22px] text-white">
          <Diya size={72} />
          <div className="font-serif text-[40px] leading-[1.1]">{site.yearsOfService}</div>
          <div className="text-[15px]">years of seva in Mississauga</div>
        </div>
      </div>
      <div className="flex flex-col gap-[18px]">
        <Chip>Our story</Chip>
        <h2 data-split="">
          From a unit on Timberlea Boulevard to one of Canada&apos;s premier Hindu temples
        </h2>
        <p data-reveal="" className="text-ink-500">
          Founded by Pt. Roopnauth Sharma, our Founder and Spiritual Leader, the mandir began in a unit complex on
          Timberlea Boulevard before moving to its current home at 270 Export Boulevard. Today it is a federally
          registered charity celebrating Maha Shivratri, Holi, Hanuman Jayanti, Navratri, Ram Navami, Krishna
          Janmashtami and Diwali.
        </p>
        <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2.5 p-0 text-ink-900">
          {storyPoints.map((p) => (
            <li key={p} className="flex items-center gap-2.5">
              <span className="size-2 flex-none rounded-full bg-saffron-600" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <div data-reveal="" className="mt-1.5 flex flex-wrap items-center gap-6">
          <ButtonLink href="/about">Read our story</ButtonLink>
          <a
            href={`tel:${site.phone.tel}`}
            className="flex items-center gap-3 text-ink-900 no-underline hover:text-saffron-700"
          >
            <span className="grid size-12 place-items-center rounded-full bg-peach-50 text-saffron-600">
              <PhoneIcon size={20} />
            </span>
            <span>
              <span className="block text-[13px] text-ink-500">Call the mandir</span>
              <span className="font-semibold">{site.phone.display}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* 4. Stats (count up) */
const stats = [
  { n: 24, suffix: '+', label: 'Years serving the community', Icon: TempleLineIcon, strong: true },
  { n: 3, label: 'Aartis every day', Icon: DiyaLineIcon },
  { n: 6, label: 'Cultural classes in 2025-26', Icon: BookIcon },
  { n: 7, label: 'Major festivals each year', Icon: StarIcon },
];

export function Stats() {
  return (
    <section aria-label="The mandir in numbers" className="wrap pt-10 pb-[100px]" data-reveal="">
      <div className="relative mb-12 h-px bg-[#EFE2DA]">
        <span className="absolute -top-px left-0 h-[3px] w-[180px] bg-saffron-600" aria-hidden="true" />
      </div>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-8 p-0">
        {stats.map(({ n, suffix, label, Icon, strong }) => (
          <li key={label} className="flex flex-col gap-2">
            <span
              className={cn(
                'grid size-16 place-items-center rounded-full',
                strong ? 'bg-saffron-600 text-white' : 'bg-peach-50 text-saffron-600',
              )}
            >
              <Icon />
            </span>
            <span className="font-serif text-[40px] text-ink-900">
              <span data-count={n}>{n}</span>
              {suffix}
            </span>
            <span className="text-ink-500">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 5. Campaigns */
function CampaignCard({ c, href }: { c: Campaign; href: string }) {
  const dark = c.tone === 'dark';
  const pct = campaignPercent(c);
  const shown = pct ?? (process.env.NODE_ENV === 'production' ? 0 : c.previewPercent);
  const amount = (v: Campaign['raised']) => (isPlaceholder(v) ? v : `$${v.toLocaleString('en-CA')}`);
  return (
    <article
      data-reveal=""
      className={cn(
        'card-lift grid grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] overflow-hidden rounded-[28px]',
        dark ? 'on-dark bg-forest-900' : 'border border-line bg-white',
      )}
    >
      <PictureSlot
        label={c.imageLabel}
        src={c.image?.src}
        alt={c.image?.alt}
        fit={c.image?.fit}
        position={c.image?.position}
        zoom={c.image?.zoom}
        tone={dark ? 'forest' : 'peach'}
        sizes="(min-width: 1200px) 580px, 100vw"
        className="min-h-[300px]"
      />
      <div className={cn('flex flex-col gap-3.5 p-6 sm:p-8', dark && 'text-white')}>
        <div className={cn('flex justify-between text-sm', dark ? 'text-mist-2' : 'text-ink-500')}>
          <span>Raised: {amount(c.raised)}</span>
          <span>
            Goal: <span className={dark ? 'text-saffron-200' : 'text-saffron-700'}>{amount(c.goal)}</span>
          </span>
        </div>
        <ProgressBar percent={shown} label={pct === null ? '[%]' : `${pct}%`} tone={dark ? 'dark' : 'light'} />
        <h3 className={cn('text-[26px]', dark && 'text-white')}>{c.title}</h3>
        <p className={dark ? 'text-mist' : 'text-ink-500'}>{c.summary}</p>
        <ButtonLink href={href}>{c.cta}</ButtonLink>
      </div>
    </article>
  );
}

export function Campaigns() {
  const [expansion, bhojan, shoebox] = campaigns;
  return (
    <section className="bg-peach-25 py-[100px]">
      <SectionHeading
        className="wrap"
        chip="Campaigns"
        chipTone="white"
        title="Ongoing projects and campaigns"
        intro="Every gift is receipted for tax purposes and goes straight to the mandir's own account."
      />
      <div className="wrap mt-12 flex flex-col gap-[22px]">
        {expansion && <CampaignCard c={expansion} href={`/campaigns/${expansion.slug}`} />}
        {bhojan && <CampaignCard c={bhojan} href={`/campaigns/${bhojan.slug}`} />}
        {shoebox && <CampaignCard c={shoebox} href={`/campaigns/${shoebox.slug}`} />}
      </div>
    </section>
  );
}

/* 6. Courses */
export function Courses() {
  return (
    <section className="relative overflow-hidden py-[100px]">
      <div className="pointer-events-none absolute top-[60px] -right-[180px]">
        <Chakra size={460} color="#D63F0B" opacity={0.07} scroll drift />
      </div>
      <div className="wrap relative flex flex-wrap items-end justify-between gap-5">
        <div className="flex max-w-[640px] flex-col gap-4">
          <Chip>Courses</Chip>
          <h2 data-split="">Classes for every age, at the mandir and online</h2>
        </div>
        <div data-reveal="">
          <ButtonLink href="/courses">View all courses</ButtonLink>
        </div>
      </div>
      <ul className="wrap relative mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5 p-0">
        {courses.map((c) => (
          <li key={c.slug} data-reveal="">
            <Link
              href={`/courses/${c.slug}`}
              className="card-lift flex h-full items-start gap-[18px] rounded-3xl border border-line bg-white p-6 text-ink-900 no-underline hover:text-ink-900"
            >
              <span
                lang="hi"
                aria-hidden="true"
                className="grid size-14 flex-none place-items-center rounded-2xl bg-peach-50 font-deva text-[22px] text-saffron-700"
              >
                {c.letter}
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="font-serif text-xl">{c.name}</span>
                <span className="text-sm text-ink-500">{c.line}</span>
                <span className="mt-1 flex flex-wrap gap-2">
                  {c.modes.map((m) => (
                    <span
                      key={m}
                      className={cn(
                        'rounded-full px-2.5 py-[3px] text-xs font-semibold',
                        m === 'mandir' ? 'bg-peach-50 text-saffron-800' : 'bg-forest-100 text-forest-900',
                      )}
                    >
                      {modeLabel[m]}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* 7. Ticker */
export function Ticker() {
  return (
    <Marquee
      items={['Donate Now', 'Book a Puja', 'Join a Class', 'Volunteer', 'Watch Live Aarti', 'Become a Member']}
      separator={<ChakraMark className="size-[30px] text-white" />}
    />
  );
}

/* 8. Events */
export function Events() {
  return (
    <section className="py-[100px]">
      <SectionHeading className="wrap" chip="Events" title="Upcoming events and activities" />
      <div className="wrap mt-12 flex flex-col gap-[22px]">
        {homeEvents.map((e, i) => (
          <article
            key={e.slug}
            data-slide={i % 2 === 0 ? 'left' : 'right'}
            className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] items-stretch gap-[22px]"
          >
            <div className="flex flex-col gap-3.5 rounded-[28px] border border-line p-6 sm:p-8">
              <h3 className="text-[26px]">{e.title}</h3>
              <p className="text-ink-500">{e.text}</p>
              <dl className="m-0 flex flex-col gap-2 border-y border-line py-4 text-[15px] text-ink-700">
                <div>
                  <dt className="inline font-bold">When:</dt> <dd className="inline">{e.when}</dd>
                </div>
                <div>
                  <dt className="inline font-bold">Time:</dt> <dd className="inline">{e.time}</dd>
                </div>
                <div>
                  <dt className="inline font-bold">Where:</dt> <dd className="inline">{e.where}</dd>
                </div>
              </dl>
              <div className="flex items-center justify-between gap-3">
                <span aria-hidden="true" className="font-serif text-[44px] text-peach-100">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <ButtonLink href={`/events/${e.slug}`} aria-label={`Event details: ${e.title}`}>
                  Event details
                </ButtonLink>
              </div>
            </div>
            <div className="relative grid min-h-[260px] place-items-center overflow-hidden rounded-[28px] bg-forest-900 sm:min-h-[320px]">
              <Chakra size={240} color="#E0A526" opacity={0.35} tilt={45} speed={50} />
              <span className="absolute top-6 left-6 rounded-[14px] bg-saffron-600 px-4 py-2 font-serif text-xl text-white">
                {e.badge}
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-9 flex justify-center" data-reveal="">
        <ButtonLink href="/events">View the full calendar</ButtonLink>
      </div>
    </section>
  );
}

/* 10. Live darshan band */
export function LiveBand() {
  return (
    <section className="on-dark relative overflow-hidden bg-forest-900 py-[110px]">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Chakra size={760} color="#E0A526" opacity={0.1} tilt={60} speed={90} three />
      </div>
      <div className="wrap relative flex flex-wrap items-center justify-between gap-10">
        <div className="flex max-w-[620px] flex-col gap-4">
          <Chip tone="forest">Live darshan</Chip>
          <h2 data-split="" className="text-white">
            Join the evening aarti from anywhere
          </h2>
          <p data-reveal="" className="text-lg text-mist">
            Families in Canada and around the world watch the mandir&apos;s aartis, katha and festival celebrations
            live on our YouTube channel.
          </p>
        </div>
        <Link
          href="/live"
          aria-label="Watch live"
          data-reveal=""
          className="mx-auto grid size-[140px] place-items-center rounded-full bg-saffron-600 text-white shadow-[0_0_0_18px_rgba(214,63,11,0.22),0_0_0_36px_rgba(214,63,11,0.1)] transition-transform duration-300 hover:scale-105 hover:text-white sm:mx-0 sm:mr-9"
        >
          <PlayRoundIcon size={40} />
        </Link>
      </div>
    </section>
  );
}

/* 11. FAQ */
export function Faq() {
  return (
    <section className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-12 py-[100px]">
      <div className="flex flex-col gap-[18px]">
        <Chip>Questions</Chip>
        <h2 data-split="">Questions devotees often ask</h2>
        <div data-reveal="" className="mt-3 flex flex-col gap-3 rounded-3xl border border-line p-7">
          <h3>Still have a question?</h3>
          <p className="text-ink-500">The front office is happy to help with bookings, donations and programs.</p>
          <ButtonLink href="/contact">Contact us</ButtonLink>
        </div>
      </div>
      <div data-reveal="">
        <Accordion items={homeFaqs} />
      </div>
    </section>
  );
}

/* 13. News */
export function News() {
  return (
    <section className="pt-[100px] pb-[110px]">
      <SectionHeading className="wrap" chip="News" title="Latest updates from the mandir" />
      <ul className="wrap mt-11 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-[22px] p-0">
        {homeNews.map((n) => (
          <li key={n.title} data-reveal="">
            <article className="card-lift h-full overflow-hidden rounded-3xl border border-line bg-white">
              <PictureSlot
                label={n.imageLabel}
                src={n.image?.src}
                alt={n.image?.alt}
                fit={n.image?.fit}
                sizes="(min-width: 1200px) 380px, 100vw"
                className="aspect-[16/10]"
              />
              <div className="flex flex-col gap-2.5 p-[22px]">
                <span className="text-[13px] font-semibold text-saffron-700">{n.kind}</span>
                <h3 className="text-xl">{n.title}</h3>
                <Link href={n.href} className="font-semibold">
                  {n.linkLabel}
                  <span className="sr-only">: {n.title}</span>
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
