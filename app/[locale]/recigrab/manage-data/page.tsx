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

export const generateMetadata = localizedMetadata("/recigrab/manage-data",
  ["Manage Your Data — ReciGrab", "ReciGrab — Delete recipes, manage AI processing or request access to data."],
  ["Administrer dataene dine — ReciGrab", "ReciGrab — Slett oppskrifter, styr KI-behandling eller be om innsyn i data."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="recigrab" type="manage-data" title="Manage Your Data" date="Updated 15 December 2026"
      intro={<>
        <p>Your saved recipes and your purchase history are managed separately.</p>
      </>}>
      <h2>Remove data from your device</h2>
      <ul>
        <li>Keep a copy of recipes you want to save before deleting anything. Deletion is permanent.</li>
        <li>Delete individual recipes in the app. For the whole library, go to Settings <FiChevronRight aria-hidden /> Handle data <FiChevronRight aria-hidden />
          Delete all data. This removes recipes, authors and categories. Reset preferences is separate.</li>
        <li>Check for pending drafts and shared items separately. To remove local app storage, delete
          the app rather than offloading it. Check backups and exported files separately.</li>
      </ul>
      <h2>Control AI processing</h2>
      <p>
        In version 3, turn off Settings <FiChevronRight aria-hidden /> AI Conversion <FiChevronRight aria-hidden /> Share with OpenAI to prevent new AI requests.
        Incoming shares stay in the draft inbox until you allow processing. You can still enter recipes
        manually. This setting does not delete previous results.
      </p>
      <h2>Request access or deletion</h2>
      <p>
        Email <a href={`mailto:${supportEmail}?subject=ReciGrab%20data%20request`}>{supportEmail}</a>
        {" "}with the subject “ReciGrab data request”. Tell us what you want to do and whether you use
        iOS or Android. If possible, contact us before removing the app so we can help identify your
        records. Never send passwords, payment details or security codes.
      </p>
      <p>
        There is no ReciGrab account to close. We may need more information to verify a request and locate
        device-based records. Removing local data does not erase server usage, purchase or diagnostic
        records. Some records may need to be retained for legal reasons. For a cached public post, include
        the public URL so we can locate it.
      </p>
      <h2>Stop a subscription</h2>
      <p>
        Deleting data or uninstalling ReciGrab does not stop renewal. Cancel through
        {" "}<a href="https://support.apple.com/en-us/118428">Apple</a> or
        {" "}<a href="https://support.google.com/googleplay/answer/7018481">Google Play</a>.
        Restoring purchases restores eligible Pro access only.
      </p>

      <h2>Contact</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/recigrab/privacy-policy">Privacy Policy</Link></p>
      <p><Link href="/recigrab/terms-of-service">Terms of Use</Link></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="recigrab" type="manage-data" title="Administrer dataene dine" date="Oppdatert 15. desember 2026"
      intro={<>
        <p>Lagrede oppskrifter og kjøpshistorikk håndteres hver for seg.</p>
      </>}>
      <h2 id="remove-data-from-your-device">Fjern data fra enheten</h2>
      <ul>
        <li>Ta en kopi av oppskriftene du vil beholde før du sletter noe. Slettingen er permanent.</li>
        <li>Du kan slette enkeltoppskrifter i appen. For å slette hele samlingen går du til Innstillinger <FiChevronRight aria-hidden /> Administrer data <FiChevronRight aria-hidden />
          Slett alle data. Dette fjerner oppskrifter, forfattere og kategorier. Innstillingene tilbakestilles separat.</li>
        <li>Sjekk ventende utkast og delte elementer separat. For å fjerne lokale appdata må du slette appen helt. Det holder ikke å avlaste den. Sjekk også sikkerhetskopier og eksporterte filer.</li>
      </ul>
      <h2 id="control-ai-processing">Styr KI-behandlingen</h2>
      <p>
        I versjon 3 kan du slå av deling under Innstillinger <FiChevronRight aria-hidden /> KI-konvertering <FiChevronRight aria-hidden /> Del med OpenAI for å hindre nye KI-forespørsler. Det du deler med appen, blir liggende i utkast til du tillater behandling. Du kan fortsatt skrive inn oppskrifter selv. Innstillingen sletter ikke tidligere resultater.
      </p>
      <h2 id="request-access-or-deletion">Be om innsyn eller sletting</h2>
      <p>
        Send e-post til <a href={`mailto:${supportEmail}?subject=ReciGrab%20data%20request`}>{supportEmail}</a>
        {" "}med emnet «ReciGrab data request». Fortell hva du vil gjøre og om du bruker iOS eller Android. Kontakt oss helst før du sletter appen, slik at vi lettere kan finne opplysningene dine. Send aldri passord, betalingsopplysninger eller sikkerhetskoder.
      </p>
      <p>
        Det finnes ingen ReciGrab-konto å avslutte. Vi kan trenge flere opplysninger for å bekrefte forespørselen og finne data knyttet til enheten. Sletting av lokale data fjerner ikke opplysninger om bruk, kjøp eller diagnostikk på serveren. Loven kan kreve at vi beholder enkelte opplysninger. Gjelder det et mellomlagret offentlig innlegg, må du ta med den offentlige lenken slik at vi finner det.
      </p>
      <h2 id="stop-a-subscription">Si opp et abonnement</h2>
      <p>
        Abonnementet fornyes selv om du sletter data eller avinstallerer ReciGrab. Si det opp via
        {" "}<a href="https://support.apple.com/no-no/118428">Apple</a> eller
        {" "}<a href="https://support.google.com/googleplay/answer/7018481">Google Play</a>. Gjenoppretting av kjøp gir bare tilbake den Pro-tilgangen du har rett til.
      </p>

      <h2 id="contact">Kontakt</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress.replace("Norway", "Norge")}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/no/recigrab/privacy-policy">Personvernerklæring</Link></p>
      <p><Link href="/no/recigrab/terms-of-service">Bruksvilkår</Link></p>
    </LegalDocument>
  );
}
