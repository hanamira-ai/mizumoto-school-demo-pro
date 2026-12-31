import { useState } from 'react';
import { ChevronDownIcon } from '../components/Icons';
import { FAQ_PAGE, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { toggleAccordionId } from '../utils/contentFilters';

export function FaqPage() {
  usePageMeta(PAGE_META.faq);
  const [openIds, setOpenIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    setOpenIds((prev) => toggleAccordionId(prev, id));
  };

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {FAQ_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {FAQ_PAGE.intro}
          </p>
        </div>

        <div className="mt-10 max-w-3xl space-y-3">
          {FAQ_PAGE.items.map((item) => {
            const isOpen = openIds.includes(item.id);
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-[12px] border border-primary/10 bg-surface/50 shadow-soft"
              >
                <h2>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-primary transition-colors hover:bg-surface sm:px-6 sm:py-5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    <span>{item.question}</span>
                    <ChevronDownIcon
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h2>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-primary/10 bg-background px-5 py-4 text-sm leading-relaxed text-text sm:px-6 sm:py-5 sm:text-base"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
