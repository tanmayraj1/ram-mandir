import type { Metadata } from 'next';
import { campaigns } from '@/content/campaigns';
import { CampaignTile } from '@/components/campaigns/CampaignTile';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Campaigns',
  description:
    "Support the Mandir Expansion Project, sponsor the Jalaram Bapa bhojan, help the Youth Group's Shoebox Raiser or sponsor a day's aarti.",
  alternates: { canonical: '/campaigns' },
};

export default function CampaignsPage() {
  return (
    <>
      <PageHero title="Campaigns" crumb="Campaigns" />

      <section aria-label="Campaigns" className="wrap pt-10 pb-[90px]">
        <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-6 p-0">
          {campaigns.map((c) => (
            <li key={c.slug}>
              <CampaignTile c={c} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-[100px]">
        <div data-reveal="" className="on-dark relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-[32px] bg-forest-900 px-6 py-12 sm:px-12 sm:py-14">
          <div className="pointer-events-none absolute -top-[120px] right-[20%]">
            <Chakra size={360} color="#E0A526" opacity={0.18} tilt={55} />
          </div>
          <div className="relative flex max-w-[620px] flex-col gap-3">
            <h2 className="text-[clamp(28px,3vw,40px)] text-white">Raise funds with your family and friends</h2>
            <p className="text-mist">
              Create your own page for a birthday, anniversary or walkathon. Share it on WhatsApp, and every gift goes to
              the campaign you choose, with receipts for each donor.
            </p>
          </div>
          <ButtonLink href="/login?portal=donations" className="relative">
            Start a fundraiser
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
