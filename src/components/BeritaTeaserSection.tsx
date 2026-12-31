import { Link } from 'react-router-dom';
import { ARTICLES } from '../data/articles';
import { BERANDA_BERITA_TEASER } from '../data/content';
import { getSortedArticles } from '../utils/articles';
import { ArticleCard } from './ArticleCard';
import { ArrowRightIcon } from './Icons';

export function BeritaTeaserSection() {
  const latestArticles = getSortedArticles(ARTICLES).slice(0, 3);

  return (
    <section className="border-b border-surface bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
              {BERANDA_BERITA_TEASER.heading}
            </h2>
            <p className="text-base leading-relaxed text-text-muted">
              {BERANDA_BERITA_TEASER.intro}
            </p>
          </div>

          <Link
            to="/berita"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/25 bg-background px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/50 sm:self-auto"
          >
            <span>{BERANDA_BERITA_TEASER.cta}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} headingAs="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
