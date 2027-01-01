"use client";

import { Button } from "@/components/Button/Button";
import { EmptyState } from "@/components/EmptyState/EmptyState";
import styles from "./WpStatus.module.css";

export function WpLoading({ label }: { label: string }) {
  return (
    <p role="status" className={styles.loading}>
      {label}
    </p>
  );
}

export function WpError() {
  return (
    <div role="alert">
      <EmptyState
        title="Contenuti non disponibili"
        text="Non riusciamo a caricare i contenuti in questo momento. Riprova tra qualche minuto."
        action={<Button onClick={() => window.location.reload()}>Riprova</Button>}
      />
    </div>
  );
}
