import { FiChevronRight } from "react-icons/fi";
import LegalDocument from "@/components/LegalDocument"
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codecore/manage-data",
  ["Manage Your Ad Consent — CodeCore", "CodeCore — How to change or withdraw consent to advertising."],
  ["Samtykke til annonser — CodeCore", "CodeCore — Slik endrer eller trekker du tilbake samtykke til annonser."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="codecore" type="manage-data" title="Manage Your Ad Consent" date="Updated June 2026"
      intro={<>
        <p>CodeCore allows users to manage their ad consent settings at any time from within the app.</p>
      </>}>
      <p>To change or revoke your ad consent:</p>
      <ol>
        <li><strong>Open the CodeCore app.</strong></li>
        <li><strong>Go to Settings <FiChevronRight aria-hidden /> Information.</strong></li>
        <li><strong>Tap the "Ad consent" button to reopen the consent dialog.</strong></li>
      </ol>
      <p>This allows you to update your preferences in accordance with GDPR.</p>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><a href={'/codecore/privacy-policy'} rel="noopener noreferrer">Privacy Policy</a></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="codecore" type="manage-data" title="Samtykke til annonser" date="Oppdatert i juni 2026"
      intro={<>
        <p>Du kan når som helst endre samtykket til annonser i CodeCore.</p>
      </>}>
      <p>Slik endrer eller trekker du tilbake samtykket</p>
      <ol>
        <li><strong>Åpne CodeCore.</strong></li>
        <li><strong>Gå til Innstillinger <FiChevronRight aria-hidden /> Informasjon.</strong></li>
        <li><strong>Trykk på «Samtykke til annonser» for å åpne samtykkevinduet på nytt.</strong></li>
      </ol>
      <p>Her kan du oppdatere valgene dine i samsvar med personvernforordningen (GDPR).</p>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><a href={'/no/codecore/privacy-policy'} rel="noopener noreferrer">Personvernerklæring</a></p>
    </LegalDocument>
  );
}
