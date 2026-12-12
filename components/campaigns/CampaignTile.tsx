import Link from 'next/link';
import { campaignHref, campaignPercent, type Campaign } from '@/content/campaigns';
import { isPlaceholder } from '@/content/placeholder';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { ProgressBar } from '@/components/ui/ProgressBar';

export const money = (v: number | string) => (typeof v === 'number' ? `$${v.toLocaleString('en-CA')}` : v);

/** Shown fill: the real percentage, or (in development only) the design's preview width. */
export function shownPercent(c: Campaign) {
  return campaignPercent(c) ?? (process.env.NODE_ENV === 'production' ? 0 : c.previewPercent);
}

/** Campaign card for /campaigns: picture on top, fund label, progress, amounts, title and action. */
export function CampaignTile({ c }: { c: Campaign }) {
  const dark = c.tone === 'dark';
  const pct = campaignPercent(c);
  const href = campaignHref(c);
  const days = c.dayCount;
  const label = days
    ? `${isPlaceholder(days.sponsored) ? '[x]' : days.sponsored} of 365 days`
    : pct === null
      ? '[%]'
      : `${pct}%`;
  const muted = dark ? 'text-mist-2' : 'text-ink-500';
  const accent = dark ? '' : 'text-saffron-700';
  return (
    <article className={cn('card-lift flex h-full flex-col overflow-hidden rounded-[28px]', dark ? 'on-dark bg-forest-900' : 'border border-line bg-white')}>
      <PictureSlot
        label={c.imageLabel}
        src={c.image?.src}
        alt={c.image?.alt}
        fit={c.image?.fit}
        position={c.image?.position}
        zoom={c.image?.zoom}
        tone={dark ? 'forest' : 'peach'}
        sizes="(min-width: 1200px) 580px, 100vw"
        className="aspect-video"
      />
      <div className="flex flex-1 flex-col gap-3.5 p-[26px]">
        <div className={cn('mt-2 text-sm font-semibold', dark && 'text-saffron-200')}>{c.label}</div>
        <ProgressBar percent={shownPercent(c)} label={label} tone={dark ? 'dark' : 'light'} />
        <div className={cn('flex justify-between gap-3 text-sm', muted)}>
          {days ? (
            <>
              <span>Days sponsored: {days.sponsored}</span>
              <span>
                Open dates: <span className={accent}>{days.open}</span>
              </span>
            </>
          ) : (
            <>
              <span>Raised: {money(c.raised)}</span>
              <span>
                Goal: <span className={accent}>{money(c.goal)}</span>
              </span>
            </>
          )}
        </div>
        <h3 className={cn('text-[25px]', dark && 'text-white')}>
          <Link href={href} className="text-inherit no-underline hover:underline">
            {c.title}
          </Link>
        </h3>
        <p className={dark ? 'text-mist' : 'text-ink-500'}>{c.summary}</p>
        <ButtonLink href={href} className="mt-auto" aria-label={`${c.cta}: ${c.title}`}>
          {c.cta}
        </ButtonLink>
      </div>
    </article>
  );
}
