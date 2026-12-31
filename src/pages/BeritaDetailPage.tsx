import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/ArticleCard';
import { ArticleCover } from '../components/ArticleCover';
import { ChevronLeftIcon, WhatsAppIcon } from '../components/Icons';
import { buildWhatsAppUrl } from '../config/site';
import { type Article, ARTICLES } from '../data/articles';
import { BERITA_PAGE, SITE_TEXT } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  computeReadingTimeMinutes,
  findArticleBySlug,
  formatArticleDate,
  getArticleWordCount,
  getRelatedArticles,
} from '../utils/articles';
import { buildArticleJsonLd, buildCanonicalUrl } from '../utils/seo';
import { NotFoundPage } from './NotFoundPage';

function ArticleDetailContent({ article }: { article: Article }) {
  const jsonLd = useMemo(() => buildArticleJsonLd(article), [article]);
  const ogImage = article.cover
    ? buildCanonicalUrl(article.cover.full)
    : undefined;

  usePageMeta({
    pageName: article.title,
    description: article.excerpt,
    path: `/berita/${article.slug}`,
    ogType: 'article',
    ogImage,
    jsonLd,
  });

  const formattedDate = formatArticleDate(article.date);
  const readingMinutes = computeReadingTimeMinutes(getArticleWordCount(article));
  const relatedArticles = getRelatedArticles(ARTICLES, article, 2);
  const waUrl = buildWhatsAppUrl();

  return (
    <>
      <article className="bg-background py-12 md:py-20">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="mx-auto max-w-[65ch]">
            <Link
              to="/berita"
              className="inline-flex items-center gap-1.5 rounded-md text-sm font-semibold text-primary underline-offset-4 transition-colors hover:underline"
            >
              <ChevronLeftIcon className="h-4 w-4 shrink-0" />
              <span>{BERITA_PAGE.backToListLabel}</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <span className="rounded-full border border-primary/15 bg-surface px-3 py-1 text-xs font-semibold text-primary">
                {article.category}
              </span>
              <span className="text-text-muted">
                {formattedDate} • {readingMinutes}{' '}
                {BERITA_PAGE.readingTimeSuffix}
              </span>
            </div>

            <h1
              tabIndex={-1}
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
            >
              {article.title}
            </h1>

            <div className="mt-8 overflow-hidden rounded-[12px] border border-primary/10 shadow-soft">
              <ArticleCover
                category={article.category}
                cover={article.cover}
                variant="banner"
              />
            </div>

            <div className="mt-8 space-y-5 text-base leading-[1.8] text-text [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4">
              {article.body.map((block, index) => {
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={`${article.slug}-h2-${index}`}
                      className="pt-4 text-xl font-bold leading-snug tracking-tight text-primary sm:text-2xl"
                    >
                      {block.text}
                    </h2>
                  );
                }
                return (
                  <p key={`${article.slug}-p-${index}`}>{block.text}</p>
                );
              })}
            </div>

            <div className="mt-12 rounded-[12px] border border-primary/10 bg-surface p-6 shadow-soft sm:p-8">
              <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <p
                    className="text-lg font-bold leading-snug text-primary"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {BERITA_PAGE.ctaHeading}
                  </p>
                  <p className="text-xs leading-relaxed text-text-muted">
                    {SITE_TEXT.demoWaNote}
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={SITE_TEXT.whatsappAriaLabel}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{BERITA_PAGE.ctaButtonLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-surface bg-surface/50 py-16 md:py-20">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            {BERITA_PAGE.relatedHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedArticles.map((related) => (
              <ArticleCard
                key={related.slug}
                article={related}
                headingAs="h3"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function BeritaDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = findArticleBySlug(ARTICLES, slug);

  if (!article) {
    return <NotFoundPage />;
  }

  return <ArticleDetailContent article={article} />;
}
