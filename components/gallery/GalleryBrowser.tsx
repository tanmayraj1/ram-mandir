'use client';

import Link from 'next/link';
import { useState } from 'react';
import { galleryAlbums, galleryPhotos, photoFilters, type AlbumId, type PhotoTag } from '@/content/gallery';
import { cn } from '@/lib/cn';
import { FilterChips } from '@/components/ui/FilterChips';
import { Pagination } from '@/components/ui/Pagination';
import { PictureSlot } from '@/components/ui/PictureSlot';
import { Lightbox } from './Lightbox';

const PER_PAGE = 9;

/** Albums (pick one to filter the grid), tag filters, paginated photo grid and lightbox. */
export function GalleryBrowser() {
  const [album, setAlbum] = useState<AlbumId | null>(null);
  const [tag, setTag] = useState<PhotoTag | 'all'>('all');
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  // Real photos first; labelled slots (photos still to come) after them.
  const list = galleryPhotos
    .filter((p) => (!album || p.album === album) && (tag === 'all' || p.tag === tag))
    .sort((a, b) => Number(!a.src) - Number(!b.src));
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const viewable = list.filter((p) => p.src);
  const title = album ? galleryAlbums.find((a) => a.id === album)!.title : 'All photos';
  const top = () => document.getElementById('photos')?.scrollIntoView({ block: 'start' });

  return (
    <>
      <section className="wrap flex flex-col gap-7 pt-10 pb-20">
        <h2 data-split="" className="text-[clamp(30px,3vw,42px)]">
          Albums
        </h2>
        <ul data-reveal="" className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5 p-0">
          {galleryAlbums.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                aria-pressed={album === a.id}
                onClick={() => {
                  setAlbum(a.id);
                  setTag('all');
                  setPage(1);
                  top();
                }}
                className="card-lift group flex w-full flex-col gap-2.5 rounded-[22px] text-left text-ink-900"
              >
                <PictureSlot
                  label={a.cover}
                  src={a.coverPhoto?.src}
                  alt={a.coverPhoto?.alt}
                  fit="contain"
                  sizes="(min-width: 1200px) 280px, 50vw"
                  className={cn('aspect-[4/3] w-full rounded-[22px]', album === a.id && 'outline-3 outline-offset-2 outline-saffron-600')}
                />
                <span className="font-serif text-[19px] group-hover:text-saffron-ink">{a.title}</span>
                <small className="text-sm text-ink-500">Photo album</small>
              </button>
            </li>
          ))}
          <li>
            <Link href="/live" className="card-lift group flex flex-col gap-2.5 rounded-[22px] text-ink-900 no-underline">
              <PictureSlot label="Video cover" className="aspect-[4/3] rounded-[22px]" />
              <span className="font-serif text-[19px] group-hover:text-saffron-ink">Pandit Sharma&apos;s messages</span>
              <small className="text-sm text-ink-500">Shivratri, New Year and Navratri videos</small>
            </Link>
          </li>
        </ul>
      </section>

      <section id="photos" aria-labelledby="photos-title" className="scroll-mt-28 bg-peach-25 pt-20 pb-[100px]">
        <div className="wrap flex flex-col gap-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-4">
              <h2 id="photos-title" aria-live="polite" className="text-[clamp(30px,3vw,42px)]">
                {title}
              </h2>
              {album && (
                <button type="button" onClick={() => { setAlbum(null); setPage(1); }} className="min-h-11 font-semibold text-saffron-ink underline">
                  Show all photos
                </button>
              )}
            </div>
            <FilterChips
              label="Filter photos"
              options={photoFilters}
              value={tag}
              onChange={(t) => {
                setTag(t);
                setPage(1);
              }}
              className="justify-start"
            />
          </div>
          <p role="status" className="sr-only">
            {list.length} {list.length === 1 ? 'photo' : 'photos'}
          </p>
          {shown.length === 0 ? (
            <p className="rounded-3xl bg-white p-8 text-center text-ink-500">No photos in this view yet.</p>
          ) : (
            <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-[18px] p-0">
              {shown.map((p, i) =>
                p.src ? (
                  <li key={`${p.src}-${i}`}>
                    <button
                      type="button"
                      onClick={() => setOpen(viewable.indexOf(p))}
                      aria-label={`Open photo: ${p.alt ?? p.label}`}
                      aria-haspopup="dialog"
                      className="card-lift block w-full overflow-hidden rounded-3xl"
                    >
                      <PictureSlot label={p.label} src={p.src} alt="" fit={p.fit} sizes="(min-width: 1200px) 380px, (min-width: 640px) 50vw, 100vw" className="aspect-square" />
                    </button>
                  </li>
                ) : (
                  <li key={`${p.label}-${i}`}>
                    <PictureSlot label={p.label} className="aspect-square rounded-3xl" />
                  </li>
                ),
              )}
            </ul>
          )}
          <Pagination
            page={current}
            pages={pages}
            onChange={(p) => {
              setPage(p);
              top();
            }}
          />
        </div>
      </section>
      <Lightbox photos={viewable} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
