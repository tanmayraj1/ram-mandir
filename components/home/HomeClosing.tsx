import { SectionHeading } from '@/components/ui/SectionHeading';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { DonateWidget } from './DonateWidget';
import { HomeGalleryGrid } from './HomeGallery';

/* 9. Gallery */
export function Gallery() {
  return (
    <section className="bg-peach-25 py-[100px] text-center">
      <SectionHeading className="wrap" chip="Gallery" chipTone="white" title="Moments from the mandir" />
      <div className="wrap mt-4 flex flex-col items-center">
        <HomeGalleryGrid />
      </div>
    </section>
  );
}

/* 12. Help and donate */
export function HelpAndDonate() {
  return (
    <section className="bg-peach-25 py-[100px]" aria-label="Help and donate">
      <div className="wrap">
        <div
          data-reveal=""
          className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] overflow-hidden rounded-[28px] border border-line bg-white"
        >
          <PictureSlot label="Volunteers serving Preeti Bhoj" className="min-h-[320px] sm:min-h-[520px]" />
          <DonateWidget />
        </div>
      </div>
    </section>
  );
}
