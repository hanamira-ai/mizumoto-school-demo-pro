import { Link } from 'react-router-dom';
import type { Article } from '../data/articles';
import { BERITA_PAGE } from '../data/content';
import {
  computeReadingTimeMinutes,
  formatArticleDate,
  getArticleWordCount,
} from '../utils/articles';
import { ArticleCover } from './ArticleCover';

interface ArticleCardProps {
  article: Article;
  headingAs?: 'h2' | 'h3';
}

export function ArticleCard({
  article,
  headingAs = 'h2',
}: ArticleCardProps) {
  const HeadingTag = headingAs;
  const formattedDate = formatArticleDate(article.date);
  const readingMinutes = computeReadingTimeMinutes(getArticleWordCount(article));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-primary/10 bg-surface/50 shadow-soft transition-transform duration-200 hover:-translate-y-1">
      <Link
        to={`/berita/${article.slug}`}
        className="flex h-full flex-col focus:outline-offset-[-2px]"
      >
        <ArticleCover
          category={article.category}
          cover={article.cover}
          variant="card"
        />

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
            <span className="rounded-full border border-primary/15 bg-background px-2.5 py-0.5 font-semibold text-primary">
              {article.category}
            </span>
            <span className="text-text-muted">
              {formattedDate} • {readingMinutes} {BERITA_PAGE.readingTimeSuffix}
            </span>
          </div>

          <HeadingTag className="mt-3.5 text-lg font-bold leading-snug tracking-tight text-primary group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
            {article.title}
          </HeadingTag>

          <p className="mt-2.5 text-sm leading-relaxed text-text">
            {article.excerpt}
          </p>
        </div>
      </Link>
    </article>
  );
}
