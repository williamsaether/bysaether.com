import Link from "next/link";
import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/recigrab/terms-of-service",
  ["Terms of Use — ReciGrab", "ReciGrab — The terms for using the app, your rights and how purchases work."],
  ["Bruksvilkår — ReciGrab", "ReciGrab — Vilkår for bruk av appen, rettighetene dine og hvordan kjøp fungerer."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="recigrab" type="terms-of-service" title="Terms of Use" date="Updated 15 December 2026"
      intro={<>
        <p>These Terms of Use cover ReciGrab and its online services provided by {businessName}.</p>
      </>}>
      <h2>Using ReciGrab</h2>
      <p>
        By using ReciGrab you agree to these terms. You must be at least 13 and have permission from a
        parent or guardian where required. ReciGrab is for personal, non-commercial use. Our software,
        design and branding belong to us or our licensors. You keep your rights in your own content.
      </p>
      <p>
        Only import material you have permission to use. Follow the source platform’s rules and respect
        creators’ rights. Importing a recipe does not give you permission to republish it. Use public
        links only. We may reuse source details to serve other imports of the same link.
      </p>
      <h2>Review before cooking</h2>
      <p>
        Scans, AI conversions, fixes, translations and serving adjustments can omit ingredients or introduce
        errors. Check quantities, allergens, temperatures and cooking times against a reliable source.
        ReciGrab does not provide medical or dietary advice. Keep an eye on cooking even when using timers.
      </p>
      <h2>Free and Pro in version 3</h2>
      <ul>
        <li>Free includes 15 starter AI recipes, then 3 per calendar month, and 3 AI fixes per recipe.</li>
        <li>Pro includes 20 AI recipes per day, 10 AI fixes per recipe and translation of saved recipes.</li>
      </ul>
      <p>
        Allowances are tracked by device. Daily and monthly periods follow UTC. A successful first AI
        conversion counts even if you discard the draft. Saving a link without AI does not use an AI recipe.
        Link reads and AI requests also have service protection limits. Do not bypass limits, automate bulk
        extraction or interfere with the service. Earlier versions may use different limits.
      </p>
      <h2>Purchases and renewals</h2>
      <p>
        Check the price, currency, billing period and available options in the App Store or Google Play
        purchase sheet before confirming. The store charges your account. Monthly and yearly subscriptions
        renew automatically until canceled. Cancel before the renewal deadline shown by your store.
        A lifetime purchase, where offered, is a single payment for ReciGrab Pro with no recurring charge.
        The same Pro usage limits apply. Buying lifetime does not automatically cancel a subscription.
      </p>
      <p>
        Manage or cancel through <a href="https://support.apple.com/en-us/118428">Apple subscriptions</a>
        {" "}or <a href="https://support.google.com/googleplay/answer/7018481">Google Play subscriptions</a>.
        Deleting the app does not cancel billing. You normally retain access until the paid period ends.
        Your locally saved recipes remain accessible on Free. To restore eligible purchases, use the same
        store account and choose Restore purchases in Settings. For refunds, contact the store that billed
        you or contact us for help. Your statutory rights still apply.
      </p>
      <h2>Availability and your rights</h2>
      <p>
        Keep copies of important recipes. Restoring a purchase does not restore a local library.
        Imports, AI and purchase verification depend on online services. Source posts can change or disappear.
        We may update the service and these terms and will provide notice of material changes as required.
        Nothing here limits mandatory consumer rights, remedies or liability under applicable law.
      </p>
      <p>
        The <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple Standard EULA</a>
        {" "}also applies to the app license on Apple platforms where applicable.
      </p>

      <h2>Contact</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/recigrab/privacy-policy">Privacy Policy</Link></p>
      <p><Link href="/recigrab/manage-data">Manage Your Data</Link></p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="recigrab" type="terms-of-service" title="Bruksvilkår" date="Oppdatert 15. desember 2026"
      intro={<>
        <p>Disse bruksvilkårene gjelder for ReciGrab og nettjenestene som leveres av {businessName}.</p>
      </>}>
      <h2 id="using-recigrab">Bruk av ReciGrab</h2>
      <p>
        Ved å bruke ReciGrab godtar du vilkårene. Du må være minst 13 år og ha tillatelse fra forelder eller verge der det kreves. ReciGrab er til personlig, ikke-kommersiell bruk. Vi eller lisensgiverne våre eier programvaren, designet og merkevaren. Du beholder rettighetene til ditt eget innhold.
      </p>
      <p>
        Importer bare materiale du har lov til å bruke. Følg reglene på kildeplattformen og respekter opphavernes rettigheter. Import av en oppskrift gir deg ikke tillatelse til å publisere den på nytt. Bruk bare offentlige lenker. Vi kan gjenbruke opplysninger om kilden ved andre importer av samme lenke.
      </p>
      <h2 id="review-before-cooking">Kontroller oppskriften før du lager mat</h2>
      <p>
        Skanning, KI-konvertering, rettelser, oversettelser og endring av porsjoner kan føre til feil eller utelate ingredienser. Sjekk mengder, allergener, temperaturer og tilberedningstider mot en pålitelig kilde. ReciGrab gir ikke medisinske råd eller kostholdsråd. Følg med på matlagingen selv om du bruker tidtakere.
      </p>
      <h2 id="free-and-pro-in-version-3">Gratis og Pro i versjon 3</h2>
      <ul>
        <li>Gratisversjonen gir deg 15 KI-oppskrifter ved oppstart, deretter 3 per kalendermåned og 3 KI-rettelser per oppskrift.</li>
        <li>Pro gir deg 20 KI-oppskrifter per dag, 10 KI-rettelser per oppskrift og oversettelse av lagrede oppskrifter.</li>
      </ul>
      <p>
        Kvotene følger enheten. Døgn og måneder følger UTC. Første vellykkede KI-konvertering teller selv om du forkaster utkastet. Lagring av en lenke uten KI bruker ingen KI-oppskrift. Vi har også grenser for lenkelesing og KI-forespørsler for å beskytte tjenesten. Du må ikke omgå grensene, automatisere masseuthenting eller forstyrre tjenesten. Eldre versjoner kan ha andre grenser.
      </p>
      <h2 id="purchases-and-renewals">Kjøp og fornyelse</h2>
      <p>
        Sjekk pris, valuta, betalingsperiode og tilgjengelige valg i kjøpsvinduet i App Store eller Google Play før du bekrefter. Butikken belaster kontoen din. Måneds- og årsabonnementer fornyes automatisk til du sier dem opp. Si opp før fristen som vises i butikken. Der vi tilbyr livstidstilgang, betaler du én gang for ReciGrab Pro uten gjentakende trekk. De samme bruksgrensene for Pro gjelder. Kjøp av livstidstilgang avslutter ikke et eksisterende abonnement automatisk.
      </p>
      <p>
        Administrer eller si opp abonnementet via <a href="https://support.apple.com/no-no/118428">abonnementer hos Apple</a>
        {" "}eller <a href="https://support.google.com/googleplay/answer/7018481">abonnementer i Google Play</a>. Å slette appen stopper ikke betalingen. Du beholder vanligvis tilgangen ut perioden du har betalt for. Lokalt lagrede oppskrifter er fortsatt tilgjengelige i gratisversjonen. For å gjenopprette kvalifiserte kjøp bruker du samme butikkonto og velger «Gjenopprett kjøp» i innstillingene. Kontakt butikken som belastet deg for refusjon, eller be oss om hjelp. Du beholder de lovfestede rettighetene dine.
      </p>
      <h2 id="availability-and-your-rights">Tilgjengelighet og rettighetene dine</h2>
      <p>
        Ta kopier av viktige oppskrifter. Gjenoppretting av kjøp gjenoppretter ikke en lokal oppskriftssamling. Import, KI og kjøpskontroll avhenger av nettjenester. Opprinnelige innlegg kan endres eller forsvinne. Vi kan oppdatere tjenesten og vilkårene og varsler om vesentlige endringer der det kreves. Ingenting her begrenser ufravikelige forbrukerrettigheter, rettsmidler eller ansvar etter gjeldende lov.
      </p>
      <p>
        På Apple-plattformer gjelder også <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apples standard lisensavtale (EULA)</a>
        {" "}for appen der det er aktuelt.
      </p>

      <h2 id="contact">Kontakt</h2>
      <p>{businessName} · Org.nr. {orgNumber}</p>
      <p>{businessAddress.replace("Norway", "Norge")}</p>
      <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p><Link href="/no/recigrab/privacy-policy">Personvernerklæring</Link></p>
      <p><Link href="/no/recigrab/manage-data">Administrer dataene dine</Link></p>
    </LegalDocument>
  );
}
