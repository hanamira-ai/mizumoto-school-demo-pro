import { Link } from 'react-router-dom';
import { PROGRAMS_CONTENT, type ProgramIconKey } from '../data/content';
import {
  ArrowRightIcon,
  EntrepreneurshipIcon,
  LanguageIcon,
  ScienceIcon,
} from './Icons';

function ProgramIcon({ icon }: { icon: ProgramIconKey }) {
  switch (icon) {
    case 'science':
      return <ScienceIcon className="h-6 w-6" />;
    case 'language':
      return <LanguageIcon className="h-6 w-6" />;
    case 'entrepreneurship':
      return <EntrepreneurshipIcon className="h-6 w-6" />;
  }
}

export function ProgramsSection({
  headingAs = 'h2',
  showDetails = true,
  teaserLinkTo,
}: {
  headingAs?: 'h1' | 'h2';
  showDetails?: boolean;
  teaserLinkTo?: string;
}) {
  const HeadingTag = headingAs;
  const CardHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id="program"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <HeadingTag
              tabIndex={headingAs === 'h1' ? -1 : undefined}
              className="text-2xl font-bold tracking-tight text-primary focus:outline-none sm:text-3xl"
            >
              {PROGRAMS_CONTENT.heading}
            </HeadingTag>
            <p className="text-base leading-relaxed text-text-muted">
              {PROGRAMS_CONTENT.intro}
            </p>
          </div>

          {teaserLinkTo && (
            <Link
              to={teaserLinkTo}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/25 bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/50 sm:self-auto"
            >
              <span>{PROGRAMS_CONTENT.teaserCta}</span>
              <ArrowRightIcon className="h-4 w-4 shrink-0" />
            </Link>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROGRAMS_CONTENT.items.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col rounded-[12px] border border-surface bg-surface/50 p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1 sm:p-7"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-primary text-on-primary">
                <ProgramIcon icon={program.icon} />
              </div>
              <CardHeadingTag className="mt-5 text-lg font-bold tracking-tight text-primary sm:text-xl">
                {program.title}
              </CardHeadingTag>
              <p
                className={`mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base ${
                  showDetails ? 'md:min-h-[4.875rem]' : ''
                }`}
              >
                {program.description}
              </p>

              {showDetails && program.details.length > 0 && (
                <div className="mt-6 border-t border-primary/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    {PROGRAMS_CONTENT.detailsLabel}
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {program.details.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
