'use client';

import { useState } from 'react';
import { pledgePlans, type CampaignDetail, type PledgePlan } from '@/content/campaigns';
import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { cn } from '@/lib/cn';

/**
 * "Your gift, today or over time": one-time or a 12/24/36-month pledge, then the KindPath hand-off
 * (KindPath runs the monthly payments and receipts). The selector is a guide; it takes no payment.
 */
export function PledgePanel({ give, pledges }: { give: CampaignDetail['give']; pledges: boolean }) {
  const [plan, setPlan] = useState<PledgePlan>('One-time');
  const text = pledgePlans.find((p) => p.id === plan)?.text;
  return (
    <div className="flex flex-col gap-[18px] p-6 sm:p-10">
      <Chip reveal={false}>Help and donate</Chip>
      <h2 className="text-[clamp(28px,3vw,34px)]">{pledges ? 'Your gift, today or over time' : 'Give today'}</h2>
      {pledges && (
        <>
          <div role="group" aria-label="How to give" className="flex w-max max-w-full flex-wrap gap-1.5 rounded-[28px] bg-peach-50 p-1">
            {pledgePlans.map((p) => (
              <button
                key={p.id}
                type="button"
                aria-pressed={plan === p.id}
                onClick={() => setPlan(p.id)}
                className={cn(
                  'min-h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-300',
                  plan === p.id ? 'bg-saffron-600 text-white' : 'text-ink-900 hover:bg-white',
                )}
              >
                {p.id}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="font-serif text-xl text-ink-900">
            {text}
          </p>
        </>
      )}
      <ButtonLink href={give.href}>{give.label}</ButtonLink>
      <p className="text-sm text-ink-500">{give.note}</p>
    </div>
  );
}
