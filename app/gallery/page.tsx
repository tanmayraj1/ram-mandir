import type { Metadata } from 'next';
import { GalleryBrowser } from '@/components/gallery/GalleryBrowser';
import { PageHero } from '@/components/layout/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    "Photo albums from Mississauga's Ram Mandir: Holi Celebration 2024, the seniors dinners, community programs and the banquet hall.",
  alternates: { canonical: '/gallery' },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" crumb="Gallery" />
      <GalleryBrowser />
      <CtaBand title="Join us for the next celebration" action={{ href: '/events', label: 'See upcoming events' }} />
    </>
  );
}
