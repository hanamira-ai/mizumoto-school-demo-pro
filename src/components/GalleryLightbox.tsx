import { useEffect, useRef } from 'react';
import { GALERI_PAGE, type GalleryItem } from '../data/content';
import { GalleryImage } from './GalleryImage';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const currentItem = items[activeIndex];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  if (!currentItem) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-text/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={GALERI_PAGE.viewerAriaLabel}
        className="relative w-full max-w-2xl overflow-hidden rounded-[12px] bg-background shadow-soft"
      >
        <div className="flex items-center justify-between gap-4 border-b border-surface px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-primary sm:text-base">
              {currentItem.caption}
            </p>
            <p className="text-xs text-text-muted">
              {activeIndex + 1} / {items.length}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={GALERI_PAGE.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-surface bg-background text-primary transition-colors hover:bg-surface"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="relative bg-surface/40">
          <GalleryImage
            key={currentItem.full}
            item={currentItem}
            loading="eager"
            variant="lightbox"
          />

          <button
            type="button"
            onClick={onPrev}
            aria-label={GALERI_PAGE.prevLabel}
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/15 bg-background/95 text-primary shadow-soft transition-all hover:bg-surface sm:left-4 sm:h-11 sm:w-11"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label={GALERI_PAGE.nextLabel}
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-primary/15 bg-background/95 text-primary shadow-soft transition-all hover:bg-surface sm:right-4 sm:h-11 sm:w-11"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="border-t border-surface px-4 py-3 sm:px-5">
          <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
            {currentItem.alt}
          </p>
        </div>
      </div>
    </div>
  );
}
