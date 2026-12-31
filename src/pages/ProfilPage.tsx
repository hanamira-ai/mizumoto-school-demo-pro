import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon, ExpandIcon } from '../components/Icons';
import { PortraitLightbox } from '../components/PortraitLightbox';
import { ABOUT_CONTENT, PAGE_META, PROFIL_PAGE } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProfilPage() {
  usePageMeta(PAGE_META.profil);
  const welcome = PROFIL_PAGE.principalWelcome;
  const [hasPortraitError, setHasPortraitError] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setHasPortraitError(false);
  }, [welcome.photo]);

  const handleCloseLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPortrait = Boolean(welcome.photo) && !hasPortraitError;

  return (
    <>
      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h1
              tabIndex={-1}
              className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
            >
              {PROFIL_PAGE.title}
            </h1>
            <p className="text-base leading-relaxed text-text-muted sm:text-lg">
              {PROFIL_PAGE.intro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
                {PROFIL_PAGE.historyHeading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-text sm:text-lg">
                {PROFIL_PAGE.history}
              </p>
            </div>

            <div className="rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft lg:col-span-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                {ABOUT_CONTENT.visionLabel}
              </h2>
              <p className="mt-2.5 text-base font-medium leading-relaxed text-primary sm:text-lg">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="rounded-[12px] border border-primary/10 bg-background p-6 shadow-soft sm:p-8 md:p-10">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {welcome.heading}
              </h2>
              <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
                {welcome.fictionalNote}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
              <div className="flex w-full shrink-0 flex-col items-center text-center md:w-[260px] md:items-start md:text-left">
                {showPortrait ? (
                  <button
                    ref={triggerRef}
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label={welcome.expandPhotoAriaLabel}
                    className="group relative block aspect-square w-full max-w-[260px] cursor-pointer overflow-hidden rounded-[12px] border-2 border-primary/15 bg-surface shadow-soft ring-4 ring-surface transition-all hover:-translate-y-0.5 hover:border-primary/35 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <img
                      src={welcome.photo}
                      alt={welcome.photoAlt}
                      width={400}
                      height={400}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setHasPortraitError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary/15 bg-background/95 text-primary shadow-soft transition-transform duration-200 group-hover:scale-105"
                    >
                      <ExpandIcon className="h-4 w-4" />
                    </span>
                  </button>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-square w-full max-w-[260px] items-center justify-center rounded-[12px] border-2 border-primary/15 bg-primary text-5xl font-extrabold tracking-tight text-on-primary shadow-soft ring-4 ring-surface"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {welcome.initials}
                  </div>
                )}

                <div className="mt-4 w-full max-w-[260px] space-y-1">
                  <p
                    className="text-lg font-extrabold leading-snug text-primary"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {welcome.name}
                  </p>
                  <p className="text-sm font-medium text-text-muted">
                    {welcome.role}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mx-auto mt-2.5 block h-1 w-10 rounded-full bg-accent md:mx-0"
                  />
                  {showPortrait && (
                    <button
                      type="button"
                      onClick={() => setIsLightboxOpen(true)}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md text-xs font-semibold text-primary underline-offset-4 transition-colors hover:underline"
                    >
                      <ExpandIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>{welcome.expandPhotoLabel}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="max-w-2xl space-y-4 md:pt-1">
                {welcome.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-text sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {isLightboxOpen && showPortrait && welcome.photo && (
        <PortraitLightbox
          src={welcome.photo}
          alt={welcome.photoAlt}
          name={welcome.name}
          role={welcome.role}
          dialogAriaLabel={welcome.viewerAriaLabel}
          closeLabel={welcome.closeViewerLabel}
          onClose={handleCloseLightbox}
        />
      )}

      <section className="bg-background py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {PROFIL_PAGE.missionHeading}
            </h2>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {PROFIL_PAGE.mission.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft"
              >
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-text sm:text-base">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {PROFIL_PAGE.valuesHeading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PROFIL_PAGE.values.map((value) => (
              <div
                key={value.title}
                className="rounded-[12px] border border-primary/10 bg-background p-6 shadow-soft"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block h-1 w-8 rounded-full bg-accent"
                />
                <h3 className="text-lg font-bold tracking-tight text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
