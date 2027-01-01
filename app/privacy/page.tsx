import type { Metadata } from "next";
import { Container } from "@/components/Container/Container";
import { PageHead } from "@/components/PageHead/PageHead";
import { toTelHref } from "@/lib/phone";
import { privacySections, routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/wp/site";
import styles from "./page.module.css";

const GARANTE_URL = "https://www.garanteprivacy.it";

const LAST_UPDATED = { iso: "2027-01-01", label: "1 gennaio 2027" };

export const metadata: Metadata = pageMetadata({
  title: "Privacy e Cookie Policy",
  description: "Come Carnevale Cremasco ODV tratta i tuoi dati e perché questo sito non usa cookie di profilazione.",
  path: routes.privacy,
});

export default async function PrivacyPage() {
  const site = await getSiteSettings();
  const address = site.addressLines.join(", ").replaceAll(" · ", ", ");
  const emailLink = <a href={`mailto:${site.email}`}>{site.email}</a>;

  return (
    <>
      <PageHead
        title="Privacy e Cookie Policy"
        lead="Come trattiamo i tuoi dati e quali cookie usa questo sito."
      />

      <Container>
        <div className={styles.document}>
          <section id={privacySections.privacy} aria-labelledby="privacy-policy-title" className={styles.policy}>
            <h2 id="privacy-policy-title" className={styles.heading}>
              Privacy Policy
            </h2>
            <p>
              Questa informativa spiega quali dati personali trattiamo quando visiti il sito o ci contatti, ai sensi
              dell’articolo 13 del Regolamento (UE) 2016/679 (GDPR).
            </p>

            <h3 className={styles.subheading}>Chi è il titolare del trattamento</h3>
            <p>
              {site.organizationName}, {address}. Puoi scriverci a {emailLink} o chiamarci al numero{" "}
              <a href={toTelHref(site.phone)}>{site.phone}</a>.
            </p>

            <h3 className={styles.subheading}>Quali dati trattiamo e perché</h3>
            <ul className={styles.list}>
              <li>
                <strong>Dati di navigazione.</strong> Per mostrarti le pagine e proteggerle da abusi, i server che
                ospitano il sito ricevono dati tecnici come l’indirizzo IP, il tipo di browser, la pagina richiesta e
                l’orario. La base giuridica è il nostro legittimo interesse a far funzionare il sito in sicurezza
                (articolo 6, paragrafo 1, lettera f del GDPR).
              </li>
              <li>
                <strong>Dati che ci comunichi tu.</strong> Se ci scrivi o ci telefoni, usiamo i tuoi recapiti e il
                contenuto del messaggio solo per risponderti e gestire la tua richiesta. La base giuridica è
                l’esecuzione di misure precontrattuali che ci chiedi o il nostro legittimo interesse a risponderti
                (articolo 6, paragrafo 1, lettere b ed f del GDPR).
              </li>
              <li>
                <strong>Foto della manifestazione.</strong> Il sito pubblica foto del Carnevale in cui possono
                comparire delle persone. La base giuridica è il nostro legittimo interesse a documentare e far
                conoscere la manifestazione. Se ti riconosci in una foto e vuoi chiederne la rimozione, scrivici a{" "}
                {emailLink}.
              </li>
            </ul>
            <p>
              Il sito non ha moduli da compilare, newsletter, aree riservate o strumenti di statistica. Non facciamo
              profilazione e non prendiamo decisioni automatizzate.
            </p>
            <p>
              I dati di navigazione sono necessari per visitare il sito. Scriverci o telefonarci è invece una tua
              scelta: senza i tuoi recapiti, però, non possiamo risponderti.
            </p>

            <h3 className={styles.subheading}>Chi può ricevere i dati</h3>
            <p>
              I dati sono trattati dalle persone incaricate dall’associazione e dai fornitori che ci servono per far
              funzionare il sito e la posta elettronica:
            </p>
            <ul className={styles.list}>
              <li>Render Services, Inc. (Stati Uniti), che ospita le pagine del sito;</li>
              <li>Serverplan S.r.l. (Italia), che ospita le news e le foto;</li>
              <li>il fornitore della nostra casella email.</li>
            </ul>
            <p>Non vendiamo i tuoi dati. Li comunichiamo alle autorità solo quando la legge lo richiede.</p>

            <h3 className={styles.subheading}>Trasferimento fuori dall’Unione europea</h3>
            <p>
              Render ha sede negli Stati Uniti, quindi i dati di navigazione possono essere trattati anche fuori
              dall’Unione europea. In questo caso il trasferimento avviene nel rispetto degli articoli 44 e seguenti
              del GDPR, sulla base di: [garanzia da confermare nel contratto con Render].
            </p>

            <h3 className={styles.subheading}>Per quanto tempo conserviamo i dati</h3>
            <ul className={styles.list}>
              <li>Dati di navigazione: [periodo di conservazione dei log da confermare con i fornitori].</li>
              <li>
                Messaggi e richieste: per il tempo necessario a risponderti e a rispettare eventuali obblighi di legge.
              </li>
              <li>Foto: finché servono a documentare la manifestazione, salvo richiesta di rimozione accolta.</li>
            </ul>

            <h3 className={styles.subheading}>Quali sono i tuoi diritti</h3>
            <p>
              Nei casi previsti dagli articoli da 15 a 22 del GDPR puoi chiederci di accedere ai tuoi dati,
              correggerli, cancellarli, limitarne l’uso o riceverli in un formato trasferibile. Puoi anche{" "}
              <strong>opporti ai trattamenti basati sul legittimo interesse</strong>, per motivi legati alla tua
              situazione particolare. Per farlo scrivi a {emailLink}: ti risponderemo di norma entro un mese.
            </p>
            <p>
              Se ritieni che i tuoi dati non siano trattati correttamente, puoi presentare un reclamo al{" "}
              <a href={GARANTE_URL}>Garante per la protezione dei dati personali</a>.
            </p>

            <h3 className={styles.subheading}>Link ad altri siti</h3>
            <p>
              Il sito contiene link a servizi esterni, come Google Maps, Facebook, Instagram e WhatsApp. Questi
              servizi ricevono i tuoi dati solo se apri il link e li trattano secondo le loro informative.
            </p>
          </section>

          <section id={privacySections.cookie} aria-labelledby="cookie-policy-title" className={styles.policy}>
            <h2 id="cookie-policy-title" className={styles.heading}>
              Cookie Policy
            </h2>
            <p>
              I cookie sono piccoli file di testo che un sito può salvare sul tuo dispositivo per riconoscerlo o per
              ricordare delle informazioni.
            </p>
            <p>
              <strong>Questo sito non usa cookie di profilazione, di statistica o di terze parti</strong> e non
              incorpora mappe, video o contenuti dei social network. Per questo non ti mostriamo un banner per il
              consenso.
            </p>
            <p>
              I fornitori che ospitano il sito potrebbero usare cookie tecnici, indispensabili per la sicurezza e il
              funzionamento del servizio. Per questi cookie la legge non richiede il consenso.
            </p>
            <p>
              Puoi vedere, cancellare o bloccare i cookie in qualsiasi momento dalle impostazioni del tuo browser. Se
              apri un link verso un altro sito, valgono le regole di quel sito.
            </p>
            <p>Se in futuro useremo altri cookie, aggiorneremo questa pagina e, quando serve, ti chiederemo il consenso.</p>
            <p className={styles.muted}>
              Ultimo aggiornamento: <time dateTime={LAST_UPDATED.iso}>{LAST_UPDATED.label}</time>
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
