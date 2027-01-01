"use client";

import { WpError, WpLoading } from "@/components/WpStatus/WpStatus";
import { getNewsSummaries } from "@/lib/wp/news";
import { useWpData } from "@/lib/wp/useWpData";
import { NewsList } from "./NewsList";

export function NewsFeed({ pageSize }: { pageSize: number }) {
  const news = useWpData(getNewsSummaries);
  if (news.status === "loading") return <WpLoading label="Caricamento delle news…" />;
  if (news.status === "error") return <WpError />;
  return <NewsList articles={news.data} pageSize={pageSize} />;
}
