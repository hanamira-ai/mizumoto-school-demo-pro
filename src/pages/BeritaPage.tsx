import { useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import {
  ARTICLE_CATEGORIES,
  ARTICLES,
  type ArticleFilterCategory,
} from '../data/articles';
import { BERITA_PAGE, PAGE_META } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { filterArticlesByCategory } from '../utils/articles';

export function BeritaPage() {
  usePageMeta(PAGE_META.berita);
  const [selectedCategory, setSelectedCategory] =
    useState<ArticleFilterCategory>('Semua');

  const visibleArticles = filterArticlesByCategory(ARTICLES, selectedCategory);

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="max-w-2xl space-y-3">
          <h1
            tabIndex={-1}
            className="text-3xl font-extrabold leading-tight tracking-tight text-primary focus:outline-none sm:text-4xl"
          >
            {BERITA_PAGE.title}
          </h1>
          <p className="text-base leading-relaxed text-text-muted sm:text-lg">
            {BERITA_PAGE.intro}
          </p>
          <p className="text-xs leading-relaxed text-text-muted sm:text-sm">
            {BERITA_PAGE.fictionalNote}
          </p>
        </div>

        <div
          role="group"
          aria-label={BERITA_PAGE.filterAriaLabel}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {ARTICLE_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-accent text-on-accent shadow-soft'
                    : 'border border-primary/20 bg-background text-primary hover:bg-surface'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} headingAs="h2" />
          ))}
        </div>
      </div>
    </section>
  );
}
