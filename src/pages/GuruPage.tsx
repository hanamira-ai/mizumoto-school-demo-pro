import { StaffAvatar } from '../components/StaffAvatar';
import { GURU_PAGE, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function GuruPage() {
  usePageMeta(PAGE_META.guru);
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {GURU_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {GURU_PAGE.intro}
          </p>
          <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
            {GURU_PAGE.fictionalNote}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {GURU_PAGE.items.map((person) => (
            <article
              key={person.id}
              className="flex flex-col rounded-[12px] border border-primary/10 bg-surface/60 p-6 shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-4">
                <StaffAvatar
                  src={person.photo}
                  alt={person.photoAlt}
                  initials={person.initials}
                  tone={person.avatarTone}
                  sizeClassName="h-16 w-16"
                  dimension={64}
                  textSizeClassName="text-lg"
                />
                <div className="min-w-0">
                  <h2 className="text-base font-bold leading-snug text-primary">
                    {person.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-text-muted">
                    {person.role}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-text">
                {person.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
