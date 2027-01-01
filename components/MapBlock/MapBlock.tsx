import { Button } from "@/components/Button/Button";
import { Label } from "@/components/Label/Label";
import styles from "./MapBlock.module.css";

type MapBlockProps = {
  mapsUrl: string;
};

export function MapBlock({ mapsUrl }: MapBlockProps) {
  return (
    <div className={`${styles.map} ${styles.offMap}`}>
      <div className={styles.off}>
        <div className={styles.offCard}>
          <Label>Mappa</Label>
          <p className={styles.offText}>
            Apri il punto della sfilata su Google Maps per vedere la mappa e calcolare il percorso.
          </p>
          <div className={styles.actions}>
            <Button href={mapsUrl} icon="ext">
              Apri in Google Maps
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
