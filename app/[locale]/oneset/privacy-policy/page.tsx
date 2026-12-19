import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/oneset/privacy-policy",
  ["Privacy Policy — OneSet", "OneSet — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — OneSet", "OneSet — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="oneset" type="privacy-policy" title="Privacy Policy" date="Updated June 2026"
      intro={<>
        <p>
          This Privacy Policy explains what data OneSet collects, how it is collected, why it is used, and the choices
          and rights available to you.
        </p>
      </>}>
      <h2>1. Who We Are</h2>
      <p>OneSet is provided by {businessName}, Org.nr: {orgNumber}.</p>
      <p>Business address: {businessAddress}</p>
      <p>Privacy contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        We have not appointed a dedicated Data Protection Officer. Privacy requests should be sent to the privacy
        contact above.
      </p>

      <h2>2. What Data We Collect</h2>
      <p>OneSet does not require a user account. Depending on how you use the app, we may collect or receive:</p>
      <ul>
        <li>App Store purchase identifiers and subscription status.</li>
        <li>RevenueCat customer, entitlement, transaction, and receipt identifiers.</li>
        <li>App usage data, such as feature interactions, subscription screen events, and reliability signals.</li>
        <li>Diagnostics and crash data, such as device model, operating system version, app version, logs, and error reports.</li>
        <li>Support emails and any information you choose to include when contacting us.</li>
        <li>Website analytics data for visits to OneSet pages on bysaether.com, if analytics are enabled.</li>
      </ul>

      <h2>3. How We Collect Data</h2>
      <ul>
        <li>Directly from the OneSet app when you use app features or send diagnostics.</li>
        <li>From Apple when you purchase, renew, cancel, refund, or manage an App Store subscription.</li>
        <li>From RevenueCat when subscription entitlements are checked, synced, restored, or updated.</li>
        <li>From support emails when you contact us for help.</li>
        <li>From website analytics or cookies on bysaether.com, if used for the relevant page.</li>
      </ul>

      <h2>4. Why We Process Data</h2>
      <p>We use data only for purposes connected to operating, supporting, and improving OneSet:</p>
      <ul>
        <li>Provide the app and subscription features.</li>
        <li>Validate, restore, and sync subscription entitlements.</li>
        <li>Process support requests and respond to legal or privacy inquiries.</li>
        <li>Prevent abuse, fraud, and misuse of the app or subscription system.</li>
        <li>Improve reliability, diagnose crashes, and understand which features need maintenance.</li>
        <li>Comply with legal, tax, accounting, consumer protection, and platform obligations.</li>
      </ul>

      <h2>5. Legal Basis for EU/EEA and UK Users</h2>
      <ul>
        <li><strong>Contract:</strong> to provide OneSet, subscription access, entitlement syncing, and support.</li>
        <li><strong>Consent:</strong> for optional analytics, marketing, or tracking where consent is required.</li>
        <li><strong>Legitimate interests:</strong> to keep the app reliable, secure, and resistant to abuse.</li>
        <li><strong>Legal obligation:</strong> to comply with applicable accounting, tax, legal, and platform requirements.</li>
      </ul>

      <h2>6. Who We Share Data With</h2>
      <p>
        We do not sell your personal data. We share data only with service providers that help operate OneSet and
        that are expected to provide equivalent protection for user data.
      </p>
      <ul>
        <li><strong>Apple:</strong> App Store billing, subscriptions, refunds, and purchase management.</li>
        <li><strong>RevenueCat:</strong> subscription entitlement management and receipt validation.</li>
        <li><strong>Vercel:</strong> website hosting and traffic analytics for bysaether.com pages.</li>
        <li><strong>Email provider:</strong> receiving, storing, and replying to support messages.</li>
        <li><strong>Analytics and crash reporting providers:</strong> app usage, diagnostics, and stability monitoring if enabled.</li>
        <li><strong>Legal or public authorities:</strong> where required by law or necessary to protect legal rights.</li>
      </ul>

      <h2>7. International Transfers</h2>
      <p>
        Some providers may process data outside Norway, the EEA, or the UK, including in the United States. Where
        required, transfers rely on adequacy decisions, standard contractual clauses, provider data processing terms,
        or another lawful transfer mechanism.
      </p>

      <h2>8. Retention</h2>
      <ul>
        <li>Subscription and purchase records are kept for as long as needed to provide access, handle disputes, and meet legal obligations.</li>
        <li>Diagnostics, crash, and app usage data are kept only as long as reasonably needed for reliability and security analysis.</li>
        <li>Support emails are kept as long as needed to resolve the request and maintain appropriate support history.</li>
        <li>Legal, tax, and accounting records may be kept for the period required by applicable law.</li>
      </ul>

      <h2>9. Your Rights</h2>
      <p>
        Depending on where you live, you may have rights to access, correct, delete, restrict, object to processing
        of, or receive a portable copy of your personal data. You may also withdraw consent where processing is based
        on consent.
      </p>
      <p>
        EU/EEA and UK users may complain to their local supervisory authority. In Norway, the supervisory authority is
        Datatilsynet.
      </p>

      <h2>10. How to Exercise Your Rights</h2>
      <p>
        To exercise privacy rights, contact us at <a href={`mailto:${supportEmail}`}>{supportEmail}</a>. Include enough information for us to identify the
        relevant app data, such as your support email address or the App Store subscription context. For App Store
        billing, refunds, and cancellation, Apple may need to handle the request directly through your Apple account.
      </p>

      <h2>11. Children</h2>
      <p>
        OneSet is not directed to children under 13. If you believe a child has provided personal data to us, contact
        us so we can review and delete it where appropriate.
      </p>

      <h2>12. Changes to This Policy</h2>
      <p>
        We may update this policy when OneSet, our providers, or legal requirements change. Material changes will be
        communicated through the app, the website, or another appropriate channel.
      </p>

      <h2>13. Contact</h2>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/oneset/terms-of-service"} rel="noopener noreferrer">
          Terms of Service
        </a>
      </p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="oneset" type="privacy-policy" title="Personvernerklæring" date="Oppdatert i juni 2026"
      intro={<>
        <p>
          Denne personvernerklæringen forklarer hvilke opplysninger OneSet samler inn, hvordan de samles inn, hva de brukes til og hvilke valg og rettigheter du har.
        </p>
      </>}>
      <h2 id="who-we-are">1. Hvem vi er</h2>
      <p>OneSet leveres av {businessName}, org.nr. {orgNumber}.</p>
      <p>Forretningsadresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt for personvern <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        Vi har ikke utnevnt et eget personvernombud. Send personvernhenvendelser til adressen ovenfor.
      </p>

      <h2 id="what-data-we-collect">2. Opplysninger vi samler inn</h2>
      <p>Du trenger ikke brukerkonto i OneSet. Avhengig av hvordan du bruker appen, kan vi samle inn eller motta opplysningene nedenfor.</p>
      <ul>
        <li>Kjøpsidentifikatorer fra App Store og abonnementsstatus.</li>
        <li>Identifikatorer fra RevenueCat for kunder, tilgangsrettigheter, transaksjoner og kvitteringer.</li>
        <li>Bruksdata, for eksempel hvilke funksjoner du bruker, hendelser på abonnementssiden og signaler om driftsstabilitet.</li>
        <li>Diagnostikk og krasjdata, blant annet enhetsmodell, operativsystemversjon, appversjon, logger og feilrapporter.</li>
        <li>E-post til brukerstøtte og opplysninger du selv tar med når du kontakter oss.</li>
        <li>Analysedata fra besøk på OneSet-sider på bysaether.com hvis analyse er aktivert.</li>
      </ul>

      <h2 id="how-we-collect-data">3. Slik samler vi inn opplysninger</h2>
      <ul>
        <li>Direkte fra OneSet når du bruker funksjoner i appen eller sender diagnostikk.</li>
        <li>Fra Apple når du kjøper, fornyer, sier opp, får refundert eller administrerer et App Store-abonnement.</li>
        <li>Fra RevenueCat når vi kontrollerer, synkroniserer, gjenoppretter eller oppdaterer tilgangsrettigheter.</li>
        <li>Fra e-post du sender når du ber om hjelp.</li>
        <li>Fra nettstedsanalyse eller informasjonskapsler på bysaether.com hvis siden bruker dette.</li>
      </ul>

      <h2 id="why-we-process-data">4. Hvorfor vi behandler opplysninger</h2>
      <p>Vi bruker bare opplysninger til å drifte, støtte og forbedre OneSet. Det innebærer å</p>
      <ul>
        <li>tilby appen og abonnementsfunksjonene</li>
        <li>kontrollere, gjenopprette og synkronisere tilgangsrettigheter</li>
        <li>behandle henvendelser til brukerstøtte og svare på spørsmål om jus og personvern</li>
        <li>forebygge misbruk og svindel i appen og abonnementssystemet</li>
        <li>bedre stabiliteten, finne årsaken til krasj og se hvilke funksjoner som trenger vedlikehold</li>
        <li>oppfylle krav i lovverket, blant annet til skatt, regnskap og forbrukervern, og krav fra plattformene</li>
      </ul>

      <h2 id="legal-basis-for-eu-eea-and-uk-users">5. Behandlingsgrunnlag i EU, EØS og Storbritannia</h2>
      <ul>
        <li><strong>Avtale –</strong> for å tilby OneSet, abonnementstilgang, synkronisering av rettigheter og brukerstøtte.</li>
        <li><strong>Samtykke –</strong> for valgfri analyse, markedsføring eller sporing der samtykke kreves.</li>
        <li><strong>Berettigede interesser –</strong> for å holde appen stabil, sikker og beskyttet mot misbruk.</li>
        <li><strong>Rettslig forpliktelse –</strong> for å oppfylle gjeldende regnskapskrav, skattekrav, andre lovkrav og plattformkrav.</li>
      </ul>

      <h2 id="who-we-share-data-with">6. Hvem vi deler opplysninger med</h2>
      <p>
        Vi selger ikke personopplysningene dine. Vi deler dem bare med tjenesteleverandører som bidrar til driften av OneSet og forventes å gi brukerdata tilsvarende beskyttelse.
      </p>
      <ul>
        <li><strong>Apple –</strong> betaling i App Store, abonnementer, refusjoner og administrasjon av kjøp.</li>
        <li><strong>RevenueCat –</strong> administrasjon av tilgangsrettigheter og validering av kvitteringer.</li>
        <li><strong>Vercel –</strong> drift og trafikkanalyse av sidene på bysaether.com.</li>
        <li><strong>E-postleverandør –</strong> mottak, lagring og besvarelse av henvendelser til brukerstøtte.</li>
        <li><strong>Leverandører av analyse og krasjrapportering –</strong> overvåking av appbruk, diagnostikk og stabilitet hvis dette er aktivert.</li>
        <li><strong>Rettslige eller offentlige myndigheter –</strong> når loven krever det eller det er nødvendig for å ivareta rettigheter.</li>
      </ul>

      <h2 id="international-transfers">7. Overføring til andre land</h2>
      <p>
        Enkelte leverandører kan behandle data utenfor Norge, EØS eller Storbritannia, blant annet i USA. Der det kreves, bygger overføringen på en adekvansbeslutning, standard personvernbestemmelser, leverandørens databehandlingsvilkår eller et annet lovlig overføringsgrunnlag.
      </p>

      <h2 id="retention">8. Lagringstid</h2>
      <ul>
        <li>Vi beholder abonnements- og kjøpsopplysninger så lenge det trengs for å gi tilgang, håndtere tvister og oppfylle lovpålagte plikter.</li>
        <li>Vi beholder diagnostikk, krasjdata og bruksdata bare så lenge det med rimelighet er nødvendig for å analysere stabilitet og sikkerhet.</li>
        <li>Vi beholder e-post til brukerstøtte så lenge vi trenger den for å løse saken og ha en hensiktsmessig sakshistorikk.</li>
        <li>Juridiske dokumenter, skatteopplysninger og regnskapsmateriale kan oppbevares så lenge gjeldende lov krever.</li>
      </ul>

      <h2 id="your-rights">9. Rettighetene dine</h2>
      <p>
        Avhengig av hvor du bor, kan du ha rett til innsyn, retting, sletting, begrensning av behandling, å protestere mot behandlingen eller å få en flyttbar kopi av personopplysningene dine. Du kan også trekke tilbake samtykke når behandlingen bygger på samtykke.
      </p>
      <p>
        Brukere i EU, EØS og Storbritannia kan klage til sin lokale tilsynsmyndighet. I Norge er dette Datatilsynet.
      </p>

      <h2 id="how-to-exercise-your-rights">10. Slik bruker du rettighetene dine</h2>
      <p>
        Kontakt oss på <a href={`mailto:${supportEmail}`}>{supportEmail}</a> for å bruke rettighetene dine. Ta med nok informasjon til at vi finner de aktuelle appdataene, for eksempel e-postadressen du brukte da du ba om hjelp, eller opplysninger om App Store-abonnementet. Apple må kanskje behandle spørsmål om betaling, refusjon og oppsigelse direkte via Apple-kontoen din.
      </p>

      <h2 id="children">11. Barn</h2>
      <p>
        OneSet er ikke rettet mot barn under 13 år. Kontakt oss hvis du tror et barn har gitt oss personopplysninger, slik at vi kan undersøke saken og slette opplysningene der det er aktuelt.
      </p>

      <h2 id="changes-to-this-policy">12. Endringer i erklæringen</h2>
      <p>
        Vi kan oppdatere erklæringen når OneSet, leverandørene våre eller lovkravene endres. Vi varsler om vesentlige endringer i appen, på nettstedet eller gjennom en annen egnet kanal.
      </p>

      <h2 id="contact">13. Kontakt</h2>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/no/oneset/terms-of-service"} rel="noopener noreferrer">
          Bruksvilkår
        </a>
      </p>
    </LegalDocument>
  );
}
