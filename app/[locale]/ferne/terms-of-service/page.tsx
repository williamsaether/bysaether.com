import LegalDocument from "@/components/LegalDocument";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/ferne/terms-of-service",
  ["Terms of Service — Ferne", "Ferne — The terms for using the app, your rights and how purchases work."],
  ["Bruksvilkår — Ferne", "Ferne — Vilkår for bruk av appen, rettighetene dine og hvordan kjøp fungerer."],
);

export default async function Policy({params}: LocaleProps) {
  return (await params).locale === "no" ? <Norwegian /> : <English />;
}

function English() {
  return (
    <LegalDocument product="ferne" type="terms-of-service" title="Terms of Service" date="Updated December 2026"
      intro={<>
        <p>
          These Terms apply when you use Ferne, the app for saving places you want to visit. By using Ferne, you agree
          to these Terms.
        </p>
      </>}>
      <h2>1. Who the Contract Is With</h2>
      <p>These Terms are between you and {businessName}, Org.nr: {orgNumber}, trading as BySaether.</p>
      <p>Business address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        If you got Ferne from the App Store, Apple&apos;s{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">
          Standard EULA
        </a>{" "}
        also applies. Where the two differ, these Terms apply, except where Apple&apos;s EULA must apply.
      </p>

      <h2>2. What Ferne Does</h2>
      <p>
        Ferne lets you save places on a map on your phone. You can add them by hand, or share a post or link from
        Instagram, TikTok, Facebook or another site, and Ferne finds the places in it. Your places, notes and covers
        are stored on your phone. You don&apos;t need an account.
      </p>
      <p>
        You can also make lists to share with friends. Those need you to sign in with Apple, and are stored on our
        server so everyone on the list can see and add to them. Anyone with a list&apos;s invite link can see its
        name, its places and who made it, and can join it. You can turn the link off at any time.
      </p>

      <h2>3. Imports Rely on Other Services</h2>
      <p>
        Importing a post depends on services we don&apos;t run: the sites the posts come from (such as Instagram and
        TikTok), the AI service that reads the post, and the map services that find each place. Any of them can
        change, limit or block access at any time, without telling us.
      </p>
      <p>So we can&apos;t promise that:</p>
      <ul>
        <li>importing from a particular site will keep working;</li>
        <li>every post can be read, or that every place in it will be found;</li>
        <li>the places Ferne finds are correct, or in the right spot on the map.</li>
      </ul>
      <p>
        When an import breaks, we&apos;ll try to fix it, but we can&apos;t guarantee we will. You can always add or
        fix a place by hand. Check the details of a place before you rely on them, for example before you book
        travel.
      </p>

      <h2>4. Free and Ferne Pro</h2>
      <p>
        Ferne is free to use. Everything on your phone is free and stays free: your places, the map, the list,
        editing and export. You also get 100 free imports. We won&apos;t lower this number later.
      </p>
      <p>
        <strong>Ferne Pro</strong> is a one-time purchase, not a subscription. It unlocks unlimited imports and the
        other Pro features listed in the app at the time you buy. You buy it through the App Store or Google Play,
        and their payment terms apply. Pro is tied to your Apple ID or Google account. Use &quot;Restore
        purchase&quot; in Settings on a new phone.
      </p>
      <p>
        &quot;Unlimited imports&quot; means normal personal use. To keep costs fair, there is a daily limit per device
        that a person saving places for themselves won&apos;t normally reach. Ferne will tell you if you hit it, and
        you can import again the next day.
      </p>

      <h2>5. If We Change or Stop a Feature</h2>
      <p>
        Ferne Pro unlocks Pro features for as long as we offer and support Ferne. It is not a promise that Ferne, or
        any feature, will run forever.
      </p>
      <p>If we have to stop a Pro feature for good, or stop Ferne altogether, we will:</p>
      <ul>
        <li>tell you in the app at least 30 days before, unless a service we depend on stops without warning;</li>
        <li>stop selling Ferne Pro;</li>
        <li>keep your places on your phone and keep export working, so you can take them with you.</li>
      </ul>
      <p>If this happens within 12 months of your purchase, contact us and we&apos;ll help you get a refund (see section 6).</p>

      <h2>6. Refunds</h2>
      <p>Apple and Google handle payments, so refunds go through them:</p>
      <ul>
        <li>
          <strong>App Store:</strong> request a refund at{" "}
          <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>.
          We can&apos;t issue App Store refunds ourselves.
        </li>
        <li><strong>Google Play:</strong> request one through Google Play, or email us and we can refund the order.</li>
      </ul>

      <h2>7. Your Content and Other People&apos;s Posts</h2>
      <p>
        The places, notes and lists you make are yours. The posts you import belong to the people who made them.
        Ferne keeps a cover image and the link so you can find the post again. Keep it for your own use, and
        don&apos;t use Ferne to republish other people&apos;s content.
      </p>
      <p>You use Instagram, TikTok and other sites under their own terms, and you&apos;re responsible for following them.</p>

      <h2>8. Fair Use</h2>
      <p>Don&apos;t misuse Ferne or our servers. That means you must not:</p>
      <ul>
        <li>try to get around the import limits, for example by faking devices;</li>
        <li>send automated or bulk requests to our servers;</li>
        <li>reverse engineer the app or our servers, or interfere with them, except where the law allows it;</li>
        <li>put illegal, hateful or harassing content in a shared list or your name;</li>
        <li>use Ferne for anything illegal.</li>
      </ul>
      <p>If you do, we may block your device from our servers, or remove a shared list or your account. Everything on your
        phone keeps working. To report a shared list, email <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>

      <h2>9. Liability</h2>
      <p>
        We make Ferne with care, but we provide it as it is. To the extent the law allows, we aren&apos;t responsible
        for indirect losses, such as travel costs or plans that go wrong because a place was wrong or an import
        failed. Our total liability is limited to what you paid for Ferne Pro.
      </p>
      <p>
        This doesn&apos;t limit liability for gross negligence or intent, or any rights you have that the law
        doesn&apos;t allow us to limit.
      </p>

      <h2>10. Consumer Rights</h2>
      <p>
        Nothing in these Terms limits the rights you have under the consumer law where you live, including rights
        available to EU/EEA and UK consumers.
      </p>

      <h2>11. Changes to These Terms</h2>
      <p>
        We may update these Terms. If a change matters, we&apos;ll tell you in the app before it applies. A change
        will never take away something you already paid for, and the free features listed in section 4 stay free.
      </p>

      <h2>12. Law and Disputes</h2>
      <p>
        Norwegian law applies. If you live in another country, you keep the protection of the mandatory consumer law
        there. Contact us first and we&apos;ll try to solve it. If we can&apos;t, you can contact{" "}
        <a href="https://www.forbrukertilsynet.no" target="_blank" rel="noopener noreferrer">Forbrukertilsynet</a>{" "}
        or Forbrukerklageutvalget in Norway, your local consumer authority, or go to court.
      </p>

      <h2>13. Contact</h2>
      <p>{businessName}</p>
      <p>Org.nr: {orgNumber}</p>
      <p>Address: {businessAddress}</p>
      <p>Contact: <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/ferne/privacy-policy"} rel="noopener noreferrer">
          Privacy Policy
        </a>
      </p>
    </LegalDocument>
  );
}

function Norwegian() {
  return (
    <LegalDocument norwegian product="ferne" type="terms-of-service" title="Bruksvilkår" date="Oppdatert i desember 2026"
      intro={<>
        <p>
          Disse vilkårene gjelder når du bruker Ferne, appen for å lagre steder du vil besøke. Ved å bruke Ferne godtar du vilkårene.
        </p>
      </>}>
      <h2 id="who-the-contract-is-with">1. Avtalepartene</h2>
      <p>Avtalen inngås mellom deg og {businessName}, org.nr. {orgNumber}, som driver under navnet BySaether.</p>
      <p>Forretningsadresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        Hvis du lastet ned Ferne fra App Store, gjelder også Apples{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">
          standard lisensavtale (EULA)
        </a>{" "}
        for sluttbrukere. Ved motstrid gjelder våre vilkår, unntatt der Apples lisensavtale må gjelde.
      </p>

      <h2 id="what-ferne-does">2. Hva gjør Ferne?</h2>
      <p>
        Med Ferne kan du lagre steder på et kart på telefonen. Legg dem til selv eller del et innlegg eller en lenke fra Instagram, TikTok, Facebook eller et annet nettsted, så finner Ferne stedene. Steder, notater og forsidebilder lagres på telefonen. Du trenger ingen konto.
      </p>
      <p>
        Du kan også lage lister du deler med venner. Da må du logge på med Apple. Listene lagres på serveren slik at alle på listen kan se og legge til steder. Alle med invitasjonslenken kan se navnet på listen, stedene og hvem som opprettet den, og bli med på listen. Du kan når som helst deaktivere lenken.
      </p>

      <h2 id="imports-rely-on-other-services">3. Import avhenger av andre tjenester</h2>
      <p>
        Import av innlegg avhenger av tjenester vi ikke driver selv. Det gjelder nettstedene innleggene kommer fra, som Instagram og TikTok, KI-tjenesten som leser dem, og karttjenestene som finner stedene. Alle kan når som helst endre, begrense eller blokkere tilgangen uten å varsle oss.
      </p>
      <p>Derfor kan vi ikke love at</p>
      <ul>
        <li>import fra et bestemt nettsted fortsetter å fungere</li>
        <li>alle innlegg kan leses, eller at vi finner alle stedene i dem</li>
        <li>stedene Ferne finner, er riktige eller ligger på riktig sted på kartet.</li>
      </ul>
      <p>
        Hvis en import slutter å virke, prøver vi å rette feilen, men vi kan ikke garantere at vi lykkes. Du kan alltid legge til eller rette et sted manuelt. Kontroller opplysningene før du stoler på dem, for eksempel før du bestiller en reise.
      </p>

      <h2 id="free-and-ferne-pro">4. Gratisversjonen og Ferne Pro</h2>
      <p>
        Ferne er gratis å bruke. Alt på telefonen er og forblir gratis, inkludert stedene dine, kartet, listen, redigering og eksport. Du får også 100 gratis importer. Vi kommer ikke til å redusere dette antallet.
      </p>
      <p>
        <strong>Ferne Pro</strong> er et engangskjøp uten abonnement. Du får ubegrenset import og de øvrige Pro-funksjonene som står oppført i appen når du kjøper. Du kjøper via App Store eller Google Play, og deres betalingsvilkår gjelder. Pro er knyttet til Apple-ID-en eller Google-kontoen din. På en ny telefon velger du «Gjenopprett kjøp» i innstillingene.
      </p>
      <p>
        «Ubegrenset import» gjelder vanlig personlig bruk. For å holde kostnadene rimelige har vi en dagsgrense per enhet som du normalt ikke når når du lagrer steder til eget bruk. Ferne sier fra hvis du når grensen. Da kan du importere igjen neste dag.
      </p>

      <h2 id="if-we-change-or-stop-a-feature">5. Hvis vi endrer eller avvikler en funksjon</h2>
      <p>
        Ferne Pro gir tilgang til Pro-funksjonene så lenge vi tilbyr og støtter Ferne. Vi lover ikke at Ferne eller noen av funksjonene vil være tilgjengelige for alltid.
      </p>
      <p>Hvis vi må avvikle en Pro-funksjon permanent eller legge ned Ferne, vil vi</p>
      <ul>
        <li>varsle deg i appen minst 30 dager i forveien, med mindre en tjeneste vi er avhengige av, stenger uten forvarsel</li>
        <li>slutte å selge Ferne Pro</li>
        <li>la stedene dine bli på telefonen og holde eksportfunksjonen i gang, slik at du kan ta dem med deg.</li>
      </ul>
      <p>Skjer dette innen 12 måneder etter kjøpet, kan du kontakte oss, så hjelper vi deg med å få refusjon (se punkt 6).</p>

      <h2 id="refunds">6. Refusjoner</h2>
      <p>Apple og Google håndterer betalinger. Refusjoner går derfor gjennom dem.</p>
      <ul>
        <li>
          <strong>App Store –</strong> Be om refusjon på{" "}
          <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>. Vi kan ikke refundere kjøp i App Store selv.
        </li>
        <li><strong>Google Play –</strong> Be om refusjon via Google Play eller send oss en e-post, så kan vi refundere bestillingen.</li>
      </ul>

      <h2 id="your-content-and-other-people-s-posts">7. Ditt innhold og andres innlegg</h2>
      <p>
        Stedene, notatene og listene du oppretter, er dine. Innleggene du importerer, tilhører dem som laget dem. Ferne lagrer et forsidebilde og en lenke slik at du finner igjen innlegget. Behold det til eget bruk. Du må ikke bruke Ferne til å publisere andres innhold på nytt.
      </p>
      <p>Instagram, TikTok og andre nettsteder har egne vilkår som du har ansvar for å følge.</p>

      <h2 id="fair-use">8. Forsvarlig bruk</h2>
      <p>Du må ikke misbruke Ferne eller serverne våre. Det er forbudt å</p>
      <ul>
        <li>prøve å omgå importgrensene, for eksempel ved å simulere enheter</li>
        <li>sende automatiserte forespørsler eller masseforespørsler til serverne våre</li>
        <li>reversere eller forstyrre appen eller serverne våre, unntatt der loven tillater det</li>
        <li>legge inn ulovlig, hatefullt eller trakasserende innhold i en delt liste eller i navnet ditt</li>
        <li>bruke Ferne til ulovlige formål.</li>
      </ul>
      <p>Ved brudd kan vi blokkere enhetens tilgang til serverne våre eller fjerne en delt liste eller kontoen din. Alt på telefonen fortsetter å fungere. Du kan rapportere en delt liste ved å sende e-post til <a href={`mailto:${supportEmail}`}>{supportEmail}</a>.</p>

      <h2 id="liability">9. Ansvar</h2>
      <p>
        Vi utvikler Ferne med omhu, men leverer appen som den er. Så langt loven tillater det, er vi ikke ansvarlige for indirekte tap som reisekostnader eller reiseplaner som må endres på grunn av feil stedsinformasjon eller mislykket import. Vårt samlede ansvar er begrenset til det du betalte for Ferne Pro.
      </p>
      <p>
        Dette begrenser ikke ansvar for grov uaktsomhet eller forsett, eller rettigheter som loven ikke tillater oss å begrense.
      </p>

      <h2 id="consumer-rights">10. Forbrukerrettigheter</h2>
      <p>
        Vilkårene begrenser ikke rettighetene dine etter forbrukerlovgivningen der du bor. Dette omfatter rettighetene til forbrukere i EU, EØS og Storbritannia.
      </p>

      <h2 id="changes-to-these-terms">11. Endringer i vilkårene</h2>
      <p>
        Vi kan oppdatere vilkårene. Ved vesentlige endringer varsler vi deg i appen før de trer i kraft. Du mister aldri noe du allerede har betalt for som følge av en endring. Gratisfunksjonene i punkt 4 forblir gratis.
      </p>

      <h2 id="law-and-disputes">12. Lovvalg og tvister</h2>
      <p>
        Norsk rett gjelder. Bor du i et annet land, beholder du vernet etter ufravikelige forbrukerregler der. Kontakt oss først, så prøver vi å løse saken. Hvis vi ikke lykkes, kan du kontakte{" "}
        <a href="https://www.forbrukertilsynet.no" target="_blank" rel="noopener noreferrer">Forbrukertilsynet</a>{" "}
        eller Forbrukerklageutvalget i Norge, kontakte din lokale forbrukermyndighet eller gå til domstolene.
      </p>

      <h2 id="contact">13. Kontakt</h2>
      <p>{businessName}</p>
      <p>Org.nr. {orgNumber}</p>
      <p>Adresse {businessAddress.replace("Norway", "Norge")}</p>
      <p>Kontakt <a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
      <p>
        <a href={"/no/ferne/privacy-policy"} rel="noopener noreferrer">
          Personvernerklæring
        </a>
      </p>
    </LegalDocument>
  );
}
