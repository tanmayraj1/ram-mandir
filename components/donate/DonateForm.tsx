'use client';

import { useId, useState } from 'react';
import { donationAmounts, donationFrequencies } from '@/content/campaigns';
import { donateFunds, secureNote } from '@/content/donate';
import { site } from '@/content/site';
import { cn } from '@/lib/cn';
import { ShieldIcon } from '@/components/symbols/Icons';
import { ButtonLink } from '@/components/ui/Button';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

type Freq = (typeof donationFrequencies)[number];

/**
 * Fund, frequency and amount guide (design/Donate.dc.html). It does not process payments: the gift is
 * made on the KindPath giving page, where the same choices are offered.
 */
export function DonateForm() {
  const [fund, setFund] = useState(0);
  const [freq, setFreq] = useState<Freq>('One-time');
  const [amount, setAmount] = useState<number | 'custom'>(51);
  const [custom, setCustom] = useState('');
  const id = useId();
  const monthly = freq === 'Monthly';
  const fundName = donateFunds[fund]?.name ?? '';

  return (
    <div
      data-reveal=""
      className="relative mx-auto mt-11 flex max-w-[760px] flex-col gap-[22px] rounded-[28px] border border-line bg-white p-6 sm:p-9"
    >
      <h3 className="text-[26px] sm:text-[28px]">Make a donation</h3>
      <fieldset className="m-0 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 border-0 p-0">
        <legend className="mb-2.5 text-sm font-semibold">Choose a fund</legend>
        {donateFunds.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={fund === i}
            onClick={() => setFund(i)}
            className={cn(
              'flex flex-col gap-1 rounded-[20px] border-[1.5px] px-[18px] py-4 text-left transition-colors duration-300',
              fund === i ? 'border-saffron-600 bg-peach-50' : 'border-[#EBDCD2] bg-white hover:border-saffron-600',
            )}
          >
            <span className="font-serif text-[17px] text-ink-900">{f.name}</span>
            <span className="text-sm text-ink-500">{f.line}</span>
          </button>
        ))}
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold" aria-hidden="true">
          How often
        </span>
        <SegmentedControl label="How often" options={donationFrequencies} value={freq} onChange={setFreq} />
      </div>

      <div className="flex flex-col gap-2.5">
        <label htmlFor={`${id}-amt`} className="text-sm font-semibold">
          Your donation
        </label>
        <div className="flex min-h-14 items-center gap-3 rounded-full bg-field p-1.5">
          <span
            aria-hidden="true"
            className="grid size-11 flex-none place-items-center rounded-full bg-forest-900 font-bold text-white"
          >
            $
          </span>
          {amount === 'custom' ? (
            <input
              id={`${id}-amt`}
              inputMode="decimal"
              autoComplete="off"
              placeholder="Enter an amount"
              value={custom}
              onChange={(e) => setCustom(e.target.value.replace(/[^\d.]/g, ''))}
              className="min-h-11 min-w-0 flex-1 rounded-full border-0 bg-transparent pr-4 text-lg font-semibold text-ink-900 placeholder:font-medium placeholder:text-ink-500"
            />
          ) : (
            <output id={`${id}-amt`} className="text-lg font-semibold text-ink-900" aria-live="polite">
              {amount}.00{monthly && ' every month'}
            </output>
          )}
          {amount === 'custom' && monthly && <span className="pr-4 text-sm text-ink-500">every month</span>}
        </div>
        <div role="group" aria-label="Suggested amounts in Canadian dollars" className="flex flex-wrap gap-2.5">
          {[...donationAmounts, 'custom' as const].map((a) => (
            <button
              key={a}
              type="button"
              aria-pressed={amount === a}
              onClick={() => setAmount(a)}
              className={cn(
                'min-h-12 min-w-[76px] rounded-full px-[18px] text-[15px] font-semibold transition-colors duration-300',
                amount === a ? 'bg-saffron-600 text-white' : 'bg-field text-ink-900 hover:bg-peach-50',
              )}
            >
              {a === 'custom' ? 'Custom' : `$${a}`}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" role="status">
        {freq} gift to the {fundName}
      </p>
      <ButtonLink href={site.kindPathUrl}>Continue to secure giving</ButtonLink>
      <p className="flex items-center gap-2.5 text-sm text-ink-500">
        <ShieldIcon className="flex-none text-forest-900" />
        {secureNote}
      </p>
    </div>
  );
}
