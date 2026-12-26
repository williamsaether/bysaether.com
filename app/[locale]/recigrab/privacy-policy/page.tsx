import Link from "next/link";
import { FiChevronRight } from "react-icons/fi";
import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/recigrab/privacy-policy",
  ["Privacy Policy — ReciGrab", "ReciGrab — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — ReciGrab", "ReciGrab — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="recigrab" type="privacy-policy" title="Privacy Policy" date="Updated 26 December 2026"
      intro={<>
        <p>Your recipe library lives on your device. You can use ReciGrab without creating an account.</p>
      </>}>
      <h2>What stays on your device</h2>
      <p>
        {businessName} is the data controller for ReciGrab. The app stores saved recipes, drafts, queued shares,
        links, photos, categories, preferences, timers and cooking progress locally. Your device settings may
        include this data in backups. We do not maintain a cloud copy of your library.
      </p>
      <p>
        Camera and photo access let you choose material to scan. Text recognition runs on the device, including
        on supported multi-image posts. A photo is only sent to AI if you choose it for that scan or add it in Ideas, as described below. You can turn off camera, photo and notification permissions in system
        settings. Manual entry remains available.
      </p>
      <h2>What leaves your device</h2>
      <ul>
        <li><strong>Links and previews.</strong> Your device or our service at api.bysaether.com may contact the
          source site and media hosts to retrieve or refresh a post. They can receive the requested URL and
          network information such as an IP address. Our service can reuse the URL, title, caption, author
          name and image link for other people importing the same post. Use public links only.</li>
        <li><strong>AI features.</strong> To turn text into a recipe, fix it or translate it, the app sends
          relevant text to our service. This can include text read from images, your recipe, instructions,
          categories, language and unit preferences. In version 3, we ask for permission before sharing recipe content with OpenAI.
          Once allowed, incoming shares can be processed automatically. You can turn off future sharing
          in Settings <FiChevronRight aria-hidden /> AI Conversion <FiChevronRight aria-hidden /> Share with OpenAI. If the phone
          can&apos;t read a scan well, you can choose to send that photo through our service to OpenAI. This only happens
          when you tap Read the photo with AI, and our service doesn&apos;t store the photo. OpenAI may keep
          requests for up to 30 days, or longer where the law requires it, to detect abuse. A matching text request
          may reuse a cached result. Processing can happen before you save a draft. Avoid including personal
          or sensitive information.</li>
        <li><strong>Ideas (version 3.2 and later).</strong> If you allow it, Ideas sends what you write, the photo you add and
          your language and unit preferences through our service to OpenAI, to suggest dishes and write the recipe
          you pick. My recipes also sends the ID, title, time, main ingredients and categories of your saved
          recipes, but never your notes. Our service doesn&apos;t store your photo. OpenAI draws a picture of the dish from
          the name of the dish alone. We save that picture and show it to others who get the same dish. It holds
          nothing about you. You can turn this off in Settings <FiChevronRight aria-hidden /> AI Conversion <FiChevronRight aria-hidden /> Allow AI in Ideas.</li>
        <li><strong>Access and limits.</strong> We use device and app identifiers, security checks from Apple
          or Google, IP addresses, recipe and operation identifiers, input hashes, times, usage counts and
          request outcomes to verify requests, prevent abuse and avoid counting retries twice.</li>
        <li><strong>Purchases.</strong> Apple or Google processes payments. RevenueCat uses an app user ID,
          product and transaction details and purchase status to verify and restore Pro. Our service checks
          that status to apply your plan. We do not receive your payment card number.</li>
        <li><strong>Reliability and support.</strong> Sentry and Expo Insights help us diagnose problems using
          app and device details, events, logs and crash information. If you contact us, we receive the
          details you send, including your email address when you email us.</li>
      </ul>
      <h2>Advertising and earlier versions</h2>
      <p>
        ReciGrab 3 has no ads. Earlier versions may use Google AdMob to serve and measure ads, including
        device and advertising identifiers subject to your consent and settings. Where available, use
        Settings <FiChevronRight aria-hidden /> Ad consent in those versions or change tracking permissions in system settings.
      </p>
      <h2>Why we process data and how long we keep it</h2>
      <p>
        We process requests and purchases to provide the features you choose under our agreement with you.
        We rely on our legitimate interests in securing the service, measuring operating costs and fixing
        errors, and on legal obligations for required records. Where consent is required, you can withdraw
        it at any time without affecting earlier lawful processing.
      </p>
      <p>
        Local data remains until you remove it or the app clears temporary files. Our cleanup process targets
        cached AI conversion results older than 30 days. This is separate from source previews, which we
        retain while useful for repeat imports and refresh as sources change. We keep the AI pictures of dishes until we replace them. We keep device and usage
        records while needed to enforce starter and per-recipe limits, resolve retries and investigate abuse.
        We retain purchase records for access, disputes and statutory obligations, and diagnostics and support
        messages for troubleshooting and follow-up.
      </p>
      <h2>Providers and international transfers</h2>
      <p>
        Our hosting, database and cache providers, including Supabase, process service data for us. OpenAI processes AI requests for us.
        Providers may process data outside the European Economic Area, including in the United States.
        Transfers subject to EEA rules require an adequacy decision or another valid transfer mechanism,
        such as standard contractual clauses. Contact us for details of applicable safeguards or a copy.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask for access, correction, deletion, restriction or a portable copy of your data, and
        object to processing based on legitimate interests. These rights depend on the circumstances.
        See <Link href="/recigrab/manage-data">Manage Your Data</Link> for instructions.
        You can complain to <a href="https://www.datatilsynet.no/en/">Datatilsynet</a> in Norway
        or to your local data protection authority.
      </p>
      <p>
        ReciGrab is for people aged 13 and over. We will update this notice when our practices change.
      </p>

      <h2>Contact</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/recigrab/terms-of-service">Terms of Use</Link></p>
      <p><Link href="/recigrab/manage-data">Manage Your Data</Link></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="recigrab" type="privacy-policy" title="Personvernerklæring" date="Oppdatert 26. desember 2026"
      intro={<>
        <p>Oppskriftene dine lagres på enheten din. Du kan bruke ReciGrab uten å opprette konto.</p>
      </>}>
      <h2 id="what-stays-on-your-device">Dette blir på enheten</h2>
      <p>
        {businessName} er behandlingsansvarlig for ReciGrab. Appen lagrer oppskrifter, utkast, delinger i kø, lenker, bilder, kategorier, innstillinger, tidtakere og fremdrift i matlagingen lokalt. Avhengig av enhetsinnstillingene kan disse dataene inngå i sikkerhetskopier. Vi har ingen kopi av oppskriftssamlingen din i skyen.
      </p>
      <p>
        Tilgang til kamera og bilder lar deg velge hva du vil skanne. Tekstgjenkjenning skjer på enheten, også for støttede innlegg med flere bilder. Et bilde sendes bare til KI hvis du velger det for den skanningen eller legger det til i Ideer, som beskrevet nedenfor. Du kan slå av tilgang til kamera, bilder og varsler i systeminnstillingene. Du kan fortsatt skrive inn oppskrifter selv.
      </p>
      <h2 id="what-leaves-your-device">Dette sendes fra enheten</h2>
      <ul>
        <li><strong>Lenker og forhåndsvisninger.</strong> Enheten din eller tjenesten vår på api.bysaether.com kan kontakte kilden og medievertene for å hente eller oppdatere et innlegg. De kan motta nettadressen du ber om og nettverksinformasjon som IP-adressen din. Tjenesten vår kan gjenbruke nettadressen, tittelen, bildeteksten, forfatternavnet og bildelenken når andre importerer samme innlegg. Bruk bare offentlige lenker.</li>
        <li><strong>KI-funksjoner.</strong> For å gjøre tekst om til en oppskrift, rette den eller oversette den sender appen relevant tekst til tjenesten vår. Det kan være tekst fra bilder, oppskriften din, instruksjoner, kategorier og valg av språk og måleenheter. I versjon 3 ber vi om tillatelse før vi deler oppskriftsinnhold med OpenAI. Når du har gitt tillatelse, kan nye delinger behandles automatisk. Du kan slå av videre deling under Innstillinger <FiChevronRight aria-hidden /> KI-konvertering <FiChevronRight aria-hidden /> Del med OpenAI. Hvis telefonen ikke klarer å lese en skanning godt nok, kan du velge å sende bildet via tjenesten vår til OpenAI. Det skjer bare når du trykker på Les bildet med KI, og tjenesten vår lagrer ikke bildet. OpenAI kan beholde forespørsler i opptil 30 dager, eller lenger når loven krever det, for å avdekke misbruk. Ved en tilsvarende tekstforespørsel kan vi gjenbruke et mellomlagret resultat. Behandlingen kan skje før du lagrer et utkast. Unngå å ta med personlige eller sensitive opplysninger.</li>
        <li><strong>Ideer (fra versjon 3.2).</strong> Hvis du tillater det, sender Ideer det du skriver, bildet du legger til og valg av språk og måleenheter via tjenesten vår til OpenAI, for å foreslå retter og skrive oppskriften du velger. Mine oppskrifter sender også ID, tittel, tid, hovedingredienser og kategorier for de lagrede oppskriftene dine, men aldri notatene dine. Tjenesten vår lagrer ikke bildet ditt. OpenAI lager et bilde av retten ut fra navnet på retten alene. Vi lagrer det bildet og viser det til andre som får samme rett. Det inneholder ingenting om deg. Du kan slå dette av under Innstillinger <FiChevronRight aria-hidden /> KI-konvertering <FiChevronRight aria-hidden /> Tillat KI i Ideer.</li>
        <li><strong>Tilgang og grenser.</strong> Vi bruker enhets- og appidentifikatorer, sikkerhetskontroller fra Apple eller Google, IP-adresser, oppskrifts- og operasjonsidentifikatorer, hashverdier av inndata, tidspunkter, brukstellere og resultater av forespørsler for å bekrefte forespørsler, hindre misbruk og unngå å telle nye forsøk dobbelt.</li>
        <li><strong>Kjøp.</strong> Apple eller Google behandler betalinger. RevenueCat bruker en bruker-ID i appen, produkt- og transaksjonsopplysninger og kjøpsstatus for å bekrefte og gjenopprette Pro. Tjenesten vår sjekker statusen for å gi riktig tilgang. Vi mottar ikke kortnummeret ditt.</li>
        <li><strong>Drift og brukerstøtte.</strong> Sentry og Expo Insights hjelper oss å finne feil ved hjelp av app- og enhetsopplysninger, hendelser, logger og krasjinformasjon. Kontakter du oss, mottar vi det du sender, inkludert e-postadressen din hvis du sender e-post.</li>
      </ul>
      <h2 id="advertising-and-earlier-versions">Annonser og tidligere versjoner</h2>
      <p>
        ReciGrab 3 er uten annonser. Eldre versjoner kan bruke Google AdMob til å vise og måle annonser. Avhengig av samtykke og innstillinger kan dette omfatte enhets- og annonseidentifikatorer. I disse versjonene kan du, der valget finnes, gå til Innstillinger <FiChevronRight aria-hidden /> Samtykke til annonser eller endre sporingstillatelsene i systeminnstillingene.
      </p>
      <h2 id="why-we-process-data-and-how-long-we-keep-it">Formål og lagringstid</h2>
      <p>
        Vi behandler forespørsler og kjøp for å levere funksjonene du velger i henhold til avtalen med deg. Vi har en berettiget interesse i å sikre tjenesten, måle driftskostnader og rette feil. Vi oppbevarer lovpålagte opplysninger for å oppfylle rettslige plikter. Der det kreves samtykke, kan du trekke det tilbake når som helst uten at det påvirker tidligere lovlig behandling.
      </p>
      <p>
        Lokale data blir liggende til du fjerner dem eller appen rydder midlertidige filer. Vi rydder jevnlig i mellomlagrede KI-resultater som er eldre enn 30 dager. Forhåndsvisninger av kilder lagres separat så lenge de er nyttige ved gjentatte importer, og oppdateres når kilden endres. Vi beholder KI-bildene av retter til vi bytter dem ut. Vi beholder enhets- og bruksopplysninger så lenge det trengs for å håndheve startgrenser og grenser per oppskrift, håndtere nye forsøk og undersøke misbruk. Vi beholder kjøpsopplysninger for å gi tilgang, løse tvister og oppfylle lovkrav. Vi beholder diagnostikk og meldinger til brukerstøtte for feilsøking og oppfølging.
      </p>
      <h2 id="providers-and-international-transfers">Leverandører og overføring til andre land</h2>
      <p>
        Leverandørene våre av drift, databaser og mellomlagring, blant annet Supabase, behandler tjenestedata for oss. OpenAI behandler KI-forespørsler for oss. De kan behandle opplysninger utenfor EØS, blant annet i USA. Overføringer som omfattes av EØS-reglene, krever en adekvansbeslutning eller et annet gyldig overføringsgrunnlag, for eksempel standard personvernbestemmelser. Kontakt oss for mer informasjon om garantiene som gjelder, eller for å få en kopi.
      </p>
      <h2 id="your-rights">Rettighetene dine</h2>
      <p>
        Du kan be om innsyn, retting, sletting, begrensning av behandlingen eller en flyttbar kopi av opplysningene dine. Du kan protestere mot behandling basert på berettigede interesser. Rettighetene avhenger av omstendighetene. Se <Link href="/no/recigrab/manage-data">Administrer dataene dine</Link> for veiledning. Du kan klage til <a href="https://www.datatilsynet.no/">Datatilsynet</a> i Norge eller din lokale personvernmyndighet.
      </p>
      <p>
        ReciGrab er beregnet på personer fra 13 år. Vi oppdaterer erklæringen når vi endrer praksis.
      </p>

      <h2 id="contact">Kontakt</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress.replace("Norway", "Norge")}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/no/recigrab/terms-of-service">Bruksvilkår</Link></p>
      <p><Link href="/no/recigrab/manage-data">Administrer dataene dine</Link></p>
    </LegalDocument>
  );
}
