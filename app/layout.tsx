import type { Metadata, Viewport } from 'next';
import { DM_Sans, Merriweather, Tiro_Devanagari_Hindi } from 'next/font/google';
import { site } from '@/content/site';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { TopBar } from '@/components/layout/TopBar';
import { MotionProvider, motionBootScript } from '@/motion/MotionProvider';
import { PageTransition } from '@/motion/PageTransition';
import { organizationJsonLd } from '@/lib/jsonld';
import './globals.css';

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-merriweather',
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal'],
  display: 'swap',
  variable: '--font-dm-sans',
});
const tiro = Tiro_Devanagari_Hindi({
  subsets: ['devanagari'],
  weight: '400',
  style: ['normal'],
  display: 'swap',
  variable: '--font-tiro',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_CA',
    images: [{ url: '/images/logo/logo-square.jpeg', width: 1920, height: 1920, alt: `${site.name} logo` }],
  },
  twitter: { card: 'summary', site: '@mississaugaram' },
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#14302B',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      className={`${merriweather.variable} ${dmSans.variable} ${tiro.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only-focusable fixed top-2 left-2 z-[200] rounded-full bg-saffron-600 px-5 py-3 font-semibold text-white"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <TopBar />
          <Header />
          <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
            {children}
          </main>
          <Footer />
          <PageTransition />
        </MotionProvider>
      </body>
    </html>
  );
}
