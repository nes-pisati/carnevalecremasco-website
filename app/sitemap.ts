import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/seo";

const pagePaths = [
  routes.home,
  routes.programma,
  routes.informazioni,
  routes.convenzioni,
  routes.storia,
  routes.foto,
  routes.news,
  routes.contatti,
  routes.privacy,
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.map((path) => ({ url: absoluteUrl(path) }));
}
