import LegalDocument from "@/components/LegalDocument"
import {supportEmail} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/privacy-policy",
  ["Privacy Policy — BySaether", "BySaether — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — BySaether", "BySaether — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="website" type="privacy-policy" title="Privacy Policy" date="Updated 19 December 2026"
      intro={<>
        <p>At BySaether, we respect your privacy and are committed to protecting the personal information you provide us. This Privacy Policy outlines how we collect, use, and safeguard company website data.</p>
      </>}>
      <h2>1. Information We Collect</h2>
      <p>We may collect the following information when you contact us via our contact form:</p>
      <ul>
        <li>Your name</li>
        <li>Your email address</li>
        <li>Your message or inquiry</li>
      </ul>
      <p>To limit spam, the contact service temporarily records the IP address and time of submission attempts. We also use website traffic statistics to understand which pages visitors use.</p>
      <h2>2. How We Use Your Information</h2>
      <p>We use the information you provide solely to respond to your inquiries and improve our services.</p>
      <h2>3. How We Store Your Data</h2>
      <p>Your data is securely stored and will only be accessible to authorized personnel. We do not retain your personal information longer than necessary.</p>
      <h2>4. Sharing of Information</h2>
      <p>We use Mailgun to deliver contact form messages. Vercel hosts this website and provides traffic analytics. We exclude private Ferne invitation pages from analytics. We do not sell personal information. We may disclose information when the law requires it.</p>
      <h2>5. Your Rights</h2>
      <p>You have the right to request access to, correction of, or deletion of your personal data. Please contact us at <a href={`mailto:${supportEmail}`}>{supportEmail}</a> if you wish to exercise these rights.</p>
      <h2>6. Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <p>Email: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="website" type="privacy-policy" title="Personvernerklæring" date="Oppdatert 19. desember 2026"
      intro={<>
        <p>Vi i BySaether respekterer personvernet ditt og beskytter personopplysningene du gir oss. Her forklarer vi hvordan vi samler inn, bruker og beskytter opplysninger på nettstedet vårt.</p>
      </>}>
      <h2 id="information-we-collect">1. Opplysninger vi samler inn</h2>
      <p>Vi mottar opplysningene du fyller ut i kontaktskjemaet.</p>
      <ul>
        <li>Navnet ditt</li>
        <li>E-postadressen din</li>
        <li>Meldingen eller henvendelsen din</li>
      </ul>
      <p>For å begrense søppelpost registrerer kontakttjenesten IP-adressen og tidspunktet for innsendingsforsøk midlertidig. Vi bruker også trafikkstatistikk for å se hvilke sider som blir besøkt.</p>
      <h2 id="how-we-use-your-information">2. Slik bruker vi opplysningene</h2>
      <p>Vi bruker bare opplysningene du gir oss til å svare på henvendelsene dine og forbedre tjenestene våre.</p>
      <h2 id="how-we-store-your-data">3. Slik lagrer vi opplysningene</h2>
      <p>Vi lagrer opplysningene sikkert. Bare autoriserte personer har tilgang. Vi oppbevarer ikke personopplysninger lenger enn nødvendig.</p>
      <h2 id="sharing-of-information">4. Deling av opplysninger</h2>
      <p>Vi bruker Mailgun til å levere meldinger fra kontaktskjemaet. Vercel drifter nettstedet og gir oss trafikkstatistikk. Private invitasjonssider i Ferne er unntatt fra statistikken. Vi selger ikke personopplysninger. Vi kan utlevere opplysninger når loven krever det.</p>
      <h2 id="your-rights">5. Rettighetene dine</h2>
      <p>Du kan be om innsyn i personopplysningene dine og få dem rettet eller slettet. Kontakt oss på <a href={`mailto:${supportEmail}`}>{supportEmail}</a> hvis du vil bruke disse rettighetene.</p>
      <h2 id="contact-us">6. Kontakt oss</h2>
      <p>Har du spørsmål om personvernerklæringen, kan du kontakte oss her.</p>
      <p>E-post <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}
