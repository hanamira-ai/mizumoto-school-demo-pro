import { useState } from 'react';
import {
  BasketballIcon,
  BriefcaseIcon,
  ChoirIcon,
  FutsalIcon,
  JournalismIcon,
  PaletteIcon,
  RoboticsIcon,
  ScoutIcon,
} from '../components/Icons';
import {
  EKSTRAKURIKULER_PAGE,
  PAGE_META,
  type ExtracurricularCategory,
  type ExtracurricularIconKey,
} from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { filterExtracurriculars } from '../utils/contentFilters';

function ExtracurricularIcon({ icon }: { icon: ExtracurricularIconKey }) {
  switch (icon) {
    case 'scout':
      return <ScoutIcon className="h-6 w-6" />;
    case 'basketball':
      return <BasketballIcon className="h-6 w-6" />;
    case 'futsal':
      return <FutsalIcon className="h-6 w-6" />;
    case 'choir':
      return <ChoirIcon className="h-6 w-6" />;
    case 'robotics':
      return <RoboticsIcon className="h-6 w-6" />;
    case 'journalism':
      return <JournalismIcon className="h-6 w-6" />;
    case 'entrepreneur':
      return <BriefcaseIcon className="h-6 w-6" />;
    case 'art':
      return <PaletteIcon className="h-6 w-6" />;
  }
}

export function EkstrakurikulerPage() {
  usePageMeta(PAGE_META.ekstrakurikuler);
  const [selectedCategory, setSelectedCategory] =
    useState<ExtracurricularCategory>('Semua');

  const visibleItems = filterExtracurriculars(
    EKSTRAKURIKULER_PAGE.items,
    selectedCategory,
  );

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {EKSTRAKURIKULER_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {EKSTRAKURIKULER_PAGE.intro}
          </p>
        </div>

        <div
          role="group"
          aria-label={EKSTRAKURIKULER_PAGE.filterAriaLabel}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {EKSTRAKURIKULER_PAGE.categories.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-accent text-on-accent shadow-soft'
                    : 'border border-primary/20 bg-background text-primary hover:bg-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {visibleItems.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-[12px] border border-primary/10 bg-surface/60 p-6 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-accent text-on-accent">
                    <ExtracurricularIcon icon={item.icon} />
                  </span>
                  <span className="rounded-full border border-primary/15 bg-background px-2.5 py-1 text-xs font-medium text-primary">
                    {item.category}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-bold leading-snug text-primary">
                  {item.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-text-muted">
                  {EKSTRAKURIKULER_PAGE.dayLabel}: {item.day}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-[12px] border border-surface bg-surface/50 p-6 text-sm text-text-muted">
            {EKSTRAKURIKULER_PAGE.emptyMessage}
          </p>
        )}
      </div>
    </section>
  );
}
