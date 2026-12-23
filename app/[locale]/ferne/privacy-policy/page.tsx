import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/ferne/privacy-policy",
  ["Privacy Policy — Ferne", "Ferne — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — Ferne", "Ferne — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="ferne" type="privacy-policy" title="Privacy Policy" date="Updated December 2026"
      intro={<>
        <p>
          Ferne keeps your places on your phone. There are no ads, no analytics and no tracking, and you only need an
          account if you share a list with friends. When you import a post, we send that post&apos;s text and pictures
          to our server to find the places in it. This policy explains that, and the few other things Ferne sends over
          the internet.
        </p>
      </>}>
      <h2>1. Who We Are</h2>
      <p>Ferne is provided by {businessName}, Org.nr: {orgNumber}, trading as BySaether. We are the data controller.</p>
      <p>Business address: {businessAddress}</p>
      <p>Privacy contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>

      <h2>2. What Stays on Your Phone</h2>
      <p>
        Your places, notes, &quot;been&quot; marks, covers and thumbnails are stored only on your phone. We
        can&apos;t see them. The exception is a place you put on a list shared with friends (see section 3). If you
        make a backup or export a list, it&apos;s a file you save or share yourself.
        Deleting Ferne deletes this data.
      </p>

      <h2>3. What We Process, and Why</h2>
      <h3><strong>The posts you import</strong></h3>
      <ul>
        <li>
          When you import a post, Ferne sends its link, caption, title, location tag and cover image to our server
          at <strong>api.bysaether.com</strong>, which uses an AI service to find the places in it.
        </li>
        <li>
          If a post contains several photos, Ferne can also send those photos to identify the places they show.
          If you enter a hint or mark a place as incorrect, Ferne sends that information too.
        </li>
        <li>
          When you ask Ferne about a place in Add, or to fix a place you saved, what you type is sent the same way,
          together with the place&apos;s name and the post it came from, if it has one.
        </li>
        <li>
          Ferne tells you this the first time, before anything is sent, and sends nothing if you choose Not now.
        </li>
        <li>
          Our server keeps the link and the places found, shared across users, so the same post isn&apos;t
          processed twice. They&apos;re kept for as long as they&apos;re useful, and aren&apos;t linked to your
          device or to you. Results from hints and fixes aren&apos;t kept.
        </li>
        <li>Legal basis: contract. It&apos;s what you asked Ferne to do.</li>
      </ul>
      <h3><strong>Lists you share with friends</strong></h3>
      <ul>
        <li>
          Making or joining a shared list needs Sign in with Apple. We store the ID Apple gives us for you, and the
          name your friends see: your first name from Apple, or whatever you change it to. We don&apos;t ask for your
          email address.
        </li>
        <li>
          On our server we store each shared list&apos;s name, who is on it, and for each place its name, town,
          country, category, position on the map, the link to the post it came from, and who added it. Your notes,
          &quot;been&quot; marks and pictures are never shared.
        </li>
        <li>
          People on a list see all of this. Anyone with the invite link can see the list&apos;s name, its
          places with their post links, how many people are on it, and the name of the person who made it. The person
          who made the list can turn the link off.
        </li>
        <li>
          It&apos;s kept until you remove it. Choose Delete account in Ferne&apos;s settings to delete your name and
          sign-in and leave every list. Lists you made pass to the next person on them, or are deleted if you were
          the only one. Places you added to other people&apos;s lists stay there without your name.
        </li>
        <li>Legal basis: contract. It&apos;s what you asked Ferne to do.</li>
      </ul>
      <h3><strong>A random device ID</strong></h3>
      <ul>
        <li>
          The first time Ferne contacts our server, it creates a random device ID. Apple App Attest or Google Play
          Integrity checks that requests come from the real app.
        </li>
        <li>
          We use the device ID to count imports for the daily limit, and to log each import (whether it was already
          known, how many places were found). These logs don&apos;t contain the post itself, and
          we delete them after 90 days.
        </li>
        <li>Legal basis: legitimate interest, to keep the service affordable and free from abuse.</li>
      </ul>
      <h3><strong>Server logs and errors</strong></h3>
      <ul>
        <li>
          Our server records the IP address, app version and time of requests, and error reports, to keep it secure
          and fix problems. Server logs are kept for up to 30 days.
        </li>
        <li>Legal basis: legitimate interest.</li>
      </ul>
      <h3><strong>Ferne Pro purchases</strong></h3>
      <ul>
        <li>
          When you open the paywall, buy or restore Ferne Pro, your purchase status and an anonymous app user ID are
          handled by RevenueCat, Apple or Google.
        </li>
        <li>Legal basis: contract, and legal obligation for bookkeeping.</li>
      </ul>
      <h3><strong>Support emails</strong></h3>
      <ul>
        <li>If you email us, we use your email and what you write to answer you.</li>
        <li>Legal basis: legitimate interest.</li>
      </ul>
      <p>
        We don&apos;t sell your data, use it for ads, or build profiles. The AI service doesn&apos;t get your device
        ID or IP address from us.
      </p>

      <h2>4. Services Your Phone Contacts Directly</h2>
      <p>
        Some features load data straight from other services. They see your IP address and what was asked for,
        under their own privacy policies:
      </p>
      <ul>
        <li>
          <strong>The site the post is on</strong> (Instagram, TikTok, Facebook and others): Ferne opens the
          post&apos;s public page to read it, without logging in.
        </li>
        <li>
          <strong>Apple Maps</strong> (iOS) or <strong>Google&apos;s geocoder</strong> (Android): Ferne sends a
          place&apos;s name or a map location to find where it is. Ferne doesn&apos;t use location permission and
          never reads where you are.
        </li>
        <li><strong>OpenFreeMap:</strong> the map tiles for the area you look at.</li>
        <li><strong>Wikipedia:</strong> a place&apos;s name and location, to show a photo of it.</li>
        <li><strong>Expo:</strong> checks for app updates, sending the app version and platform.</li>
      </ul>

      <h2>5. Who Processes Data for Us</h2>
      <ul>
        <li><strong>OpenAI:</strong> reads imported posts to find places. Under OpenAI&apos;s API terms, this data isn&apos;t used to train its models.</li>
        <li><strong>Vercel, Supabase and Upstash:</strong> host our server, its database (with shared lists) and the import counters and cache.</li>
        <li><strong>Sentry:</strong> error reports from our server.</li>
        <li><strong>RevenueCat:</strong> manages Ferne Pro purchases.</li>
        <li><strong>Apple and Google:</strong> Sign in with Apple, App Attest, Play Integrity, app stores and payments.</li>
      </ul>
      <p>
        Some of these providers are in the USA. When data goes outside the EEA, it&apos;s covered by the EU-US Data
        Privacy Framework where the provider is certified, or by the EU Standard Contractual Clauses.
      </p>

      <h2>6. Your Rights</h2>
      <p>
        You can ask us for a copy of your data, to correct or delete it, to limit or object to how we use it, or to
        receive it in a portable format. Email <a href={`mailto:${supportEmail}`}>{supportEmail}</a> and we&apos;ll reply within a month.
      </p>
      <p>
        If you share lists, you can change your name and delete your account in Ferne&apos;s settings. The rest of
        Ferne has no account, so we usually can&apos;t tell which device ID is yours, and most of what we
        hold isn&apos;t linked to you at all. To start fresh, delete Ferne. On iPhone, the device ID is stored in the
        keychain and can survive a reinstall. Tell us and we&apos;ll delete it.
      </p>
      <p>
        You can complain to{" "}
        <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer">Datatilsynet</a>, the
        Norwegian Data Protection Authority, or to the authority where you live.
      </p>

      <h2>7. Children</h2>
      <p>Ferne isn&apos;t meant for children under 13, and we don&apos;t knowingly process their data.</p>

      <h2>8. Changes to This Policy</h2>
      <p>If we change how Ferne uses data, we&apos;ll update this page and tell you in the app before the change applies.</p>

      <h2>9. Contact</h2>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/ferne/terms-of-service"} rel="noopener noreferrer">
          Terms of Service
        </a>
      </p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="ferne" type="privacy-policy" title="Personvernerklæring" date="Oppdatert i desember 2026"
      intro={<>
        <p>
          Ferne lagrer stedene dine på telefonen. Appen har ingen annonser, analyse eller sporing. Du trenger bare en konto hvis du deler en liste med venner. Når du importerer et innlegg, sender vi tekst og bilder fra innlegget til serveren vår for å finne stedene. Her forklarer vi hvordan det fungerer og hva annet Ferne sender over nettet.
        </p>
      </>}>
      <h2 id="who-we-are">1. Hvem vi er</h2>
      <p>Ferne leveres av {businessName}, org.nr. {orgNumber}, som driver under navnet BySaether. Vi er behandlingsansvarlig.</p>
      <p>Forretningsadresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt for personvern <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>

      <h2 id="what-stays-on-your-phone">2. Dette blir på telefonen</h2>
      <p>
        Steder, notater, «besøkt»-markeringer, forsidebilder og miniatyrbilder lagres bare på telefonen din. Vi kan ikke se dem. Unntaket er steder du legger på en liste du deler med venner (se punkt 3). Sikkerhetskopier og eksporterte lister er filer du selv lagrer eller deler. Sletter du Ferne, slettes de lokale dataene.
      </p>

      <h2 id="what-we-process-and-why">3. Hva vi behandler og hvorfor</h2>
      <h3><strong>Innlegg du importerer</strong></h3>
      <ul>
        <li>
          Når du importerer et innlegg, sender Ferne lenken, bildeteksten, tittelen, stedsmerket og forsidebildet til serveren vår på <strong>api.bysaether.com</strong>, som bruker en KI-tjeneste til å finne stedene i innlegget.
        </li>
        <li>
          Hvis innlegget inneholder flere bilder, kan Ferne også sende bildene for å finne stedene de viser. Skriver du et hint eller markerer et sted som feil, sender Ferne også disse opplysningene.
        </li>
        <li>
          Når du spør Ferne om et sted under «Legg til» eller ber om å få rettet et lagret sted, sendes det du skriver på samme måte, sammen med stedsnavnet og eventuelt det opprinnelige innlegget.
        </li>
        <li>
          Ferne informerer deg første gang, før noe sendes. Velger du «Ikke nå», sendes ingenting.
        </li>
        <li>
          Serveren lagrer lenken og stedene som ble funnet, slik at flere brukere kan få samme resultat uten at innlegget behandles på nytt. Opplysningene lagres så lenge de er nyttige, uten kobling til deg eller enheten din. Resultater fra hint og rettelser lagres ikke.
        </li>
        <li>Behandlingsgrunnlaget er avtalen med deg. Vi gjør det du ba Ferne om.</li>
      </ul>
      <h3><strong>Lister du deler med venner</strong></h3>
      <ul>
        <li>
          For å opprette eller bli med på en delt liste må du bruke «Logg på med Apple». Vi lagrer ID-en Apple gir oss og navnet vennene dine ser. Dette er fornavnet ditt fra Apple eller navnet du endrer det til. Vi ber ikke om e-postadressen din.
        </li>
        <li>
          Vi lagrer navnet på hver delte liste og hvem som er med, på serveren vår. For hvert sted lagrer vi navn, by, land, kategori, kartposisjon, lenke til det opprinnelige innlegget og hvem som la det til. Notater, «besøkt»-markeringer og bilder deles aldri.
        </li>
        <li>
          Alle på listen ser disse opplysningene. Alle med invitasjonslenken kan se listenavnet, stedene med lenker til innlegg, antall deltakere og navnet på personen som opprettet listen. Den som opprettet listen, kan deaktivere lenken.
        </li>
        <li>
          Vi beholder opplysningene til du fjerner dem. Velg «Slett konto» i innstillingene i Ferne for å slette navn og innlogging og forlate alle lister. Listene du opprettet, går til neste deltaker eller slettes hvis du var alene på listen. Steder du la til på andres lister, blir stående uten navnet ditt.
        </li>
        <li>Behandlingsgrunnlaget er avtalen med deg. Vi gjør det du ba Ferne om.</li>
      </ul>
      <h3><strong>En tilfeldig enhets-ID</strong></h3>
      <ul>
        <li>
          Første gang Ferne kontakter serveren vår, oppretter appen en tilfeldig enhets-ID. Apple App Attest eller Google Play Integrity kontrollerer at forespørslene kommer fra den ekte appen.
        </li>
        <li>
          Vi bruker enhets-ID-en til å telle importer mot dagsgrensen og logge om et innlegg var kjent fra før og hvor mange steder vi fant ved hver import. Loggene inneholder ikke selve innlegget, og vi sletter dem etter 90 dager.
        </li>
        <li>Behandlingsgrunnlaget er vår berettigede interesse i å holde kostnadene nede og hindre misbruk.</li>
      </ul>
      <h3><strong>Serverlogger og feil</strong></h3>
      <ul>
        <li>
          Serveren registrerer IP-adresse, appversjon, tidspunkt for forespørsler og feilrapporter for å ivareta sikkerheten og rette feil. Serverlogger lagres i opptil 30 dager.
        </li>
        <li>Behandlingsgrunnlaget er berettiget interesse.</li>
      </ul>
      <h3><strong>Kjøp av Ferne Pro</strong></h3>
      <ul>
        <li>
          Når du åpner betalingssiden, kjøper eller gjenoppretter Ferne Pro, behandler RevenueCat, Apple eller Google kjøpsstatusen din og en anonym bruker-ID for appen.
        </li>
        <li>Behandlingsgrunnlaget er avtalen med deg og lovpålagt bokføringsplikt.</li>
      </ul>
      <h3><strong>E-post til brukerstøtte</strong></h3>
      <ul>
        <li>Hvis du sender oss e-post, bruker vi e-postadressen din og det du skriver til å svare deg.</li>
        <li>Behandlingsgrunnlaget er berettiget interesse.</li>
      </ul>
      <p>
        Vi selger ikke opplysningene dine, bruker dem ikke til annonser og lager ingen profiler. KI-tjenesten får verken enhets-ID-en eller IP-adressen din fra oss.
      </p>

      <h2 id="services-your-phone-contacts-directly">4. Tjenester telefonen kontakter direkte</h2>
      <p>
        Noen funksjoner henter data direkte fra andre tjenester. Disse ser IP-adressen din og hva du ba om. Deres egne personvernerklæringer gjelder.
      </p>
      <ul>
        <li>
          <strong>Nettstedet med innlegget</strong> (Instagram, TikTok, Facebook og andre). Ferne åpner den offentlige siden for å lese innlegget uten å logge inn.
        </li>
        <li>
          <strong>Apple Kart</strong> (iOS) eller <strong>Googles geokodingstjeneste</strong> (Android). Ferne sender et stedsnavn eller en kartposisjon for å finne stedet. Ferne ber ikke om stedstilgang og leser aldri av hvor du er.
        </li>
        <li><strong>OpenFreeMap</strong> leverer kartutsnitt for området du ser på.</li>
        <li><strong>Wikipedia</strong> mottar navn og posisjon for et sted for å vise et bilde av det.</li>
        <li><strong>Expo</strong> ser etter appoppdateringer og mottar appversjon og plattform.</li>
      </ul>

      <h2 id="who-processes-data-for-us">5. Hvem som behandler opplysninger for oss</h2>
      <ul>
        <li><strong>OpenAI</strong> leser importerte innlegg for å finne steder. Ifølge OpenAIs API-vilkår brukes ikke opplysningene til å trene modellene deres.</li>
        <li><strong>Vercel, Supabase og Upstash</strong> drifter serveren, databasen med delte lister, importtellerne og mellomlageret.</li>
        <li><strong>Sentry</strong> tar imot feilrapporter fra serveren.</li>
        <li><strong>RevenueCat</strong> administrerer kjøp av Ferne Pro.</li>
        <li><strong>Apple og Google</strong> leverer Logg på med Apple, App Attest, Play Integrity, appbutikker og betalingstjenester.</li>
      </ul>
      <p>
        Enkelte leverandører holder til i USA. Overføringer utenfor EØS dekkes av personvernrammeverket mellom EU og USA når leverandøren er sertifisert, eller av EUs standard personvernbestemmelser.
      </p>

      <h2 id="your-rights">6. Rettighetene dine</h2>
      <p>
        Du kan be om en kopi av opplysningene dine, få dem rettet eller slettet, be om begrensning av eller protestere mot behandlingen eller få opplysningene i et flyttbart format. Send e-post til <a href={`mailto:${supportEmail}`}>{supportEmail}</a>, så svarer vi innen én måned.
      </p>
      <p>
        Hvis du deler lister, kan du endre navnet ditt og slette kontoen i innstillingene i Ferne. Resten av appen krever ingen konto. Derfor vet vi vanligvis ikke hvilken enhets-ID som er din, og de fleste opplysningene er ikke knyttet til deg. Slett Ferne for å starte på nytt. På iPhone kan enhets-ID-en bli liggende i nøkkelringen etter ny installasjon. Gi oss beskjed, så sletter vi den.
      </p>
      <p>
        Du kan klage til{" "}
        <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer">Datatilsynet</a> i Norge eller tilsynsmyndigheten der du bor.
      </p>

      <h2 id="children">7. Barn</h2>
      <p>Ferne er ikke beregnet på barn under 13 år. Vi behandler ikke bevisst opplysninger om barn under 13 år.</p>

      <h2 id="changes-to-this-policy">8. Endringer i erklæringen</h2>
      <p>Hvis vi endrer hvordan Ferne bruker opplysninger, oppdaterer vi denne siden og varsler deg i appen før endringen trer i kraft.</p>

      <h2 id="contact">9. Kontakt</h2>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/no/ferne/terms-of-service"} rel="noopener noreferrer">
          Bruksvilkår
        </a>
      </p>
    </LegalDocument>
  );
}
