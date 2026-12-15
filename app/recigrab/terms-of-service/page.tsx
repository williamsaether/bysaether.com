import styles from "@/app/legal.module.css";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";

export default function TermsOfService() {
  return (
    <div className={styles.page}>
      <title>Terms of Use - ReciGrab</title>
      <header className={styles.header}>
        <span id={"intersector"} />
        <h1>Terms of Use</h1>
        <p className={styles.date}>Updated 15 December 2026</p>
        <p>These Terms of Use cover ReciGrab and its online services provided by {businessName}.</p>
      </header>
      <main className={styles.main}>
        <h3>Using ReciGrab</h3>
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
        <h3>Review before cooking</h3>
        <p>
          Scans, AI conversions, fixes, translations and serving adjustments can omit ingredients or introduce
          errors. Check quantities, allergens, temperatures and cooking times against a reliable source.
          ReciGrab does not provide medical or dietary advice. Keep an eye on cooking even when using timers.
        </p>
        <h3>Free and Pro in version 3</h3>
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
        <h3>Purchases and renewals</h3>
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
        <h3>Availability and your rights</h3>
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

        <h3>Contact</h3>
        <p>{businessName} · Org.nr. {orgNumber}</p>
        <p>{businessAddress}</p>
        <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        <p><a href="https://recigrab.bysaether.com/privacy-policy">Privacy Policy</a></p>
        <p><a href="https://recigrab.bysaether.com/manage-data">Manage Your Data</a></p>
      </main>
    </div>
  );
}
