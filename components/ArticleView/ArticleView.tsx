"use client";

import { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { ArticleBody } from "@/components/ArticleBody/ArticleBody";
import { ArticleHead } from "@/components/ArticleHead/ArticleHead";
import { Button } from "@/components/Button/Button";
import { Container } from "@/components/Container/Container";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import { JsonLd } from "@/components/JsonLd/JsonLd";
import { NewsGrid } from "@/components/NewsCard/NewsCard";
import { Section } from "@/components/Section/Section";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { ShareBar } from "@/components/ShareBar/ShareBar";
import { WpError, WpLoading } from "@/components/WpStatus/WpStatus";
import { NEWS_ARTICLE_PARAM, routes } from "@/lib/routes";
import { SITE_NAME } from "@/lib/seo";
import { newsArticleJsonLd } from "@/lib/structuredData";
import { getNewsArticle, getOtherNews } from "@/lib/wp/news";
import { getSiteSettings } from "@/lib/wp/site";
import { useWpData } from "@/lib/wp/useWpData";
import styles from "./ArticleView.module.css";

const OTHER_NEWS_COUNT = 3;
const ARTICLE_TITLE_ID = "articolo-titolo";

function ArticleNotFound() {
  return (
    <Container className={styles.status}>
      <EmptyState
        title="Articolo non trovato"
        text="L’articolo che cerchi non esiste o è stato rimosso."
        action={<Button href={routes.news}>Vai a tutte le news</Button>}
      />
    </Container>
  );
}

function ArticleContent({ slug }: { slug: string }) {
  const loadArticlePage = useCallback(
    () =>
      Promise.all([getNewsArticle(slug), getOtherNews(slug, OTHER_NEWS_COUNT), getSiteSettings()]),
    [slug],
  );
  const page = useWpData(loadArticlePage);

  if (page.status === "loading") {
    return (
      <Container>
        <WpLoading label="Caricamento dell’articolo…" />
      </Container>
    );
  }
  if (page.status === "error") {
    return (
      <Container className={styles.status}>
        <WpError />
      </Container>
    );
  }

  const [article, otherNews, site] = page.data;
  if (!article) return <ArticleNotFound />;

  return (
    <>
      <title>{`${article.title} · ${SITE_NAME}`}</title>
      {article.excerpt && <meta name="description" content={article.excerpt} />}
      <JsonLd data={newsArticleJsonLd(article, site)} />
      <article
        aria-labelledby={ARTICLE_TITLE_ID}
        className={otherNews.length === 0 ? styles.lastSection : undefined}
      >
        <ArticleHead article={article} titleId={ARTICLE_TITLE_ID} />
        <ArticleBody blocks={article.body} share={<ShareBar title={article.title} />} />
      </article>

      {otherNews.length > 0 && (
        <Section end aria-labelledby="altre-news-title">
          <SectionHeader
            titleId="altre-news-title"
            title="Altre news"
            link={{ href: routes.news, label: "Tutte le news" }}
          />
          <NewsGrid articles={otherNews} />
        </Section>
      )}
    </>
  );
}

export function ArticleView() {
  const slug = useSearchParams().get(NEWS_ARTICLE_PARAM);
  if (!slug) return <ArticleNotFound />;
  return <ArticleContent key={slug} slug={slug} />;
}
