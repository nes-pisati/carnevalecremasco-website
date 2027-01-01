"use client";

import { Gallery } from "@/components/Gallery/Gallery";
import { Section } from "@/components/Section/Section";
import { WpError, WpLoading } from "@/components/WpStatus/WpStatus";
import { fotoSections } from "@/lib/routes";
import { getGallery } from "@/lib/wp/galleries";
import { useWpData } from "@/lib/wp/useWpData";

const TITLE_ID = "foto-title";

type FotoGalleryProps = {
  pageSize: number;
  className?: string;
};

export function FotoGallery({ pageSize, className }: FotoGalleryProps) {
  const gallery = useWpData(getGallery);

  if (gallery.status === "ready") {
    if (!gallery.data || gallery.data.photos.length === 0) return null;
    return (
      <Section id={fotoSections.foto} aria-labelledby={TITLE_ID} className={className}>
        <Gallery
          titleId={TITLE_ID}
          title="Foto"
          subtitle="Tocca una foto per aprirla a tutto schermo"
          photos={gallery.data.photos}
          credit={gallery.data.credit}
          pageSize={pageSize}
        />
      </Section>
    );
  }

  return (
    <Section id={fotoSections.foto} aria-label="Foto" className={className}>
      {gallery.status === "loading" ? <WpLoading label="Caricamento delle foto…" /> : <WpError />}
    </Section>
  );
}
