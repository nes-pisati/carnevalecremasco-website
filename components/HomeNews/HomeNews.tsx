"use client";

import { NewsGrid } from "@/components/NewsCard/NewsCard";
import { Section } from "@/components/Section/Section";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { routes } from "@/lib/routes";
import { getLatestNews } from "@/lib/wp/news";
import { useWpData } from "@/lib/wp/useWpData";

const HOME_NEWS_COUNT = 3;

const loadLatestNews = () => getLatestNews(HOME_NEWS_COUNT);

export function HomeNews() {
  const news = useWpData(loadLatestNews);
  const articles = news.status === "ready" ? news.data : [];
  if (articles.length === 0) return null;

  return (
    <Section aria-labelledby="news-title">
      <SectionHeader
        titleId="news-title"
        title="Ultime news"
        link={{ href: routes.news, label: "Tutte le news" }}
      />
      <NewsGrid articles={articles} />
    </Section>
  );
}
