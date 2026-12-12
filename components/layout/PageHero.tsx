import Link from 'next/link';
import { Chakra } from '@/components/symbols/Chakra';
import { TempleSilhouette, Toran, WaveEdge } from '@/components/symbols/Decor';
import { ChevronRight } from '@/components/symbols/Icons';

/** Inner page hero: forest, toran, two chakras, temple silhouette, title, breadcrumb, wave edge. */
export function PageHero({ title, crumb, parent }: { title: string; crumb: string; parent?: { label: string; href: string } }) {
  return (
    <section className="on-dark relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden bg-forest-900 px-6 pt-[72px] pb-[110px] text-center text-white sm:min-h-[400px] sm:pb-[120px]">
      <Toran className="absolute top-0 left-0" />
      <div className="absolute top-10 -left-[110px]">
        <Chakra size={380} color="#E0A526" opacity={0.18} tilt={50} speed={80} three />
      </div>
      <div className="absolute -right-20 bottom-5">
        <Chakra size={300} color="#FF7A3D" opacity={0.16} speed={60} scroll three />
      </div>
      <TempleSilhouette
        className="absolute bottom-10 left-1/2 w-[640px] max-w-[90%] -translate-x-1/2"
        style={{ opacity: 0.1 }}
      />
      <div className="relative flex max-w-[900px] flex-col items-center gap-3.5">
        <h1 data-split="" className="font-serif text-[clamp(38px,5vw,60px)] leading-[1.15] font-bold text-white">
          {title}
        </h1>
        <nav aria-label="Breadcrumb">
          <ol className="m-0 flex list-none items-center gap-2.5 p-0 text-[15px] text-[#E7ECEA]">
            <li>
              <Link href="/" className="text-white no-underline hover:underline">
                Home
              </Link>
            </li>
            {parent && (
              <li className="flex items-center gap-2.5">
                <ChevronRight />
                <Link href={parent.href} className="text-white no-underline hover:underline">
                  {parent.label}
                </Link>
              </li>
            )}
            <li aria-current="page" className="flex items-center gap-2.5">
              <ChevronRight />
              {crumb}
            </li>
          </ol>
        </nav>
      </div>
      <WaveEdge />
    </section>
  );
}
