import type {Metadata} from "next";
import styles from "@/app/legal.module.css";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";

export const metadata: Metadata = {title: "Terms of Service - Ferne"};

export default function TermsOfService() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span id={"intersector"} />
        <h1>Terms of Service</h1>
        <p className={styles.date}>Updated December 2026</p>
        <p>
          These Terms apply when you use Ferne, the app for saving places you want to visit. By using Ferne, you agree
          to these Terms.
        </p>
      </header>
      <main className={styles.main}>
        <h3>1. Who the Contract Is With</h3>
        <p>These Terms are between you and {businessName}, Org.nr: {orgNumber}, trading as BySaether.</p>
        <p>Business address: {businessAddress}</p>
        <p>Contact: {supportEmail}</p>
        <p>
          If you got Ferne from the App Store, Apple&apos;s{" "}
          <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noopener noreferrer">
            Standard EULA
          </a>{" "}
          also applies. Where the two differ, these Terms apply, except where Apple&apos;s EULA must apply.
        </p>

        <h3>2. What Ferne Does</h3>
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

        <h3>3. Imports Rely on Other Services</h3>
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

        <h3>4. Free and Ferne Pro</h3>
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

        <h3>5. If We Change or Stop a Feature</h3>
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

        <h3>6. Refunds</h3>
        <p>Apple and Google handle payments, so refunds go through them:</p>
        <ul>
          <li>
            <strong>App Store:</strong> request a refund at{" "}
            <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">reportaproblem.apple.com</a>.
            We can&apos;t issue App Store refunds ourselves.
          </li>
          <li><strong>Google Play:</strong> request one through Google Play, or email us and we can refund the order.</li>
        </ul>

        <h3>7. Your Content and Other People&apos;s Posts</h3>
        <p>
          The places, notes and lists you make are yours. The posts you import belong to the people who made them.
          Ferne keeps a cover image and the link so you can find the post again. Keep it for your own use, and
          don&apos;t use Ferne to republish other people&apos;s content.
        </p>
        <p>You use Instagram, TikTok and other sites under their own terms, and you&apos;re responsible for following them.</p>

        <h3>8. Fair Use</h3>
        <p>Don&apos;t misuse Ferne or our servers. That means you must not:</p>
        <ul>
          <li>try to get around the import limits, for example by faking devices;</li>
          <li>send automated or bulk requests to our servers;</li>
          <li>reverse engineer the app or our servers, or interfere with them, except where the law allows it;</li>
          <li>put illegal, hateful or harassing content in a shared list or your name;</li>
          <li>use Ferne for anything illegal.</li>
        </ul>
        <p>If you do, we may block your device from our servers, or remove a shared list or your account. Everything on your
          phone keeps working. To report a shared list, email {supportEmail}.</p>

        <h3>9. Liability</h3>
        <p>
          We make Ferne with care, but we provide it as it is. To the extent the law allows, we aren&apos;t responsible
          for indirect losses, such as travel costs or plans that go wrong because a place was wrong or an import
          failed. Our total liability is limited to what you paid for Ferne Pro.
        </p>
        <p>
          This doesn&apos;t limit liability for gross negligence or intent, or any rights you have that the law
          doesn&apos;t allow us to limit.
        </p>

        <h3>10. Consumer Rights</h3>
        <p>
          Nothing in these Terms limits the rights you have under the consumer law where you live, including rights
          available to EU/EEA and UK consumers.
        </p>

        <h3>11. Changes to These Terms</h3>
        <p>
          We may update these Terms. If a change matters, we&apos;ll tell you in the app before it applies. A change
          will never take away something you already paid for, and the free features listed in section 4 stay free.
        </p>

        <h3>12. Law and Disputes</h3>
        <p>
          Norwegian law applies. If you live in another country, you keep the protection of the mandatory consumer law
          there. Contact us first and we&apos;ll try to solve it. If we can&apos;t, you can contact{" "}
          <a href="https://www.forbrukertilsynet.no" target="_blank" rel="noopener noreferrer">Forbrukertilsynet</a>{" "}
          or Forbrukerklageutvalget in Norway, your local consumer authority, or go to court.
        </p>

        <h3>13. Contact</h3>
        <p>{businessName}</p>
        <p>Org.nr: {orgNumber}</p>
        <p>Address: {businessAddress}</p>
        <p>Contact: {supportEmail}</p>
        <p>
          <a href={"/ferne/privacy-policy"} rel="noopener noreferrer">
            Privacy Policy
          </a>
        </p>
      </main>
    </div>
  );
}
