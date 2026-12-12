'use client';

import Link from 'next/link';
import { useState } from 'react';
import { courses, modeLabel, type Course } from '@/content/courses';
import { isPlaceholder } from '@/content/placeholder';
import { FilterChips } from '@/components/ui/FilterChips';
import { ButtonLink } from '@/components/ui/Button';
import { PictureSlot } from '@/components/ui/PictureSlot';

type Filter = 'all' | 'children' | 'language' | 'music' | 'dance' | 'online';

const filters: { id: Filter; label: string; tint?: 'forest' }[] = [
  { id: 'all', label: 'All classes' },
  { id: 'children', label: 'Children' },
  { id: 'language', label: 'Language' },
  { id: 'music', label: 'Music' },
  { id: 'dance', label: 'Dance' },
  { id: 'online', label: 'Online only', tint: 'forest' },
];

function matches(c: Course, f: Filter) {
  if (f === 'all') return true;
  if (f === 'online') return c.modes.includes('online');
  return c.categories.includes(f);
}

function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <PictureSlot
        label={`${course.name} class photo`}
        src={course.flyer}
        alt={`${course.title} flyer for the 2025-26 term`}
        fit="contain"
        sizes="(min-width: 1200px) 380px, (min-width: 768px) 50vw, 100vw"
        className="aspect-[16/10]"
      />
      <div className="flex flex-1 flex-col gap-3.5 p-[22px]">
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {course.modes.map((m) => (
            <li
              key={m}
              className={`rounded-full px-2.5 py-[3px] text-xs font-semibold ${
                m === 'mandir' ? 'bg-peach-50 text-saffron-800' : 'bg-forest-100 text-forest-900'
              }`}
            >
              {m === 'mandir' ? 'At the mandir' : 'Online'}
              <span className="sr-only"> ({modeLabel[m]})</span>
            </li>
          ))}
        </ul>
        <h3 className="text-[23px]">
          <Link href={`/courses/${course.slug}`} className="text-ink-900 no-underline hover:text-saffron-ink">
            {course.title}
          </Link>
        </h3>
        <p className="text-[15px] text-ink-500">{course.summary}</p>
        <dl className="m-0 mt-auto grid grid-cols-3 gap-2 border-y border-line py-3.5 text-center text-sm">
          <div>
            <dt className="sr-only">Schedule</dt>
            <dd className="m-0">
              <strong className="block">Weekly</strong>Schedule
            </dd>
          </div>
          <div>
            <dt className="sr-only">Who it suits</dt>
            <dd className="m-0">
              <strong className="block">{course.audience}</strong>
              {course.level}
            </dd>
          </div>
          <div>
            <dt className="sr-only">Seats</dt>
            <dd className="m-0">
              <strong className="block">{course.seats}</strong>Seats
            </dd>
          </div>
        </dl>
        <div className="flex items-center justify-between gap-3">
          <span className="font-serif text-[22px] text-ink-900">
            {course.fee}
            {isPlaceholder(course.fee) && <span className="sr-only"> (to be confirmed)</span>}
          </span>
          <ButtonLink href={`/courses/${course.slug}`} aria-label={`Enroll in ${course.title}`}>
            Enroll
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

/** Filter chips and the class cards. Each chip really filters; the count is announced politely. */
export function CourseGrid() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = courses.filter((c) => matches(c, filter));
  return (
    <>
      <FilterChips label="Filter courses" options={filters} value={filter} onChange={setFilter} tone="peach" className="mt-1.5" />
      <p role="status" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? 'class' : 'classes'}
      </p>
      <ul className="m-0 mt-11 grid list-none grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-[22px] p-0 [&>li]:flex [&>li>article]:w-full">
        {shown.map((c) => (
          <li key={c.slug}>
            <CourseCard course={c} />
          </li>
        ))}
      </ul>
    </>
  );
}
