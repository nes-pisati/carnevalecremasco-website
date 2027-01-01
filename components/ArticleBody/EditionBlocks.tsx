"use client";

import { useCallback } from "react";
import { CarroGrid } from "@/components/CarroCard/CarroCard";
import { Section } from "@/components/Section/Section";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import { getFloats } from "@/lib/wp/floats";
import { useWpData } from "@/lib/wp/useWpData";
import styles from "./EditionBlocks.module.css";

type EditionBlockProps = {
  editionYear: number;
};

function floatRankingAnchor(editionYear: number): string {
  return `classifica-${editionYear}`;
}

export function FloatRankingBlock({ editionYear }: EditionBlockProps) {
  const loadFloats = useCallback(() => getFloats(editionYear), [editionYear]);
  const floats = useWpData(loadFloats);
  if (floats.status !== "ready" || floats.data.length === 0) return null;

  const anchor = floatRankingAnchor(editionYear);
  const titleId = `${anchor}-title`;

  return (
    <Section id={anchor} aria-labelledby={titleId} className={styles.anchored}>
      <SectionHeader
        titleId={titleId}
        title="Classifica dei carri"
        subtitle="Tutti i carri in gara, con i voti della giuria popolare"
      />
      <CarroGrid floats={floats.data} />
    </Section>
  );
}
