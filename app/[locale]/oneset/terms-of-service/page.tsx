import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/oneset/terms-of-service",
  ["Terms of Service — OneSet", "OneSet — The terms for using the app, your rights and how purchases work."],
  ["Bruksvilkår — OneSet", "OneSet — Vilkår for bruk av appen, rettighetene dine og hvordan kjøp fungerer."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="oneset" type="terms-of-service" title="Terms of Service" date="Updated June 2026"
      intro={<>
        <p>
          These Terms govern your use of OneSet. By using the app or starting a subscription, you agree to these Terms.
        </p>
      </>}>
      <h2>1. Who the Contract Is With</h2>
      <p>These Terms are between you and {businessName}, Org.nr: {orgNumber}.</p>
      <p>Business address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>

      <h2>2. What OneSet Is</h2>
      <p>
        OneSet is a fitness and habit support app that helps users organize and track training routines, workouts,
        sets, and related progress. Subscription features unlock the paid functionality described in the app before
        purchase.
      </p>

      <h2>3. Eligibility and Use Rules</h2>
      <p>
        You must be at least 13 years old to use OneSet. You agree to use OneSet lawfully and not to abuse, disrupt,
        reverse engineer, copy, resell, or interfere with the app, subscription system, or related services except
        where such restrictions are not permitted by law.
      </p>

      <h2>4. Subscriptions</h2>
      <p>
        OneSet subscriptions are sold through Apple App Store in-app purchase. The subscription period, price,
        included features, and any trial or promotional offer are shown in the app and Apple purchase sheet before
        you confirm payment.
      </p>
      <p>
        Subscriptions renew automatically unless canceled at least 24 hours before the end of the current billing
        period. Payment is charged to your Apple account at confirmation of purchase and for renewals according to
        Apple&apos;s subscription terms.
      </p>
      <p>
        You can manage, cancel, or restore subscriptions through your Apple account settings. Access to paid features
        continues until the end of the paid period unless Apple&apos;s terms or applicable law provide otherwise.
      </p>

      <h2>5. Trials and Promotional Offers</h2>
      <p>
        If OneSet offers a free trial, introductory price, or promotion, the specific terms are shown before purchase.
        Unless canceled before the trial or promotional period ends, the subscription converts to a paid auto-renewing
        subscription at the shown price.
      </p>

      <h2>6. Refunds</h2>
      <p>
        Apple handles App Store billing and refund requests. To request a refund, use Apple&apos;s refund process or
        your Apple account purchase history. We cannot guarantee that Apple will approve a refund.
      </p>

      <h2>7. License and Intellectual Property</h2>
      <p>
        OneSet software, design, branding, and related content are owned by {businessName} or its licensors. We grant
        you a limited, personal, non-transferable, non-exclusive license to use OneSet for its intended purpose under
        these Terms and Apple&apos;s usage rules.
      </p>

      <h2>8. Health and Fitness Disclaimer</h2>
      <p>
        OneSet is for habit, workout, and fitness support only. It is not medical advice, diagnosis, treatment, or a
        substitute for professional health guidance. You are responsible for exercising safely and consulting a
        qualified professional before starting or changing a fitness program if needed.
      </p>

      <h2>9. Availability and Changes</h2>
      <p>
        We may update, modify, suspend, or discontinue features where reasonably necessary. We do not guarantee that
        OneSet will be uninterrupted, error-free, or available on every device or operating system version.
      </p>

      <h2>10. Termination</h2>
      <p>
        We may suspend or terminate access if you materially breach these Terms, abuse the app or subscription system,
        infringe rights, or create legal, security, or operational risk. You may stop using OneSet at any time and
        cancel subscriptions through Apple.
      </p>

      <h2>11. Disclaimers</h2>
      <p>
        To the extent permitted by law, OneSet is provided on an &quot;as is&quot; and &quot;as available&quot; basis
        without warranties of any kind, including implied warranties of merchantability, fitness for a particular
        purpose, non-infringement, and uninterrupted availability.
      </p>

      <h2>12. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, {businessName} is not liable for indirect, incidental, special,
        consequential, or punitive damages, or for loss of data, profits, business, or fitness outcomes arising from
        your use of OneSet.
      </p>

      <h2>13. Consumer Rights</h2>
      <p>
        Nothing in these Terms limits mandatory consumer rights that cannot be waived under the laws of your country
        of residence, including rights available to EU/EEA and UK consumers.
      </p>

      <h2>14. Governing Law and Venue</h2>
      <p>
        These Terms are governed by Norwegian law, except where mandatory consumer protection laws in your country of
        residence require otherwise. Courts in Norway will have venue unless mandatory local law gives you the right
        to bring claims elsewhere.
      </p>

      <h2>15. Changes to These Terms</h2>
      <p>
        We may update these Terms when OneSet, subscription features, providers, or legal requirements change. Material
        changes will be communicated through the app, the website, or another appropriate channel.
      </p>

      <h2>16. Contact</h2>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/oneset/privacy-policy"} rel="noopener noreferrer">
          Privacy Policy
        </a>
      </p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="oneset" type="terms-of-service" title="Bruksvilkår" date="Oppdatert i juni 2026"
      intro={<>
        <p>
          Disse vilkårene gjelder for bruk av OneSet. Ved å bruke appen eller starte et abonnement godtar du vilkårene.
        </p>
      </>}>
      <h2 id="who-the-contract-is-with">1. Avtalepartene</h2>
      <p>Avtalen inngås mellom deg og {businessName}, org.nr. {orgNumber}.</p>
      <p>Forretningsadresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>

      <h2 id="what-oneset-is">2. Hva er OneSet?</h2>
      <p>
        OneSet er en trenings- og vaneapp som hjelper deg å organisere og følge med på treningsrutiner, økter, sett og fremgang. Abonnementet gir tilgang til de betalte funksjonene som beskrives i appen før kjøpet.
      </p>

      <h2 id="eligibility-and-use-rules">3. Aldersgrense og regler for bruk</h2>
      <p>
        Du må være minst 13 år for å bruke OneSet. Du skal bruke OneSet på lovlig vis. Du må ikke misbruke, forstyrre, reversere, kopiere, videreselge eller på annen måte gripe inn i appen, abonnementssystemet eller tilknyttede tjenester, med mindre loven forbyr slike begrensninger.
      </p>

      <h2 id="subscriptions">4. Abonnement</h2>
      <p>
        Du kjøper abonnement på OneSet i appen via Apples App Store. Periode, pris, inkluderte funksjoner og eventuelle prøveperioder eller kampanjer vises i appen og i Apples kjøpsvindu før du bekrefter betalingen.
      </p>
      <p>
        Abonnementet fornyes automatisk hvis du ikke sier det opp minst 24 timer før inneværende betalingsperiode utløper. Apple-kontoen belastes når du bekrefter kjøpet og ved fornyelse i henhold til Apples abonnementsvilkår.
      </p>
      <p>
        Du kan administrere, si opp eller gjenopprette abonnementet i innstillingene for Apple-kontoen. Du beholder tilgangen til betalte funksjoner ut perioden du har betalt for, med mindre annet følger av Apples vilkår eller gjeldende lov.
      </p>

      <h2 id="trials-and-promotional-offers">5. Prøveperioder og kampanjer</h2>
      <p>
        Hvis OneSet tilbyr en gratis prøveperiode, introduksjonspris eller kampanje, vises vilkårene før kjøpet. Hvis du ikke sier opp før perioden utløper, går abonnementet over til et betalt abonnement med automatisk fornyelse til oppgitt pris.
      </p>

      <h2 id="refunds">6. Refusjoner</h2>
      <p>
        Apple håndterer betaling og refusjoner i App Store. Du kan be om refusjon gjennom Apples refusjonsordning eller kjøpshistorikken på Apple-kontoen. Vi kan ikke garantere at Apple innvilger refusjon.
      </p>

      <h2 id="license-and-intellectual-property">7. Lisens og immaterielle rettigheter</h2>
      <p>
        Programvaren, designet, merkevaren og tilhørende innhold for OneSet eies av {businessName} eller lisensgiverne deres. Vi gir deg en begrenset, personlig, ikke-overførbar og ikke-eksklusiv lisens til å bruke OneSet som tiltenkt i samsvar med disse vilkårene og Apples bruksregler.
      </p>

      <h2 id="health-and-fitness-disclaimer">8. Helse og trening</h2>
      <p>
        OneSet er kun et hjelpemiddel for vaner og trening. Appen gir ikke medisinske råd, diagnoser eller behandling og erstatter ikke profesjonell helsehjelp. Du har ansvar for å trene trygt og ved behov rådføre deg med en kvalifisert fagperson før du starter eller endrer et treningsprogram.
      </p>

      <h2 id="availability-and-changes">9. Tilgjengelighet og endringer</h2>
      <p>
        Vi kan oppdatere, endre, stanse eller avvikle funksjoner når det er rimelig og nødvendig. Vi garanterer ikke at OneSet fungerer uten avbrudd eller feil, eller at appen er tilgjengelig på alle enheter og operativsystemversjoner.
      </p>

      <h2 id="termination">10. Opphør</h2>
      <p>
        Vi kan stanse eller avslutte tilgangen ved vesentlig brudd på vilkårene, misbruk av appen eller abonnementssystemet, rettighetsbrudd eller juridisk, sikkerhetsmessig eller driftsmessig risiko. Du kan når som helst slutte å bruke OneSet og si opp abonnementet via Apple.
      </p>

      <h2 id="disclaimers">11. Ansvarsfraskrivelse</h2>
      <p>
        Så langt loven tillater det, leveres OneSet «som den er» og «når den er tilgjengelig», uten garantier av noe slag. Dette gjelder også underforståtte garantier om salgbarhet, egnethet til et bestemt formål, fravær av rettighetsbrudd og uavbrutt tilgang.
      </p>

      <h2 id="limitation-of-liability">12. Ansvarsbegrensning</h2>
      <p>
        Så langt loven tillater det, er {businessName} ikke ansvarlig for indirekte, tilfeldige eller særlige skader, følgeskader, erstatning med straffeformål eller tap av data, fortjeneste, virksomhet eller treningsresultater som følge av bruk av OneSet.
      </p>

      <h2 id="consumer-rights">13. Forbrukerrettigheter</h2>
      <p>
        Disse vilkårene begrenser ikke ufravikelige forbrukerrettigheter etter lovgivningen i landet du bor i. Dette omfatter rettighetene til forbrukere i EU, EØS og Storbritannia.
      </p>

      <h2 id="governing-law-and-venue">14. Lovvalg og verneting</h2>
      <p>
        Norsk rett gjelder med mindre ufravikelige forbrukervernregler i landet du bor i, krever noe annet. Tvister behandles av norske domstoler med mindre ufravikelige lokale regler gir deg rett til å fremme krav andre steder.
      </p>

      <h2 id="changes-to-these-terms">15. Endringer i vilkårene</h2>
      <p>
        Vi kan oppdatere vilkårene når OneSet, abonnementsfunksjoner, leverandører eller lovkrav endres. Vi varsler om vesentlige endringer i appen, på nettstedet eller gjennom en annen egnet kanal.
      </p>

      <h2 id="contact">16. Kontakt</h2>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/no/oneset/privacy-policy"} rel="noopener noreferrer">
          Personvernerklæring
        </a>
      </p>
    </LegalDocument>
  );
}
