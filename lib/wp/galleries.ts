import { fetchAll, memoize } from "./client";
import { toGallery, type WpGallery } from "./galleryMapper";
import type { Gallery } from "./types";

export const getGallery = memoize(async (): Promise<Gallery | null> => {
  const [gallery] = await fetchAll<WpGallery>("galleries");
  return gallery ? toGallery(gallery) : null;
});
