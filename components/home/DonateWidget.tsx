'use client';

import { useId, useState } from 'react';
import { donationAmounts, donationFrequencies, donationFunds } from '@/content/campaigns';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { ButtonLink } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';

/**
 * Fund, frequency and amount selector. A guide only: it does not process payments. The gift itself is
 * made on the KindPath giving page.
 */
export function DonateWidget({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const [fund, setFund] = useState(0);
  const [freq, setFreq] = useState(0);
  const [amount, setAmount] = useState<number | 'custom'>(21);
  const [custom, setCustom] = useState('');
  const id = useId();
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const summary =
    amount === 'custom'
      ? custom
        ? `$${custom}`
        : 'an amount of your choice'
      : `$${amount}`;

  return (
    <div className="flex flex-col gap-[18px] p-6 sm:p-10">
      <Chip>Help and donate</Chip>
      <H className="text-[30px] sm:text-[36px]">Your support keeps the lamps lit</H>
      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-2 text-sm font-semibold">Choose a fund</legend>
        {donationFunds.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={fund === i}
            onClick={() => setFund(i)}
            className={cn(
              'min-h-[52px] rounded-2xl border-[1.5px] px-[18px] text-left text-[15px] font-medium text-ink-900 transition-colors duration-300',
              fund === i ? 'border-saffron-600 bg-peach-50' : 'border-[#EBDCD2] bg-white hover:border-saffron-600',
            )}
          >
            {name}
          </button>
        ))}
      </fieldset>
      <div role="group" aria-label="Frequency" className="flex w-max gap-2 rounded-full bg-peach-50 p-1">
        {donationFrequencies.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={freq === i}
            onClick={() => setFreq(i)}
            className={cn(
              'min-h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-300',
              freq === i ? 'bg-forest-900 text-white' : 'bg-transparent text-ink-900',
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Amount in Canadian dollars" className="flex flex-wrap gap-2.5">
        {[...donationAmounts, 'custom' as const].map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={amount === a}
            onClick={() => setAmount(a)}
            className={cn(
              'min-h-12 min-w-[76px] rounded-full px-4 text-[15px] font-semibold transition-colors duration-300',
              amount === a ? 'bg-saffron-600 text-white' : 'bg-chip-off text-ink-900 hover:bg-peach-50',
            )}
          >
            {a === 'custom' ? 'Custom' : `$${a}`}
          </button>
        ))}
      </div>
      {amount === 'custom' && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-custom`} className="text-sm font-semibold">
            Custom amount (CAD)
          </label>
          <input
            id={`${id}-custom`}
            inputMode="decimal"
            value={custom}
            onChange={(e) => setCustom(e.target.value.replace(/[^\d.]/g, ''))}
            className="min-h-12 max-w-[220px] rounded-2xl border-0 bg-field px-4 text-[15px] text-ink-900"
            placeholder="e.g. 251"
          />
        </div>
      )}
      <p className="text-sm text-ink-700" role="status">
        {donationFrequencies[freq]} gift of {summary} to {donationFunds[fund]}. You will choose the same on the
        secure giving page.
      </p>
      <ButtonLink href={site.kindPathUrl}>Continue to secure giving</ButtonLink>
      <p className="text-sm text-ink-500">{site.givingNote}</p>
    </div>
  );
}
