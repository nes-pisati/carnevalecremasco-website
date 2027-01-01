import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleView } from "@/components/ArticleView/ArticleView";
import { Container } from "@/components/Container/Container";
import { WpLoading } from "@/components/WpStatus/WpStatus";
import { newsArticlePath } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "News",
  description: "Notizie, eventi e progetti del Carnevale Cremasco durante tutto l’anno.",
  path: newsArticlePath,
});

export default function NewsArticlePage() {
  return (
    <Suspense
      fallback={
        <Container>
          <WpLoading label="Caricamento dell’articolo…" />
        </Container>
      }
    >
      <ArticleView />
    </Suspense>
  );
}
