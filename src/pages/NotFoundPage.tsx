import { Link } from 'react-router-dom';
import { NOT_FOUND_CONTENT, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(PAGE_META.notFound);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-xl space-y-5">
          <p className="text-sm font-semibold tracking-wide text-text-muted">
            {NOT_FOUND_CONTENT.code}
          </p>
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {NOT_FOUND_CONTENT.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted">
            {NOT_FOUND_CONTENT.description}
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95"
            >
              {NOT_FOUND_CONTENT.backLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
