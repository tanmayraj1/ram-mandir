import { site } from '@/content/site';
import { ClockIcon, FlameIcon, PhoneIcon, PinIcon } from '@/components/symbols/Icons';
import { NextAartiText } from './NextAarti';
import { Socials } from './Socials';

/** Aarti times, address, phone and socials. On small screens: phone and next aarti only. */
export function TopBar() {
  return (
    <div
      id="topbar"
      className="relative z-30 border-b border-[#F1DACC] bg-peach-50 text-sm text-ink-600"
    >
      <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1 py-1 pr-2 sm:gap-x-7 pl-[120px] sm:pr-4 sm:pl-[150px] lg:pr-6 lg:pl-[196px]">
        <span className="inline-flex items-center gap-2 text-[13px] sm:text-sm lg:hidden">
          <FlameIcon size={16} className="text-saffron-ink" />
          <NextAartiText variant="topbar" />
        </span>
        <span className="hidden items-center gap-2 lg:inline-flex">
          <ClockIcon className="text-saffron-ink" />
          Morning Aarti 8:00 AM
        </span>
        <span className="hidden items-center gap-2 lg:inline-flex">
          <FlameIcon size={16} className="text-saffron-ink" />
          Evening Aarti 8:00 PM
        </span>
        <span className="hidden items-center gap-2 xl:inline-flex">
          <PinIcon className="text-saffron-ink" />
          {site.address.short}
        </span>
        <a
          href={`tel:${site.phone.tel}`}
          aria-label={`Call the mandir, ${site.phone.display}`}
          className="-my-1 ml-auto inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-ink-600 no-underline hover:text-saffron-700 lg:ml-0 lg:justify-start"
        >
          <PhoneIcon className="text-saffron-ink" />
          <span className="hidden sm:inline">{site.phone.display}</span>
        </a>
        <Socials tone="dark" className="-my-1 ml-auto hidden lg:flex" />
      </div>
    </div>
  );
}
