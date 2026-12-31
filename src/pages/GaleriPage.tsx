import { useCallback, useRef, useState } from 'react';
import { GalleryImage } from '../components/GalleryImage';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { GALERI_PAGE, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function GaleriPage() {
  usePageMeta(PAGE_META.galeri);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const items = GALERI_PAGE.items;

  const handleOpen = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveIndex(index);
  };

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length,
    );
  }, [items.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
  }, [items.length]);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {GALERI_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {GALERI_PAGE.intro}
          </p>
          <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
            {GALERI_PAGE.aiIllustrationNote}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={(event) => handleOpen(index, event.currentTarget)}
              aria-label={`${GALERI_PAGE.openItemPrefix}: ${item.caption}`}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[12px] border border-primary/10 bg-surface/50 text-left shadow-soft transition-transform duration-200 hover:-translate-y-1"
            >
              <GalleryImage item={item} loading="lazy" variant="card" />
              <div className="w-full px-3.5 py-3 sm:px-4 sm:py-3.5">
                <p className="text-xs font-semibold leading-snug text-primary sm:text-sm">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          items={items}
          activeIndex={activeIndex}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}
