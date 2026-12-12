import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { Gallery, HelpAndDonate } from '@/components/home/HomeClosing';
import {
  AartiStrip,
  Campaigns,
  Courses,
  Events,
  Faq,
  LiveBand,
  News,
  Services,
  Stats,
  Story,
  Ticker,
} from '@/components/home/Sections';

export const metadata: Metadata = {
  title: { absolute: "Mississauga's Ram Mandir | Hindu temple in Mississauga" },
  alternates: { canonical: '/' },
};

/** Refresh the server-rendered next-aarti text every 5 minutes; the client keeps it current. */
export const revalidate = 300;

export default function HomePage() {
  return (
    <>
      <Hero />
      <AartiStrip />
      <Services />
      <Story />
      <Stats />
      <Campaigns />
      <Courses />
      <Ticker />
      <Events />
      <Gallery />
      <LiveBand />
      <Faq />
      <HelpAndDonate />
      <News />
    </>
  );
}
