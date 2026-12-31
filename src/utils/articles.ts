import type { Article, ArticleFilterCategory } from '../data/articles';

export function getArticleWordCount(article: Article): number {
  return article.body.reduce((total, block) => {
    const words = block.text
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return total + words.length;
  }, 0);
}

export function computeReadingTimeMinutes(
  wordCount: number,
  wordsPerMinute: number = 200,
): number {
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

export function getSortedArticles(articles: ReadonlyArray<Article>): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function filterArticlesByCategory(
  articles: ReadonlyArray<Article>,
  category: ArticleFilterCategory,
): Article[] {
  const sorted = getSortedArticles(articles);
  if (category === 'Semua') {
    return sorted;
  }
  return sorted.filter((article) => article.category === category);
}

export function findArticleBySlug(
  articles: ReadonlyArray<Article>,
  slug?: string,
): Article | undefined {
  if (!slug) {
    return undefined;
  }
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(
  articles: ReadonlyArray<Article>,
  current: Article,
  count: number = 2,
): Article[] {
  const others = getSortedArticles(articles).filter(
    (item) => item.slug !== current.slug,
  );
  const sameCategory = others.filter(
    (item) => item.category === current.category,
  );
  const differentCategory = others.filter(
    (item) => item.category !== current.category,
  );

  return [...sameCategory, ...differentCategory].slice(0, count);
}
