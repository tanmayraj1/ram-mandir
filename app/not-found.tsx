import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { Chakra } from '@/components/symbols/Chakra';
import { ButtonLink } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <PageHero title="Page Not Found" crumb="Error" />
      <section className="mx-auto flex max-w-[800px] flex-col items-center gap-[18px] px-6 pt-10 pb-[110px] text-center">
        <div className="relative grid size-[min(320px,80vw)] place-items-center">
          <div className="absolute inset-0 grid place-items-center">
            <Chakra size={320} color="#D63F0B" opacity={0.18} tilt={50} speed={30} three />
          </div>
          <span aria-hidden="true" className="relative font-serif text-[110px] text-forest-900">
            404
          </span>
        </div>
        <h2 className="text-[clamp(32px,4vw,44px)]">This page could not be found</h2>
        <p className="text-ink-500">The page you are looking for may have moved. Try the home page or the aarti timings.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/worship/timings" variant="outline" arrow={false}>
            Aarti timings
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
