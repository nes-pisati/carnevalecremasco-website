import { decodeEntities } from "./html";
import type { Gallery, GalleryPhoto } from "./types";
import { toImageFile, type WpImage } from "./wpImage";

type WpGalleryFields = {
  photos?: WpImage[] | false | null;
  featured?: WpImage[] | false | null;
  credit?: string;
};

export type WpGallery = {
  slug: string;
  title: { rendered: string };
  acf?: WpGalleryFields | unknown[];
};

function fieldsOf(gallery: WpGallery): WpGalleryFields {
  return gallery.acf && !Array.isArray(gallery.acf) ? gallery.acf : {};
}

function toGalleryPhoto(image: WpImage, galleryTitle: string): GalleryPhoto {
  const title = image.caption || galleryTitle;
  return { title, alt: image.alt || `Foto: ${title}`, file: toImageFile(image) };
}

export function toGallery(gallery: WpGallery): Gallery {
  const fields = fieldsOf(gallery);
  const title = decodeEntities(gallery.title.rendered);

  return {
    slug: gallery.slug,
    title,
    credit: fields.credit || null,
    photos: (fields.photos || []).map((image) => toGalleryPhoto(image, title)),
    featured: (fields.featured || []).map((image) => toGalleryPhoto(image, title)),
  };
}
