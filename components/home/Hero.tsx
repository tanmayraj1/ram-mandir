import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { heroSlides } from '@/content/gallery';
import { Chakra } from '@/components/symbols/Chakra';
import { Diya } from '@/components/symbols/Diya';
import { WaveEdge } from '@/components/symbols/Decor';
import { FlameIcon, PlayIcon, PlayRoundIcon } from '@/components/symbols/Icons';
import { ButtonLink } from '@/components/ui/Button';
import { NextAartiText } from '@/components/layout/NextAarti';
import { Upgrade3D } from '@/components/three/Upgrade3D';
import { LiveModalButton } from './LiveModal';

const step = (n: number) => ({ '--step': n }) as CSSProperties;

export function Hero() {
  return (
    <section className="on-dark relative grid min-h-[720px] grid-cols-[repeat(auto-fit,minmax(min(100%,560px),1fr))] bg-forest-900">
      <div className="relative flex flex-col justify-center gap-[22px] overflow-hidden px-6 pt-16 pb-14 sm:pt-[110px] sm:pr-14 sm:pb-[150px] sm:pl-[max(24px,calc(50vw-600px))]">
        <div className="pointer-events-none absolute -bottom-[120px] -left-[160px]">
          <Chakra size={560} color="#E0A526" opacity={0.14} tilt={55} speed={70} hero three />
        </div>
        <div className="pointer-events-none absolute inset-0">
          <Upgrade3D kind="petals" options={{ count: 160 }} />
        </div>
        <span data-hero-step="" style={step(0)} className="chip relative bg-forest-700 text-white">
          <i className="chip-dot text-white">
            <FlameIcon />
          </i>
          Welcome to Mississauga&apos;s Ram Mandir
        </span>
        <div
          lang="hi"
          data-hero-step=""
          style={step(1)}
          className="relative font-deva text-[26px] tracking-[0.04em] text-gold-500"
        >
          ॐ श्री राम जय राम
        </div>
        <h1
          data-hero-step="lines"
          className="relative m-0 text-[clamp(40px,4.4vw,62px)] leading-[1.12] text-white"
        >
          A home for worship, learning and seva in Mississauga
        </h1>
        <p data-hero-step="" style={step(4)} className="relative max-w-[520px] text-lg text-mist">
          One of Canada&apos;s premier Hindu temples, serving families from India, Fiji, Mauritius, South Africa,
          Guyana and Trinidad for over 24 years.
        </p>
        <div data-hero-step="" style={step(5)} className="relative flex flex-wrap gap-3.5">
          <ButtonLink href="/donate">Donate Now</ButtonLink>
          <ButtonLink href="/live" variant="on-dark" icon={<PlayIcon />}>
            Watch Live Aarti
          </ButtonLink>
        </div>
        <Link
          href="/worship/timings"
          data-hero-step=""
          style={step(6)}
          className="card-lift relative mt-2.5 flex w-max max-w-full items-center gap-3.5 rounded-[20px] bg-white py-3 pr-[22px] pl-3 text-ink-900 no-underline hover:text-ink-900"
        >
          <span className="grid size-16 flex-none place-items-center rounded-2xl bg-peach-50">
            <Diya size={56} three />
          </span>
          <NextAartiText variant="card" />
        </Link>
      </div>

      <div className="relative min-h-[460px] sm:min-h-[560px]">
        <div data-hero-media="" className="absolute inset-0 overflow-hidden bg-slot-2 will-change-transform">
          {heroSlides.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={i === 0 ? s.alt : ''}
              fill
              priority={i === 0}
              sizes="(min-width: 1120px) 50vw, 100vw"
              className="object-cover"
              style={
                i === 0
                  ? undefined
                  : {
                      opacity: 0,
                      animation: `xfade ${heroSlides.length * 7}s linear ${i * 7 - 1}s infinite both`,
                    }
              }
            />
          ))}
          <div className="absolute inset-0 bg-[#14302B]/15" aria-hidden="true" />
        </div>
        <LiveModalButton
          label="Play the mandir live stream"
          className="absolute top-[36%] left-1/2 grid size-20 sm:top-[46%] sm:size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-saffron-600 text-white shadow-[0_0_0_14px_rgba(214,63,11,0.25)] transition-transform duration-300 hover:scale-105"
        >
          <PlayRoundIcon />
        </LiveModalButton>
        <div className="absolute right-4 bottom-[72px] flex max-w-[280px] items-center gap-3 rounded-[20px] bg-white px-5 py-[18px] sm:right-8 sm:bottom-[120px]">
          <span className="live-dot size-3 flex-none rounded-full bg-live shadow-[0_0_0_6px_#FEE2E2]" aria-hidden="true" />
          <div>
            <div className="font-serif text-[17px] text-ink-900">Live darshan every day</div>
            <div className="text-sm text-ink-500">Streamed on our YouTube channel</div>
          </div>
        </div>
      </div>
      <WaveEdge />
    </section>
  );
}
