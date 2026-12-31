import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

interface PortraitLightboxProps {
  src: string;
  alt: string;
  name: string;
  role: string;
  dialogAriaLabel: string;
  closeLabel: string;
  onClose: () => void;
}

export function PortraitLightbox({
  src,
  alt,
  name,
  role,
  dialogAriaLabel,
  closeLabel,
  onClose,
}: PortraitLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-text/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={dialogAriaLabel}
        className="relative flex w-full max-w-[440px] flex-col items-center"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="mb-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center self-end rounded-full border border-on-primary/25 bg-background/95 text-primary shadow-soft transition-all hover:bg-surface"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="w-full overflow-hidden rounded-[12px] border border-on-primary/20 bg-surface shadow-soft">
          <img
            src={src}
            alt={alt}
            width={400}
            height={400}
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="aspect-square w-full object-cover object-top"
          />
        </div>

        <div className="mt-4 text-center">
          <p
            className="text-lg font-extrabold tracking-tight text-on-primary"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {name}
          </p>
          <p className="mt-0.5 text-sm font-medium text-on-primary/85">{role}</p>
          <p className="mt-2 text-xs leading-relaxed text-on-primary/75">{alt}</p>
        </div>
      </div>
    </div>
  );
}
