import { type FormEvent, useState } from 'react';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  MAPS_EMBED_URL,
  WHATSAPP_NUMBER,
} from '../config/site';
import { CONTACT_CONTENT, SITE_TEXT } from '../data/content';
import {
  AlertCircleIcon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  WhatsAppIcon,
} from './Icons';

interface FormValues {
  name: string;
  whatsapp: string;
  message: string;
}

interface FormErrors {
  name?: string;
  whatsapp?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  whatsapp: '',
  message: '',
};

const DISPLAY_WHATSAPP_NUMBER = `+${WHATSAPP_NUMBER}`;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = CONTACT_CONTENT.fields.name.requiredError;
  }

  const rawPhone = values.whatsapp.trim();
  const digitsOnly = rawPhone.replace(/\D/g, '');
  if (!rawPhone) {
    errors.whatsapp = CONTACT_CONTENT.fields.whatsapp.requiredError;
  } else if (digitsOnly.length < 8) {
    errors.whatsapp = CONTACT_CONTENT.fields.whatsapp.invalidError;
  }

  if (!values.message.trim()) {
    errors.message = CONTACT_CONTENT.fields.message.requiredError;
  }

  return errors;
}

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

export function ContactSection({
  headingAs = 'h2',
}: {
  headingAs?: 'h1' | 'h2';
}) {
  const HeadingTag = headingAs;
  const SubHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const waUrl = buildWhatsAppUrl();
  const embedUrl = MAPS_EMBED_URL.trim();

  const handleChange = (field: keyof FormValues, value: string) => {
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
    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFallbackUrl(null);
      setCopied(false);
      setCopyFailed(false);
      return;
    }

    const composedMessage = buildContactWhatsAppMessage(
      values.name,
      values.whatsapp,
      values.message,
    );
    const targetUrl = buildWhatsAppUrl(composedMessage);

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
      id="kontak"
      className="scroll-mt-[72px] bg-surface py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <HeadingTag
                tabIndex={headingAs === 'h1' ? -1 : undefined}
                className="text-2xl font-bold tracking-tight text-primary focus:outline-none sm:text-3xl"
              >
                {CONTACT_CONTENT.heading}
              </HeadingTag>
              <p className="text-base leading-relaxed text-text-muted">
                {CONTACT_CONTENT.intro}
              </p>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-background text-primary shadow-soft">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <SubHeadingTag className="text-sm font-bold text-primary">
                    {CONTACT_CONTENT.addressLabel}
                  </SubHeadingTag>
                  <p className="mt-1 text-sm leading-relaxed text-text">
                    {CONTACT_CONTENT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-background text-primary shadow-soft">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <SubHeadingTag className="text-sm font-bold text-primary">
                    {CONTACT_CONTENT.hoursLabel}
                  </SubHeadingTag>
                  <p className="mt-1 text-sm leading-relaxed text-text">
                    {CONTACT_CONTENT.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-background text-primary shadow-soft">
                  <MailIcon className="h-5 w-5" />
                </span>
                <div>
                  <SubHeadingTag className="text-sm font-bold text-primary">
                    {CONTACT_CONTENT.emailLabel}
                  </SubHeadingTag>
                  <p className="mt-1 text-sm leading-relaxed text-text">
                    {CONTACT_CONTENT.emailLine}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                    {CONTACT_CONTENT.emailNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SITE_TEXT.whatsappAriaLabel}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{CONTACT_CONTENT.whatsappCta}</span>
              </a>
              <p className="text-xs leading-relaxed text-text-muted">
                {SITE_TEXT.demoWaNote}
              </p>
            </div>
          </div>

          <div className="rounded-[12px] border border-primary/10 bg-background p-6 shadow-soft sm:p-8 lg:col-span-7">
            <SubHeadingTag className="text-lg font-bold text-primary sm:text-xl">
              {CONTACT_CONTENT.formTitle}
            </SubHeadingTag>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-sm font-semibold text-text"
                >
                  {CONTACT_CONTENT.fields.name.label}{' '}
                  <span aria-hidden="true" className="text-error">
                    *
                  </span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  placeholder={CONTACT_CONTENT.fields.name.placeholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full rounded-[12px] border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/70 transition-colors ${
                    errors.name
                      ? 'border-error'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                  >
                    <AlertCircleIcon className="h-4 w-4 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-whatsapp"
                  className="mb-1.5 block text-sm font-semibold text-text"
                >
                  {CONTACT_CONTENT.fields.whatsapp.label}{' '}
                  <span aria-hidden="true" className="text-error">
                    *
                  </span>
                </label>
                <input
                  id="contact-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={values.whatsapp}
                  onChange={(e) => handleChange('whatsapp', e.target.value)}
                  placeholder={CONTACT_CONTENT.fields.whatsapp.placeholder}
                  aria-invalid={Boolean(errors.whatsapp)}
                  aria-describedby={
                    errors.whatsapp ? 'contact-whatsapp-error' : undefined
                  }
                  className={`w-full rounded-[12px] border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/70 transition-colors ${
                    errors.whatsapp
                      ? 'border-error'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                />
                {errors.whatsapp && (
                  <p
                    id="contact-whatsapp-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                  >
                    <AlertCircleIcon className="h-4 w-4 shrink-0" />
                    <span>{errors.whatsapp}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-text"
                >
                  {CONTACT_CONTENT.fields.message.label}{' '}
                  <span aria-hidden="true" className="text-error">
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={CONTACT_CONTENT.fields.message.placeholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'contact-message-error' : undefined
                  }
                  className={`w-full resize-y rounded-[12px] border bg-background px-4 py-3 text-sm text-text placeholder:text-text-muted/70 transition-colors ${
                    errors.message
                      ? 'border-error'
                      : 'border-primary/20 hover:border-primary/40'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                  >
                    <AlertCircleIcon className="h-4 w-4 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="space-y-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 sm:w-auto"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{CONTACT_CONTENT.submitLabel}</span>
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

                <p className="text-xs leading-relaxed text-text-muted">
                  {SITE_TEXT.demoWaNote}
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 space-y-4">
          <SubHeadingTag className="text-xl font-bold tracking-tight text-primary sm:text-2xl">
            {CONTACT_CONTENT.map.heading}
          </SubHeadingTag>

          <div className="overflow-hidden rounded-[12px] border border-primary/10 bg-background shadow-soft">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={CONTACT_CONTENT.map.iframeTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[320px] w-full border-0 md:h-[400px]"
              />
            ) : (
              <div className="flex h-[320px] w-full flex-col items-center justify-center gap-3 px-6 text-center md:h-[400px]">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-primary">
                  <MapPinIcon className="h-6 w-6" />
                </span>
                <p className="text-base font-bold text-primary">
                  {CONTACT_CONTENT.map.placeholderText}
                </p>
                <p className="max-w-md text-sm leading-relaxed text-text-muted">
                  {CONTACT_CONTENT.map.placeholderHint}
                </p>
              </div>
            )}
          </div>

          <div>
            <a
              href={CONTACT_CONTENT.map.openMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background px-5 py-2.5 text-sm font-semibold text-primary shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary/50"
            >
              <span>{CONTACT_CONTENT.map.openMapsLabel}</span>
              <ExternalLinkIcon className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
