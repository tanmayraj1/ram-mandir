import type { Metadata } from 'next';
import { storeNote } from '@/content/store';
import { PageHero } from '@/components/layout/PageHero';
import { Store } from '@/components/store/Store';
import { CtaBand } from '@/components/ui/CtaBand';

export const metadata: Metadata = {
  title: 'Pooja Store',
  description: "Puja samagri, diyas, thalis, murtis and books from the pooja store at Mississauga's Ram Mandir. Order online and pick up at the mandir.",
  alternates: { canonical: '/store' },
};

export default function StorePage() {
  return (
    <>
      <PageHero title="Pooja Store" crumb="Pooja Store" />
      <section aria-label="Products" className="wrap flex flex-col gap-7 pt-10 pb-[90px]">
        <Store />
        <p className="text-sm text-ink-500">{storeNote}</p>
      </section>
      <CtaBand title="Questions about an item or an order?" action={{ href: '/contact?topic=store', label: 'Contact the mandir' }} />
    </>
  );
}
