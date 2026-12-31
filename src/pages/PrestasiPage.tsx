import { InfoIcon } from '../components/Icons';
import { PAGE_META, PRESTASI_PAGE } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrestasiPage() {
  usePageMeta(PAGE_META.prestasi);
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {PRESTASI_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {PRESTASI_PAGE.intro}
          </p>
        </div>

        <div
          role="note"
          className="mt-8 flex items-start gap-3 rounded-[12px] border border-primary/20 bg-surface p-4 shadow-soft sm:p-5"
        >
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
            <InfoIcon className="h-4 w-4" />
          </span>
          <p className="text-sm font-medium leading-relaxed text-primary sm:text-base">
            {PRESTASI_PAGE.sampleBanner}
          </p>
        </div>

        <div className="mt-12 space-y-10 border-l-2 border-primary/15 pl-6 sm:pl-8">
          {PRESTASI_PAGE.timeline.map((group) => (
            <div key={group.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-background bg-accent sm:-left-[41px]"
              />
              <h2 className="text-2xl font-extrabold tracking-tight text-primary">
                {group.year}
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {group.items.map((achievement) => (
                  <li
                    key={achievement}
                    className="rounded-[12px] border border-primary/10 bg-surface/60 p-5 shadow-soft"
                  >
                    <p className="text-sm font-semibold leading-relaxed text-text sm:text-base">
                      {achievement}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
