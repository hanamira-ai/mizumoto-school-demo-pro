import { FACILITIES_CONTENT, type FacilityIconKey } from '../data/content';
import {
  BookIcon,
  ClassroomIcon,
  ComputerIcon,
  PrayerRoomIcon,
  ScienceIcon,
  SportsFieldIcon,
} from './Icons';

function FacilityIcon({ icon }: { icon: FacilityIconKey }) {
  switch (icon) {
    case 'scienceLab':
      return <ScienceIcon className="h-5 w-5" />;
    case 'computerLab':
      return <ComputerIcon className="h-5 w-5" />;
    case 'library':
      return <BookIcon className="h-5 w-5" />;
    case 'sportsField':
      return <SportsFieldIcon className="h-5 w-5" />;
    case 'classroom':
      return <ClassroomIcon className="h-5 w-5" />;
    case 'prayerRoom':
      return <PrayerRoomIcon className="h-5 w-5" />;
  }
}

export function FacilitiesSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const HeadingTag = headingAs;
  const ItemHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section
      id="fasilitas"
      className="scroll-mt-[72px] bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <HeadingTag
            tabIndex={headingAs === 'h1' ? -1 : undefined}
            className="text-2xl font-bold tracking-tight text-primary focus:outline-none sm:text-3xl"
          >
            {FACILITIES_CONTENT.heading}
          </HeadingTag>
          <p className="text-base leading-relaxed text-text-muted">
            {FACILITIES_CONTENT.intro}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {FACILITIES_CONTENT.items.map((facility) => (
            <div
              key={facility.id}
              className="flex items-start gap-4 rounded-[12px] border border-primary/10 bg-background p-5 shadow-soft"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-accent text-on-accent">
                <FacilityIcon icon={facility.icon} />
              </div>
              <div className="min-w-0">
                <ItemHeadingTag className="text-base font-bold text-primary">
                  {facility.title}
                </ItemHeadingTag>
                <p className="mt-1 text-sm font-medium leading-relaxed text-text">
                  {facility.description}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {facility.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
