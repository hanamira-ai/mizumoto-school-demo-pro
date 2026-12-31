import { buildWhatsAppUrl } from '../config/site';
import { BERANDA_CTA, SITE_TEXT } from '../data/content';
import { WhatsAppIcon } from './Icons';

export function ClosingCtaSection() {
  const waUrl = buildWhatsAppUrl();

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-[12px] border border-primary/10 bg-surface p-8 shadow-soft md:flex-row md:items-center md:p-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-primary sm:text-3xl">
              {BERANDA_CTA.heading}
            </h2>
            <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
              {SITE_TEXT.demoWaNote}
            </p>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={SITE_TEXT.whatsappAriaLabel}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 sm:text-base"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>{BERANDA_CTA.buttonLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
