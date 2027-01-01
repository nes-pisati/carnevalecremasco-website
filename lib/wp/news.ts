import { fetchAll, memoize } from "./client";
import { toArticle, type WpPost } from "./newsMapper";
import type { NewsArticle, NewsSummary, PartialDate } from "./types";

export { newsTagLabels, newsTags } from "./newsTags";

function dateSortKey(date: PartialDate | null): number {
  if (!date) return Number.NEGATIVE_INFINITY;
  return date.year * 10000 + date.month * 100 + (date.day ?? 0);
}

const loadNews = memoize(async () =>
  (await fetchAll<WpPost>("posts"))
    .map(toArticle)
    .sort((a, b) => dateSortKey(b.date) - dateSortKey(a.date)),
);

export async function getNews(): Promise<NewsArticle[]> {
  return [...(await loadNews())];
}

function toSummary(article: NewsArticle): NewsSummary {
  const summary: Partial<NewsArticle> = { ...article };
  delete summary.body;
  return summary as NewsSummary;
}

export async function getNewsSummaries(): Promise<NewsSummary[]> {
  return (await loadNews()).map(toSummary);
}

export async function getLatestNews(count: number): Promise<NewsArticle[]> {
  return (await loadNews()).slice(0, count);
}

export async function getNewsArticle(slug: string): Promise<NewsArticle | null> {
  return (await loadNews()).find((article) => article.slug === slug) ?? null;
}

export async function getNewsSlugs(): Promise<string[]> {
  return (await loadNews()).map((article) => article.slug);
}

export async function getOtherNews(slug: string, count: number): Promise<NewsArticle[]> {
  return (await loadNews()).filter((article) => article.slug !== slug).slice(0, count);
}
