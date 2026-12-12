import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { campaigns, getCampaign } from '@/content/campaigns';
import { cn } from '@/lib/cn';
import { money, shownPercent } from '@/components/campaigns/CampaignTile';
import { PledgePanel } from '@/components/campaigns/PledgePanel';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { PictureSlot } from '@/components/ui/PictureSlot';

const withDetail = campaigns.filter((c) => c.detail);

export function generateStaticParams() {
  return withDetail.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCampaign((await params).slug);
  if (!c?.detail) return {};
  return { title: c.title, description: c.summary, alternates: { canonical: `/campaigns/${c.slug}` } };
}

const dot = <span aria-hidden="true" className="mt-2.5 size-2 flex-none rounded-full bg-saffron-600" />;

export default async function CampaignPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCampaign((await params).slug);
  const d = c?.detail;
  if (!c || !d) notFound();
  const pct = shownPercent(c);

  return (
    <>
      <PageHero title="Campaign Details" crumb={c.title} parent={{ label: 'Campaigns', href: '/campaigns' }} />

      <article className="mx-auto flex max-w-[1000px] flex-col gap-[22px] px-6 pt-10 pb-[60px]">
        <PictureSlot
          label={d.heroLabel}
          src={c.image?.src}
          alt={c.image?.alt}
          fit={c.image?.fit}
          position={c.image?.position}
          zoom={c.image?.zoom}
          priority
          sizes="(min-width: 1000px) 950px, 100vw"
          className="aspect-[2/1] rounded-[28px]"
        />
        <h2 className="text-[clamp(30px,3.4vw,40px)]">{c.title}</h2>
        <div className="flex flex-col gap-2.5 rounded-3xl bg-peach-50 px-6 py-[22px]">
          <dl className="m-0 flex flex-wrap justify-between gap-2 text-[15px]">
            <div>
              <dt className="inline font-bold">Raised:</dt> <dd className="inline">{money(c.raised)}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Goal:</dt> <dd className="inline text-saffron-700">{money(c.goal)}</dd>
            </div>
            <div>
              <dt className="inline font-bold">Donors:</dt> <dd className="inline">{d.donors}</dd>
            </div>
          </dl>
          <div className="h-2 rounded-lg bg-ink-900" role="presentation">
            <div className="h-full rounded-lg bg-saffron-600" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <p className="text-ink-500">{d.intro}</p>
        {d.photos.length > 0 && (
          <div data-reveal="" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[18px]">
            {d.photos.map((p) => (
              <PictureSlot key={p} label={p} className="aspect-[3/2] rounded-3xl" />
            ))}
          </div>
        )}
        {d.sections.map((s) => (
          <section key={s.title} data-reveal="" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-8 border-t border-line py-8">
            <h2 className="text-[26px]">{s.title}</h2>
            {s.text && <p className="text-ink-500">{s.text}</p>}
            {s.list && (
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {s.list.map((li) => (
                  <li key={li} className="flex gap-3">
                    {dot}
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {d.namingTiers && (
          <section data-reveal="" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-8 border-t border-line py-8">
            <h2 className="text-[26px]">Leave a lasting name</h2>
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3 p-0">
              {d.namingTiers.map((t, i) => {
                const top = i === d.namingTiers!.length - 1;
                return (
                  <li key={t.name} className={cn('rounded-[20px] p-4', top ? 'on-dark bg-forest-900' : 'border border-line')}>
                    <div className={cn('font-serif text-lg', top ? 'text-white' : 'text-ink-900')}>{t.name}</div>
                    <div className={top ? 'text-mist' : 'text-ink-500'}>{t.amount}</div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </article>

      <section className="wrap pb-[100px]">
        <div data-reveal="" className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-[32px] border border-line">
          <div className="relative grid min-h-[320px] place-items-center bg-forest-900 sm:min-h-[460px]" aria-hidden="true">
            <Chakra size={300} color="#E0A526" opacity={0.3} tilt={50} three />
            <div className="absolute">
              <Diya size={160} three />
            </div>
          </div>
          <PledgePanel give={d.give} pledges={d.pledges} />
        </div>
      </section>
    </>
  );
}
