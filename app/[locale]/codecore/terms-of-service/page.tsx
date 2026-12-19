import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codecore/terms-of-service",
  ["Terms of Service — CodeCore", "CodeCore — The terms for using the app, your rights and how purchases work."],
  ["Bruksvilkår — CodeCore", "CodeCore — Vilkår for bruk av appen, rettighetene dine og hvordan kjøp fungerer."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="codecore" type="terms-of-service" title="Terms of Service" date="Updated June 2026"
      intro={<>
        <p>
          These Terms govern your use of CodeCore. By using the app, you agree to these Terms. If you do not agree,
          do not use CodeCore.
        </p>
      </>}>
      <h2>1. Eligibility and Acceptance</h2>
      <p>
        You must be at least 13 years old to use CodeCore. If you use CodeCore for an organization, you confirm you
        are authorized to accept these Terms on its behalf.
      </p>

      <h2>2. App Purpose and Service Scope</h2>
      <p>
        CodeCore is a barcode and QR code utility app. It helps you scan, save, organize, generate, and open codes
        with websites selected or configured by you.
      </p>
      <p>
        CodeCore is provided for personal and productivity use. It does not guarantee that scanned codes, generated
        codes, website results, or third-party pages are accurate, safe, available, or suitable for your purpose.
      </p>

      <h2>3. Codes, Websites, and User Responsibility</h2>
      <p>
        You are responsible for the codes, names, lists, website templates, URLs, and other content you create, scan,
        save, import, or open using CodeCore.
      </p>
      <p>
        If you configure CodeCore to open a scanned value on a third-party website, you are responsible for ensuring
        your use of that website complies with applicable law and the website&apos;s own terms and policies.
      </p>
      <p>
        CodeCore may open websites in an in-app browser or external browser. We do not control third-party websites,
        their content, search results, availability, tracking, security, or policies.
      </p>

      <h2>4. Local Data and Backups</h2>
      <p>
        CodeCore is designed as a local-first app. Codes, lists, history, website templates, and preferences are
        generally stored on your device unless you choose to export, import, share, or open data through another app
        or service.
      </p>
      <p>
        You are responsible for keeping your own backups. Deleting app data, uninstalling the app, resetting your
        device, or importing a backup may permanently change or remove local data.
      </p>

      <h2>5. Code Scanning and Generated Codes</h2>
      <p>
        CodeCore may scan and generate common barcode and QR code formats. Some formats may not be supported by all
        devices, scanners, websites, or third-party systems.
      </p>
      <p>
        You should verify important codes before relying on them, especially for payments, tickets, inventory,
        identity, medical, safety, or business-critical use.
      </p>

      <h2>6. Subscriptions and Billing</h2>
      <p>
        CodeCore may offer a paid subscription called CodeCore Pro. Paid subscriptions are billed through Apple using
        your App Store account. Subscriptions renew automatically unless canceled at least 24 hours before the end of
        the current billing period.
      </p>
      <p>
        You can manage or cancel subscriptions in your Apple account settings. Billing, renewals, trials, and refunds
        are handled by Apple under Apple&apos;s terms and policies.
      </p>

      <h2>7. Advertising</h2>
      <p>
        The free version of CodeCore may show ads. Ads may be provided by third-party advertising services such as
        Google AdMob. Your advertising choices may depend on your device settings, consent choices, region, and
        applicable law.
      </p>
      <p>
        CodeCore Pro removes ads from the app while your subscription is active.
      </p>

      <h2>8. Prohibited Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use CodeCore in violation of applicable law or third-party terms.</li>
        <li>Use CodeCore to create, store, open, or share malicious, deceptive, abusive, or unlawful content.</li>
        <li>Attempt to reverse engineer, exploit, disrupt, or abuse the app or related services.</li>
        <li>Use automation, scraping, or repeated requests to overload or abuse third-party websites through CodeCore.</li>
        <li>Misrepresent generated codes as official, verified, or authorized when they are not.</li>
      </ul>

      <h2>9. Third-Party Services and Dependencies</h2>
      <p>
        Some app features depend on third-party services and platforms, including Apple, RevenueCat, Google AdMob,
        Expo, device camera APIs, in-app browser technology, and websites opened or configured by you.
      </p>
      <p>
        Features may be unavailable, limited, changed, or discontinued if third-party services are unavailable,
        restricted, updated, or removed.
      </p>

      <h2>10. Intellectual Property</h2>
      <p>
        CodeCore software, branding, design, and related materials are owned by BySaether and protected by
        intellectual property laws. These Terms do not transfer ownership rights to you.
      </p>

      <h2>11. Availability and Changes</h2>
      <p>
        We may change, suspend, or discontinue features at any time. We may also update these Terms. Continued use
        after updates means you accept the revised Terms.
      </p>

      <h2>12. Disclaimer of Warranties</h2>
      <p>
        CodeCore is provided on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any
        kind, express or implied, including fitness for a particular purpose, merchantability, non-infringement,
        accuracy, compatibility, and uninterrupted availability.
      </p>

      <h2>13. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, BySaether is not liable for indirect, incidental, special,
        consequential, or punitive damages, or for loss of data, profits, business, subscriptions, access, scanned
        values, saved codes, or website results arising from your use of CodeCore.
      </p>

      <h2>14. Contact</h2>
      <p>If you have questions about these Terms of Service, contact:</p>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/codecore/privacy-policy"} rel="noopener noreferrer">
          Privacy Policy
        </a>
      </p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="codecore" type="terms-of-service" title="Bruksvilkår" date="Oppdatert i juni 2026"
      intro={<>
        <p>
          Disse vilkårene gjelder for bruk av CodeCore. Ved å bruke appen godtar du vilkårene. Hvis du ikke godtar dem, må du la være å bruke CodeCore.
        </p>
      </>}>
      <h2 id="eligibility-and-acceptance">1. Aldersgrense og godkjenning</h2>
      <p>
        Du må være minst 13 år for å bruke CodeCore. Hvis du bruker CodeCore for en organisasjon, bekrefter du at du har fullmakt til å godta vilkårene på vegne av organisasjonen.
      </p>

      <h2 id="app-purpose-and-service-scope">2. Appens formål og omfang</h2>
      <p>
        CodeCore er et verktøy for strekkoder og QR-koder. Du kan skanne, lagre, organisere og lage koder og åpne dem på nettsteder du velger eller setter opp selv.
      </p>
      <p>
        CodeCore er ment for personlig bruk og som arbeidsverktøy. Vi garanterer ikke at skannede eller genererte koder, nettresultater eller tredjepartssider er riktige, trygge, tilgjengelige eller egnet til formålet ditt.
      </p>

      <h2 id="codes-websites-and-user-responsibility">3. Koder, nettsteder og brukeransvar</h2>
      <p>
        Du har ansvar for koder, navn, lister, nettstedsmaler, nettadresser og annet innhold du lager, skanner, lagrer, importerer eller åpner med CodeCore.
      </p>
      <p>
        Hvis du setter opp CodeCore til å åpne en skannet verdi på en tredjeparts nettsted, har du ansvar for å følge gjeldende lov og nettstedets egne vilkår og retningslinjer.
      </p>
      <p>
        CodeCore kan åpne nettsteder i en innebygd eller ekstern nettleser. Vi har ingen kontroll over tredjeparters nettsteder, innhold, søkeresultater, tilgjengelighet, sporing, sikkerhet eller retningslinjer.
      </p>

      <h2 id="local-data-and-backups">4. Lokale data og sikkerhetskopier</h2>
      <p>
        CodeCore er laget for lokal lagring. Koder, lister, historikk, nettstedsmaler og innstillinger lagres vanligvis på enheten din, med mindre du velger å eksportere, importere, dele eller åpne data via en annen app eller tjeneste.
      </p>
      <p>
        Du har selv ansvar for å ta sikkerhetskopier. Hvis du sletter appdata, avinstallerer appen, tilbakestiller enheten eller importerer en sikkerhetskopi, kan lokale data bli endret eller slettet for godt.
      </p>

      <h2 id="code-scanning-and-generated-codes">5. Skanning og generering av koder</h2>
      <p>
        CodeCore kan skanne og lage vanlige strekkode- og QR-kodeformater. Enkelte formater støttes kanskje ikke av alle enheter, skannere, nettsteder eller tredjepartssystemer.
      </p>
      <p>
        Kontroller viktige koder før du stoler på dem, særlig ved betaling, billetter, lagerstyring, identifikasjon, medisinsk bruk, sikkerhet eller forretningskritiske oppgaver.
      </p>

      <h2 id="subscriptions-and-billing">6. Abonnement og betaling</h2>
      <p>
        CodeCore kan tilby et betalt abonnement kalt CodeCore Pro. Apple fakturerer deg via App Store-kontoen din. Abonnementet fornyes automatisk hvis du ikke sier det opp minst 24 timer før inneværende betalingsperiode utløper.
      </p>
      <p>
        Du kan administrere eller si opp abonnementet i innstillingene for Apple-kontoen din. Apple håndterer betaling, fornyelse, prøveperioder og refusjoner etter sine vilkår og retningslinjer.
      </p>

      <h2 id="advertising">7. Annonser</h2>
      <p>
        Gratisversjonen av CodeCore kan vise annonser fra tredjepartstjenester som Google AdMob. Hvilke valg du har, kan avhenge av enhetsinnstillinger, samtykke, region og gjeldende lov.
      </p>
      <p>
        CodeCore Pro fjerner annonser fra appen så lenge abonnementet er aktivt.
      </p>

      <h2 id="prohibited-use">8. Forbudt bruk</h2>
      <p>Du forplikter deg til å avstå fra å</p>
      <ul>
        <li>bruke CodeCore i strid med gjeldende lov eller tredjeparters vilkår</li>
        <li>bruke CodeCore til å lage, lagre, åpne eller dele skadelig, villedende, krenkende eller ulovlig innhold</li>
        <li>forsøke å reversere, utnytte, forstyrre eller misbruke appen eller tilknyttede tjenester</li>
        <li>bruke automatisering, nettskraping eller gjentatte forespørsler til å overbelaste eller misbruke tredjeparters nettsteder via CodeCore</li>
        <li>uriktig fremstille genererte koder som offisielle, verifiserte eller godkjente</li>
      </ul>

      <h2 id="third-party-services-and-dependencies">9. Tjenester og avhengigheter fra tredjeparter</h2>
      <p>
        Noen funksjoner er avhengige av tredjepartstjenester og plattformer, blant annet Apple, RevenueCat, Google AdMob, Expo, enhetens kameragrensesnitt, innebygd nettleserteknologi og nettsteder du åpner eller setter opp.
      </p>
      <p>
        Funksjoner kan bli utilgjengelige, begrenset, endret eller avviklet hvis tredjepartstjenester er utilgjengelige, begrenses, oppdateres eller fjernes.
      </p>

      <h2 id="intellectual-property">10. Immaterielle rettigheter</h2>
      <p>
        BySaether eier programvaren, merkevaren, designet og tilhørende materiale for CodeCore. Disse er vernet av immaterialretten. Vilkårene overfører ingen eiendomsrett til deg.
      </p>

      <h2 id="availability-and-changes">11. Tilgjengelighet og endringer</h2>
      <p>
        Vi kan når som helst endre, stanse eller avvikle funksjoner. Vi kan også oppdatere vilkårene. Fortsetter du å bruke appen etter en oppdatering, godtar du de reviderte vilkårene.
      </p>

      <h2 id="disclaimer-of-warranties">12. Garantifraskrivelse</h2>
      <p>
        CodeCore leveres «som den er» og «når den er tilgjengelig», uten uttrykkelige eller underforståtte garantier. Dette omfatter egnethet til et bestemt formål, salgbarhet, fravær av rettighetsbrudd, nøyaktighet, kompatibilitet og uavbrutt tilgang.
      </p>

      <h2 id="limitation-of-liability">13. Ansvarsbegrensning</h2>
      <p>
        Så langt loven tillater det, er BySaether ikke ansvarlig for indirekte, tilfeldige eller særlige skader, følgeskader, erstatning med straffeformål eller tap av data, fortjeneste, virksomhet, abonnementer, tilgang, skannede verdier, lagrede koder eller nettresultater som følge av bruk av CodeCore.
      </p>

      <h2 id="contact">14. Kontakt</h2>
      <p>Har du spørsmål om bruksvilkårene, kan du kontakte oss her.</p>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/no/codecore/privacy-policy"} rel="noopener noreferrer">
          Personvernerklæring
        </a>
      </p>
    </LegalDocument>
  );
}
