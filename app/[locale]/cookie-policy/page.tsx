import LegalDocument from "@/components/LegalDocument"
import {supportEmail} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/cookie-policy",
  ["Cookie Policy — BySaether", "BySaether — Which cookies the website uses and how to manage them."],
  ["Informasjonskapsler — BySaether", "BySaether — Hvilke informasjonskapsler vi bruker og hvordan du administrerer dem."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="website" type="cookie-policy" title="Cookie Policy" date="Updated January 2025"
      intro={<>
        <p>BySaether uses cookies to ensure the proper functioning and security of our website.</p>
      </>}>
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files placed on your device to improve your experience while using the website.</p>
      <h2>Types of Cookies We Use</h2>
      <ul>
        <li><strong>Essential Cookies:</strong> These cookies are required for the website to function properly and are provided by our hosting platform.</li>
      </ul>
      <h2>How We Use Cookies</h2>
      <p>We do not use cookies for tracking or analytics purposes. Cookies set by our website are essential and only used for performance and security.</p>
      <h2>Managing Cookies</h2>
      <p>You can configure your browser settings to block or delete cookies. However, this may affect the website's functionality.</p>
      <h2>Contact Us</h2>
      <p>If you have questions about our cookie usage, contact us at:</p>
      <p>Email: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="website" type="cookie-policy" title="Informasjonskapsler" date="Oppdatert i januar 2025"
      intro={<>
        <p>BySaether bruker informasjonskapsler for at nettstedet skal fungere som det skal og være trygt å bruke.</p>
      </>}>
      <h2 id="what-are-cookies">Hva er informasjonskapsler?</h2>
      <p>Informasjonskapsler er små tekstfiler som lagres på enheten din for å gjøre nettstedet enklere å bruke.</p>
      <h2 id="types-of-cookies-we-use">Hvilke informasjonskapsler bruker vi?</h2>
      <ul>
        <li>Plattformen som drifter nettstedet, leverer <strong>nødvendige informasjonskapsler</strong> for at sidene skal fungere.</li>
      </ul>
      <h2 id="how-we-use-cookies">Slik bruker vi informasjonskapsler</h2>
      <p>Vi bruker ikke informasjonskapsler til sporing eller analyse. Nettstedet setter bare nødvendige informasjonskapsler av hensyn til ytelse og sikkerhet.</p>
      <h2 id="managing-cookies">Administrer informasjonskapsler</h2>
      <p>Du kan blokkere eller slette informasjonskapsler i nettleserens innstillinger. Det kan påvirke hvordan nettstedet fungerer.</p>
      <h2 id="contact-us">Kontakt oss</h2>
      <p>Har du spørsmål om bruk av informasjonskapsler, kan du kontakte oss her.</p>
      <p>E-post <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}
