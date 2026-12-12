'use client';

import { useState } from 'react';
import { galleryFilters, homeGallery, type GalleryTag } from '@/content/gallery';
import { FilterChips } from '@/components/ui/FilterChips';
import { PictureSlot } from '@/components/ui/PictureSlot';

export function HomeGalleryGrid() {
  const [filter, setFilter] = useState<GalleryTag | 'all'>('all');
  const shown = homeGallery.filter((p) => filter === 'all' || p.tag === filter);
  return (
    <>
      <FilterChips label="Filter photos" options={galleryFilters} value={filter} onChange={setFilter} className="mt-2" />
      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? 'photo' : 'photos'} shown
      </p>
      <ul className="wrap mt-10 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-[18px] p-0 text-left">
        {shown.map((p) => (
          <li key={`${filter}-${p.label}`} className="fade-in card-lift overflow-hidden rounded-3xl">
            <PictureSlot
              label={p.label}
              src={p.src}
              alt={p.alt}
              sizes="(min-width: 1200px) 380px, (min-width: 700px) 50vw, 100vw"
              className="aspect-square bg-slot"
            />
          </li>
        ))}
      </ul>
    </>
  );
}
