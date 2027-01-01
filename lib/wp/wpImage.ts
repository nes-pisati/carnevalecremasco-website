import type { ImageFile } from "./types";

export type WpImage = {
  ID: number;
  url: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  sizes?: Partial<Record<string, string | number>>;
};

export function toImageFile(image: WpImage): ImageFile {
  const url = image.sizes?.large;
  const width = image.sizes?.["large-width"];
  const height = image.sizes?.["large-height"];
  if (typeof url === "string" && typeof width === "number" && typeof height === "number") {
    return { url, width, height };
  }
  return { url: image.url, width: image.width, height: image.height };
}

export function toEditionYear(value: number | string | null | undefined): number | null {
  const year = Number(value);
  return Number.isInteger(year) && year > 0 ? year : null;
}
