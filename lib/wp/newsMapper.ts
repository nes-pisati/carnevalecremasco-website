import { decodeEntities, optionalText } from "./html";
import { newsTags } from "./newsTags";
import type { ArticleBlock, NewsArticle, PartialDate, Photo } from "./types";
import { toEditionYear, toImageFile, type WpImage } from "./wpImage";

type WpFile = { url: string; filename: string; filesize: number | null };

type WpBlock =
  | { acf_fc_layout: "paragraph" | "lead" | "heading"; text: string }
  | { acf_fc_layout: "quote"; text: string; citation: string }
  | { acf_fc_layout: "image"; image: WpImage | false | null; caption: string; credit: string | false | null }
  | { acf_fc_layout: "gallery"; title: string; credit: string | false | null; photos: WpImage[] | false | null }
  | { acf_fc_layout: "attachment"; title: string; file: WpFile | false | null }
  | { acf_fc_layout: "float_ranking"; edition_year: number | string | null };

type WpPostFields = {
  is_featured?: boolean;
  summary?: string;
  hide_day?: boolean;
  content?: WpBlock[] | false | null;
};

type WpFeaturedMedia = {
  source_url?: string;
  alt_text?: string;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: { large?: { source_url: string; width: number; height: number } };
  };
};

export type WpPost = {
  slug: string;
  date: string;
  title: { rendered: string };
  acf?: WpPostFields | unknown[];
  _embedded?: {
    "wp:featuredmedia"?: WpFeaturedMedia[];
    "wp:term"?: { slug: string; taxonomy: string }[][];
  };
};

function fieldsOf(post: WpPost): WpPostFields {
  return post.acf && !Array.isArray(post.acf) ? post.acf : {};
}

function toPartialDate(value: string, hideDay: boolean): PartialDate {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  return { year, month, day: hideDay ? null : day };
}

function toPhoto(image: WpImage): Photo {
  return { alt: image.alt, file: toImageFile(image) };
}

function toCover(post: WpPost): Photo {
  const media = post._embedded?.["wp:featuredmedia"]?.[0];
  if (!media?.source_url) return { alt: "", file: null };

  const alt = media.alt_text ?? "";
  const large = media.media_details?.sizes?.large;
  if (large) return { alt, file: { url: large.source_url, width: large.width, height: large.height } };

  const width = media.media_details?.width;
  const height = media.media_details?.height;
  if (!width || !height) return { alt, file: null };
  return { alt, file: { url: media.source_url, width, height } };
}

function fileExtension(filename: string): string {
  const parts = filename.split(".");
  return parts.length > 1 ? (parts.at(-1)?.toUpperCase() ?? "") : "";
}

function toBlocks(block: WpBlock): ArticleBlock[] {
  switch (block.acf_fc_layout) {
    case "paragraph":
      return block.text ? [{ type: "paragraph", html: block.text }] : [];
    case "lead":
      return block.text ? [{ type: "lead", text: block.text }] : [];
    case "heading":
      return block.text ? [{ type: "heading", text: block.text }] : [];
    case "quote":
      return block.text ? [{ type: "quote", text: block.text, citation: block.citation || null }] : [];
    case "image":
      if (!block.image) return [];
      return [
        {
          type: "image",
          photo: toPhoto(block.image),
          caption: block.caption || null,
          credit: optionalText(block.credit),
        },
      ];
    case "gallery":
      if (!block.photos || block.photos.length === 0) return [];
      return [
        {
          type: "gallery",
          title: block.title,
          credit: optionalText(block.credit),
          photos: block.photos.map(toPhoto),
        },
      ];
    case "attachment":
      if (!block.file) return [];
      return [
        {
          type: "attachment",
          title: block.title || block.file.filename,
          url: block.file.url,
          fileType: fileExtension(block.file.filename),
          sizeInBytes: block.file.filesize ?? null,
        },
      ];
    case "float_ranking": {
      const editionYear = toEditionYear(block.edition_year);
      return editionYear === null ? [] : [{ type: "floatRanking", editionYear }];
    }
    default:
      return [];
  }
}

export function toArticle(post: WpPost): NewsArticle {
  const fields = fieldsOf(post);
  const categorySlugs =
    post._embedded?.["wp:term"]
      ?.flat()
      .filter((term) => term.taxonomy === "category")
      .map((term) => term.slug) ?? [];

  return {
    slug: post.slug,
    tag: newsTags.find((tag) => categorySlugs.includes(tag)) ?? "news",
    date: toPartialDate(post.date, fields.hide_day ?? false),
    title: decodeEntities(post.title.rendered),
    excerpt: fields.summary ?? "",
    cover: toCover(post),
    isFeatured: fields.is_featured ?? false,
    body: (fields.content || []).flatMap(toBlocks),
  };
}
