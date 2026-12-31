import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/site';
import { ARTICLES } from '../data/articles';
import {
  CONTACT_CONTENT,
  REGISTRATION_CONTENT,
  SITE_TEXT,
} from '../data/content';
import { findArticleBySlug } from '../utils/articles';
import {
  buildVisitAppointmentMessage,
  formatChecklistProgress,
  toggleChecklistItem,
  validateVisitForm,
  type VisitFormErrors,
  type VisitFormValues,
} from '../utils/registration';
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  WhatsAppIcon,
} from './Icons';

const INITIAL_VISIT_VALUES: VisitFormValues = {
  guardianName: '',
  day: '',
  time: '',
  note: '',
};

const DISPLAY_WHATSAPP_NUMBER = `+${WHATSAPP_NUMBER}`;

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback for restricted iframes.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return succeeded;
  } catch {
    return false;
  }
}

export function RegistrationSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const HeadingTag = headingAs;
  const StepHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';

  // Checklist state lives strictly in memory (no localStorage or cookies).
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  const [values, setValues] = useState<VisitFormValues>(INITIAL_VISIT_VALUES);
  const [errors, setErrors] = useState<VisitFormErrors>({});
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const checklistItems = REGISTRATION_CONTENT.checklist.items;
  const totalItems = checklistItems.length;
  const checkedCount = checkedItems.length;
  const allReady = checkedCount === totalItems;
  const progressPercent = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  const { visitForm, helpfulLinks } = REGISTRATION_CONTENT;

  const handleFieldChange = (field: keyof VisitFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (fallbackUrl) {
      setFallbackUrl(null);
      setCopied(false);
      setCopyFailed(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateVisitForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFallbackUrl(null);
      setCopied(false);
      setCopyFailed(false);
      return;
    }

    const message = buildVisitAppointmentMessage(values);
    const targetUrl = buildWhatsAppUrl(message);

    const openedWindow = window.open(targetUrl, '_blank');
    if (openedWindow) {
      openedWindow.opener = null;
      setFallbackUrl(null);
    } else {
      setFallbackUrl(targetUrl);
      setCopied(false);
      setCopyFailed(false);
    }
  };

  const handleCopyNumber = async () => {
    const ok = await copyText(DISPLAY_WHATSAPP_NUMBER);
    setCopied(ok);
    setCopyFailed(!ok);
  };

  return (
    <section
      id="pendaftaran"
      className="scroll-mt-[72px] bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <HeadingTag
            tabIndex={headingAs === 'h1' ? -1 : undefined}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {REGISTRATION_CONTENT.heading}
          </HeadingTag>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {REGISTRATION_CONTENT.intro}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4 md:gap-5">
          {REGISTRATION_CONTENT.steps.map((step, index) => {
            const isLast = index === REGISTRATION_CONTENT.steps.length - 1;
            return (
              <li
                key={step.number}
                className="relative flex flex-row items-start gap-4 md:flex-col md:gap-0"
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-12 -bottom-6 w-px bg-primary/20 md:hidden"
                  />
                )}

                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:left-12 md:right-[-1.25rem] md:top-5 md:block md:h-px md:bg-primary/20"
                  />
                )}

                <span
                  className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-on-primary shadow-soft"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {step.number}
                </span>

                <div className="min-w-0 flex-1 pb-2 md:mt-5 md:pb-0">
                  <StepHeadingTag className="text-base font-bold text-primary sm:text-lg">
                    {step.title}
                  </StepHeadingTag>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <StepHeadingTag className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
                {REGISTRATION_CONTENT.checklist.heading}
              </StepHeadingTag>
              <p
                role="status"
                aria-live="polite"
                className="text-sm font-semibold text-primary"
              >
                {formatChecklistProgress(checkedCount, totalItems)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCheckedItems([])}
              disabled={checkedCount === 0}
              className="self-start rounded-full border border-primary/25 bg-background px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-background/80 disabled:pointer-events-none disabled:opacity-50 sm:self-auto sm:text-sm"
            >
              {REGISTRATION_CONTENT.checklist.resetLabel}
            </button>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-2 w-full overflow-hidden rounded-full bg-background/80"
          >
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {checklistItems.map((item, index) => {
              const checkboxId = `checklist-item-${index}`;
              const isChecked = checkedItems.includes(item);
              return (
                <li key={item}>
                  <label
                    htmlFor={checkboxId}
                    className={`flex cursor-pointer items-center gap-3.5 rounded-[12px] border px-4 py-3.5 transition-colors ${
                      isChecked
                        ? 'border-accent bg-background shadow-soft'
                        : 'border-primary/10 bg-background hover:border-primary/30'
                    }`}
                  >
                    <input
                      id={checkboxId}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() =>
                        setCheckedItems((prev) => toggleChecklistItem(prev, item))
                      }
                      className="h-5 w-5 shrink-0 cursor-pointer rounded accent-primary"
                    />
                    <span
                      className={`text-sm font-medium sm:text-base ${
                        isChecked ? 'text-primary' : 'text-text'
                      }`}
                    >
                      {item}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          {allReady && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 flex items-start gap-3 rounded-[12px] border border-accent/40 bg-background px-4 py-3.5"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm font-semibold leading-relaxed text-primary">
                {REGISTRATION_CONTENT.checklist.allReadyMessage}
              </p>
            </div>
          )}

          <div className="mt-6 space-y-1.5 border-t border-primary/10 pt-5">
            <p className="text-sm font-medium leading-relaxed text-primary">
              {REGISTRATION_CONTENT.checklist.note}
            </p>
            <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
              {REGISTRATION_CONTENT.checklist.disclaimer}
            </p>
            <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
              {REGISTRATION_CONTENT.checklist.adminInfo}
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-[12px] border border-primary/10 bg-surface/50 p-6 shadow-soft sm:p-8">
          <div className="max-w-2xl space-y-2">
            <StepHeadingTag className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
              {visitForm.heading}
            </StepHeadingTag>
            <p className="text-sm leading-relaxed text-text-muted sm:text-base">
              {visitForm.intro}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-6 max-w-2xl space-y-5"
          >
            <div>
              <label
                htmlFor="visit-guardian-name"
                className="mb-1.5 block text-sm font-semibold text-text"
              >
                {visitForm.fields.guardianName.label}{' '}
                <span aria-hidden="true" className="text-error">
                  *
                </span>
              </label>
              <input
                id="visit-guardian-name"
                name="guardianName"
                type="text"
                autoComplete="name"
                required
                value={values.guardianName}
                onChange={(e) => handleFieldChange('guardianName', e.target.value)}
                placeholder={visitForm.fields.guardianName.placeholder}
                aria-invalid={Boolean(errors.guardianName)}
                aria-describedby={
                  errors.guardianName ? 'visit-guardian-name-error' : undefined
                }
                className={`w-full rounded-[12px] border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/70 transition-colors ${
                  errors.guardianName
                    ? 'border-error'
                    : 'border-primary/20 hover:border-primary/40'
                }`}
              />
              {errors.guardianName && (
                <p
                  id="visit-guardian-name-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                >
                  <AlertCircleIcon className="h-4 w-4 shrink-0" />
                  <span>{errors.guardianName}</span>
                </p>
              )}
            </div>

            <div>
              <p
                id="visit-day-label"
                className="mb-2 block text-sm font-semibold text-text"
              >
                {visitForm.fields.day.label}{' '}
                <span aria-hidden="true" className="text-error">
                  *
                </span>
              </p>
              <div
                role="group"
                aria-labelledby="visit-day-label"
                aria-describedby={errors.day ? 'visit-day-error' : undefined}
                className="flex flex-wrap gap-2.5"
              >
                {visitForm.days.map((day) => {
                  const isSelected = values.day === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleFieldChange('day', day)}
                      className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                        isSelected
                          ? 'bg-accent text-on-accent shadow-soft'
                          : errors.day
                            ? 'border border-error bg-background text-primary hover:bg-surface'
                            : 'border border-primary/20 bg-background text-primary hover:bg-surface'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              {errors.day && (
                <p
                  id="visit-day-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                >
                  <AlertCircleIcon className="h-4 w-4 shrink-0" />
                  <span>{errors.day}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="visit-time"
                className="mb-1.5 block text-sm font-semibold text-text"
              >
                {visitForm.fields.time.label}{' '}
                <span aria-hidden="true" className="text-error">
                  *
                </span>
              </label>
              <select
                id="visit-time"
                name="time"
                required
                value={values.time}
                onChange={(e) => handleFieldChange('time', e.target.value)}
                aria-invalid={Boolean(errors.time)}
                aria-describedby={errors.time ? 'visit-time-error' : undefined}
                className={`w-full rounded-[12px] border bg-background px-4 py-3 text-sm text-text transition-colors sm:max-w-[260px] ${
                  errors.time
                    ? 'border-error'
                    : 'border-primary/20 hover:border-primary/40'
                }`}
              >
                <option value="">{visitForm.fields.time.placeholder}</option>
                {visitForm.times.map((time) => (
                  <option key={time} value={time}>
                    {time} WIB
                  </option>
                ))}
              </select>
              {errors.time && (
                <p
                  id="visit-time-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                >
                  <AlertCircleIcon className="h-4 w-4 shrink-0" />
                  <span>{errors.time}</span>
                </p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-3">
                <label
                  htmlFor="visit-note"
                  className="block text-sm font-semibold text-text"
                >
                  {visitForm.fields.note.label}
                </label>
                <span className="text-xs text-text-muted">
                  {values.note.length} / {visitForm.maxNoteLength}
                </span>
              </div>
              <textarea
                id="visit-note"
                name="note"
                rows={3}
                maxLength={visitForm.maxNoteLength}
                value={values.note}
                onChange={(e) => handleFieldChange('note', e.target.value)}
                placeholder={visitForm.fields.note.placeholder}
                aria-invalid={Boolean(errors.note)}
                aria-describedby={errors.note ? 'visit-note-error' : undefined}
                className={`w-full resize-y rounded-[12px] border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/70 transition-colors ${
                  errors.note
                    ? 'border-error'
                    : 'border-primary/20 hover:border-primary/40'
                }`}
              />
              {errors.note && (
                <p
                  id="visit-note-error"
                  role="alert"
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                >
                  <AlertCircleIcon className="h-4 w-4 shrink-0" />
                  <span>{errors.note}</span>
                </p>
              )}
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{visitForm.submitLabel}</span>
              </button>

              {fallbackUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-3 rounded-[12px] border border-primary/20 bg-surface p-4"
                >
                  <p className="text-xs leading-relaxed text-text sm:text-sm">
                    {CONTACT_CONTENT.fallback.notice}
                  </p>
                  <p className="font-semibold tracking-wide text-primary">
                    {DISPLAY_WHATSAPP_NUMBER}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/25 bg-background px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-background/80 sm:text-sm"
                    >
                      {copied ? (
                        <CheckIcon className="h-4 w-4 shrink-0" />
                      ) : (
                        <CopyIcon className="h-4 w-4 shrink-0" />
                      )}
                      <span>
                        {copied
                          ? CONTACT_CONTENT.fallback.copiedLabel
                          : CONTACT_CONTENT.fallback.copyLabel}
                      </span>
                    </button>

                    <a
                      href={fallbackUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-on-accent transition-all hover:brightness-95 sm:text-sm"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>{CONTACT_CONTENT.fallback.openLinkLabel}</span>
                    </a>
                  </div>
                  {copyFailed && (
                    <p className="flex items-center gap-1.5 text-xs font-medium text-error">
                      <AlertCircleIcon className="h-4 w-4 shrink-0" />
                      <span>{CONTACT_CONTENT.fallback.copyError}</span>
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-1">
                <p className="text-xs font-medium leading-relaxed text-text sm:text-sm">
                  {visitForm.validityNote}
                </p>
                <p className="text-xs leading-relaxed text-text-muted">
                  {SITE_TEXT.demoWaNote}
                </p>
              </div>
            </div>
          </form>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {helpfulLinks.items.map((item) => {
            const targetPath =
              'preferredArticleSlug' in item
                ? findArticleBySlug(ARTICLES, item.preferredArticleSlug)
                  ? `/berita/${item.preferredArticleSlug}`
                  : item.fallbackTo
                : item.to;

            return (
              <Link
                key={item.id}
                to={targetPath}
                className="group flex h-full flex-col justify-between gap-4 rounded-[12px] border border-primary/10 bg-surface/60 p-6 shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-2">
                  <StepHeadingTag className="text-lg font-bold tracking-tight text-primary group-hover:underline group-hover:underline-offset-4">
                    {item.title}
                  </StepHeadingTag>
                  <p className="text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <span>{helpfulLinks.openLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
