"use client";

import { Band } from "@/components/Band/Band";
import { PhotoBento } from "@/components/PhotoBento/PhotoBento";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { routes } from "@/lib/routes";
import { getGallery } from "@/lib/wp/galleries";
import { useWpData } from "@/lib/wp/useWpData";

export function HomePhotos() {
  const gallery = useWpData(getGallery);
  const photos = gallery.status === "ready" ? (gallery.data?.featured ?? []) : [];
  if (photos.length === 0) return null;

  return (
    <Band aria-labelledby="foto-title">
      <SectionHeader
        titleId="foto-title"
        title="Foto"
        subtitle="Le domeniche di festa in piazza"
        link={{ href: routes.foto, label: "Tutte le foto" }}
        tone="dark"
      />
      <PhotoBento photos={photos} />
    </Band>
  );
}
