import { FiChevronRight } from "react-icons/fi";
import LegalDocument from "@/components/LegalDocument"
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codecore/privacy-policy",
  ["Privacy Policy — CodeCore", "CodeCore — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — CodeCore", "CodeCore — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="codecore" type="privacy-policy" title="Privacy Policy" date="Updated January 2025"
      intro={<>
        <p>
          Welcome to CodeCore. We are committed to protecting your privacy and ensuring transparency about how we handle your data.
          This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.
        </p>
      </>}>
      <h2>1. Information We Collect</h2>
      <p>We do not collect data directly. However, our app may use third-party services that collect information for analytics, advertising, and error reporting.</p>
      <h3>Data You Provide</h3>
      <p>All data you generate is stored locally on your device.</p>
      <h3>Automatically Collected Information</h3>
      <p>When you use CodeCore, third-party services may automatically collect:</p>
      <ul>
        <li><strong>Device Information:</strong> Device model, operating system, unique identifiers.</li>
        <li><strong>Usage Data:</strong> How you interact with the app.</li>
        <li><strong>Advertising Data (if applicable):</strong> Your advertising ID for personalized ads.</li>
      </ul>
      <h3>Third-Party Services We Use</h3>
      <h4><strong>Google AdMob</strong> (for ads)</h4>
      <ul>
        <li>AdMob may collect and use your device information to personalize ads.</li>
        <li>You can manage your ad preferences in the app's "Manage My Data" section.</li>
        <li>More about Google's ad data usage: <a href={'https://safety.google/privacy/ads-and-data/'} target="_blank" rel="noopener noreferrer">Google Ad Policies</a></li>
      </ul>
      <h4><strong>Expo</strong></h4>
      <ul>
        <li>Used for app analytics and crash reporting.</li>
      </ul>
      <h4><strong>Embedded WebView</strong> (Opening QR/Barcode Links)</h4>
      <ul>
        <li>When you open a scanned QR code or barcode using the built-in WebView, the website you visit may collect data according to its own privacy policy.</li>
        <li>We <strong>do not control</strong> how these websites handle your data. Please review their privacy policies before entering personal information.</li>
      </ul>
      <h2>2. How We Use Your Information</h2>
      <p>We use the data collected by third-party services to:</p>
      <ul>
        <li>Display advertisements (if applicable).</li>
        <li>Improve app performance and fix issues.</li>
        <li>Understand app usage patterns.</li>
      </ul>
      <h2>3. Your Privacy Choices</h2>
      <p>You have control over how your data is used:</p>
      <h3>Ad Preferences (GDPR & CCPA)</h3>
      <ul>
        <li>If applicable to your region, you will be asked for <strong>consent before personalized ads</strong> are shown.</li>
        <li>You can update your consent in <strong>Settings <FiChevronRight aria-hidden /> Manage My Data</strong> at any time.</li>
        <li>If you opt out, only non-personalized ads will be displayed.</li>
      </ul>
      <h3>App Tracking (iOS Users)</h3>
      <ul>
        <li>Apple requires us to ask for permission before tracking across apps.</li>
        <li>You can allow or deny tracking in your device's settings under <strong>Privacy <FiChevronRight aria-hidden /> Tracking</strong></li>
      </ul>
      <h3>Data Deletion</h3>
      <p>You can reset your preferences or request data deletion in <strong>Settings <FiChevronRight aria-hidden /> Manage My Data.</strong></p>
      <p>If you wish to delete any data collected by third-party services, follow these links:</p>
      <ul>
        <li>Google Ad Preferences: <a href={'https://adssettings.google.com/'} target="_blank" rel="noopener noreferrer">Google Ad Settings</a></li>
      </ul>
      <h2>4. How We Store Your Data</h2>
      <p>We do not store any data on our servers. However, third-party services we use apply industry-standard security measures to protect your information.</p>
      <h2>5. Sharing of Information</h2>
      <p>We do not share, sell, or distribute your personal information with third parties unless required by law.</p>
      <h2>6. Children's Privacy</h2>
      <p>
        CodeCore provides the users <strong>unrestricted web access</strong> via an embedded WebView, which is not protected by parental controls, nor controlled
        or moderated by us. Additionally, the app displays advertisements through Google AdMob, and the ads may contain content suitable for adults.
      </p>
      <h2>7. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="codecore" type="privacy-policy" title="Personvernerklæring" date="Oppdatert i januar 2025"
      intro={<>
        <p>
          Velkommen til CodeCore. Vi vil beskytte personvernet ditt og være åpne om hvordan vi behandler opplysningene dine. Her forklarer vi hva vi samler inn, hvordan vi bruker opplysningene og hvilke rettigheter du har.
        </p>
      </>}>
      <h2 id="information-we-collect">1. Opplysninger vi samler inn</h2>
      <p>Vi samler ikke inn opplysninger direkte. Appen kan bruke tredjepartstjenester som samler inn opplysninger til analyse, annonsering og feilrapportering.</p>
      <h3>Opplysninger du gir oss</h3>
      <p>Alle data du oppretter, lagres lokalt på enheten din.</p>
      <h3>Opplysninger som samles inn automatisk</h3>
      <p>Når du bruker CodeCore, kan tredjepartstjenester automatisk samle inn disse opplysningene.</p>
      <ul>
        <li><strong>Enhetsinformasjon –</strong> Enhetsmodell, operativsystem og unike identifikatorer.</li>
        <li><strong>Bruksdata –</strong> Hvordan du bruker appen.</li>
        <li><strong>Annonsedata (der det er aktuelt) –</strong> Annonse-ID-en din for tilpassede annonser.</li>
      </ul>
      <h3>Tredjepartstjenester vi bruker</h3>
      <h4><strong>Google AdMob</strong> (annonser)</h4>
      <ul>
        <li>AdMob kan samle inn og bruke enhetsinformasjon for å tilpasse annonser.</li>
        <li>Du kan endre annonseinnstillingene under «Administrer dataene mine» i appen.</li>
        <li>Les mer om hvordan Google bruker annonsedata i <a href={'https://safety.google/privacy/ads-and-data/'} target="_blank" rel="noopener noreferrer">Googles retningslinjer for annonser</a></li>
      </ul>
      <h4><strong>Expo</strong></h4>
      <ul>
        <li>Brukes til appanalyse og rapportering av krasj.</li>
      </ul>
      <h4><strong>Innebygd nettleser</strong> (lenker fra QR-koder og strekkoder)</h4>
      <ul>
        <li>Når du åpner en skannet QR-kode eller strekkode i den innebygde nettleseren, kan nettstedet du besøker, samle inn opplysninger i tråd med sin egen personvernerklæring.</li>
        <li>Vi <strong>har ikke kontroll over</strong> hvordan disse nettstedene behandler opplysningene dine. Les personvernerklæringene deres før du oppgir personopplysninger.</li>
      </ul>
      <h2 id="how-we-use-your-information">2. Slik bruker vi opplysningene</h2>
      <p>Vi bruker opplysningene som tredjepartstjenester samler inn, til å</p>
      <ul>
        <li>vise annonser der det er aktuelt</li>
        <li>forbedre ytelsen og rette feil i appen</li>
        <li>forstå hvordan appen brukes</li>
      </ul>
      <h2 id="your-privacy-choices">3. Personvernvalg</h2>
      <p>Du kan selv styre hvordan opplysningene dine brukes.</p>
      <h3>Annonseinnstillinger (GDPR og CCPA)</h3>
      <ul>
        <li>Hvis det gjelder i regionen din, ber vi om <strong>samtykke før vi viser</strong> tilpassede annonser.</li>
        <li>Du kan endre samtykket under <strong>Innstillinger <FiChevronRight aria-hidden /> Administrer dataene mine</strong> når som helst.</li>
        <li>Hvis du takker nei, får du bare annonser som ikke er tilpasset deg.</li>
      </ul>
      <h3>Appsporing på iOS</h3>
      <ul>
        <li>Apple krever at vi ber om tillatelse før vi sporer aktivitet på tvers av apper.</li>
        <li>Du kan tillate eller avvise sporing i enhetens innstillinger under <strong>Personvern <FiChevronRight aria-hidden /> Sporing</strong></li>
      </ul>
      <h3>Sletting av data</h3>
      <p>Du kan tilbakestille valgene dine eller be om sletting under <strong>Innstillinger <FiChevronRight aria-hidden /> Administrer dataene mine.</strong></p>
      <p>Bruk disse lenkene hvis du vil slette opplysninger som tredjepartstjenester har samlet inn.</p>
      <ul>
        <li>Annonsevalg hos Google <a href={'https://adssettings.google.com/'} target="_blank" rel="noopener noreferrer">Googles annonseinnstillinger</a></li>
      </ul>
      <h2 id="how-we-store-your-data">4. Slik lagrer vi opplysningene</h2>
      <p>Vi lagrer ingen data på serverne våre. Tredjepartstjenestene vi bruker, beskytter opplysningene dine med sikkerhetstiltak som følger bransjestandarden.</p>
      <h2 id="sharing-of-information">5. Deling av opplysninger</h2>
      <p>Vi deler, selger eller utleverer ikke personopplysningene dine til tredjeparter med mindre loven krever det.</p>
      <h2 id="children-s-privacy">6. Barns personvern</h2>
      <p>
        CodeCore gir brukerne <strong>ubegrenset tilgang til nettet</strong> gjennom en innebygd nettleser uten foreldrekontroll. Vi kontrollerer eller modererer ikke innholdet. Appen viser også annonser fra Google AdMob som kan inneholde materiale beregnet på voksne.
      </p>
      <h2 id="contact-us">7. Kontakt oss</h2>
      <p>Har du spørsmål om personvernerklæringen, kan du kontakte oss her.</p>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}
