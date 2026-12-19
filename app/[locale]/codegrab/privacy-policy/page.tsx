import LegalDocument from "@/components/LegalDocument"
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codegrab/privacy-policy",
  ["Privacy Policy — CodeGrab", "CodeGrab — How we process your data and how to exercise your privacy rights."],
  ["Personvernerklæring — CodeGrab", "CodeGrab — Slik behandler vi opplysningene dine og slik bruker du personvernrettighetene dine."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="codegrab" type="privacy-policy" title="Privacy Policy" date="Updated June 2025"
      intro={<>
        <p>
          Welcome to CodeGrab. We are committed to protecting your privacy and ensuring transparency about how we handle your data.
          This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data.
        </p>
      </>}>
      <h2>1. Information We Collect</h2>
      <p>We do not collect or transmit any user data. All actions performed by the extension occur entirely within
        your browser and are never sent to any server.</p>

      <h3>Data You Provide</h3>
      <p>When you save selectors or generate codes, this data is stored locally in your browser via Chrome storage. We
        do not have access to it.</p>

      <h3>Automatically Collected Information</h3>
      <p>CodeGrab does not collect any information automatically. There is no analytics, no tracking, and no usage
        data sent externally.</p>

      <h2>2. How We Use Your Information</h2>
      <p>Since no data is collected, there is no data to use, share, or analyze. All functionality is local and
        private.</p>

      <h2>3. Your Privacy Choices</h2>
      <p>All data remains within your browser. If you wish to reset stored selectors or preferences, you may clear
        extension data from Chrome's settings at any time.</p>

      <h2>4. How We Store Your Data</h2>
      <p>Data is stored locally in your browser's extension storage. We do not transmit or store anything on remote
        servers.</p>

      <h2>5. Sharing of Information</h2>
      <p>We do not share, sell, or distribute your personal information to anyone. CodeGrab is a fully client-side
        tool with no backend communication.</p>

      <h2>6. Third-party Libraries</h2>
      <p>We use the following open-source libraries, all included locally in the extension:</p>
      <ul>
        <li><a href="https://github.com/antonmedv/finder" target="_blank">medv/finder</a></li>
        <li><a href="https://github.com/lindell/JsBarcode" target="_blank">JsBarcode</a></li>
        <li><a href="https://github.com/davidshimjs/qrcodejs" target="_blank">QRCode.js</a></li>
      </ul>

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
    <LegalDocument norwegian product="codegrab" type="privacy-policy" title="Personvernerklæring" date="Oppdatert i juni 2025"
      intro={<>
        <p>
          Velkommen til CodeGrab. Vi vil beskytte personvernet ditt og være åpne om hvordan vi behandler opplysningene dine. Her forklarer vi hva vi samler inn, hvordan vi bruker opplysningene og hvilke rettigheter du har.
        </p>
      </>}>
      <h2 id="information-we-collect">1. Opplysninger vi samler inn</h2>
      <p>Vi samler ikke inn eller overfører brukerdata. Alt utvidelsen gjør, skjer i nettleseren din. Ingenting sendes til en server.</p>

      <h3>Opplysninger du gir oss</h3>
      <p>Når du lagrer selektorer eller lager koder, lagres dataene lokalt i Chrome. Vi har ikke tilgang til dem.</p>

      <h3>Opplysninger som samles inn automatisk</h3>
      <p>CodeGrab samler ikke inn opplysninger automatisk. Vi analyserer eller sporer ikke bruken, og ingen bruksdata sendes ut av nettleseren.</p>

      <h2 id="how-we-use-your-information">2. Slik bruker vi opplysningene</h2>
      <p>Siden vi ikke samler inn data, har vi heller ingen data å bruke, dele eller analysere. Alt skjer lokalt og privat.</p>

      <h2 id="your-privacy-choices">3. Personvernvalg</h2>
      <p>Alle data forblir i nettleseren. Du kan når som helst nullstille lagrede selektorer eller valg ved å slette utvidelsens data i Chrome-innstillingene.</p>

      <h2 id="how-we-store-your-data">4. Slik lagrer vi opplysningene</h2>
      <p>Dataene lagres lokalt i nettleserens lagringsområde for utvidelser. Vi sender ikke data til eksterne servere og lagrer heller ingenting der.</p>

      <h2 id="sharing-of-information">5. Deling av opplysninger</h2>
      <p>Vi deler, selger eller utleverer ikke personopplysningene dine til noen. CodeGrab kjører utelukkende i nettleseren og kommuniserer ikke med noen server.</p>

      <h2 id="third-party-libraries">6. Biblioteker fra tredjeparter</h2>
      <p>Følgende biblioteker med åpen kildekode ligger lokalt i utvidelsen.</p>
      <ul>
        <li><a href="https://github.com/antonmedv/finder" target="_blank">medv/finder</a></li>
        <li><a href="https://github.com/lindell/JsBarcode" target="_blank">JsBarcode</a></li>
        <li><a href="https://github.com/davidshimjs/qrcodejs" target="_blank">QRCode.js</a></li>
      </ul>

      <h2 id="contact-us">7. Kontakt oss</h2>
      <p>Har du spørsmål om personvernerklæringen, kan du kontakte oss her.</p>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
    </LegalDocument>
  );
}
