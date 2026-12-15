import styles from "@/app/legal.module.css";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";

export default function ManageData() {
  return (
    <div className={styles.page}>
      <title>Manage Data - ReciGrab</title>
      <header className={styles.header}>
        <span id={"intersector"} />
        <h1>Manage Your Data</h1>
        <p className={styles.date}>Updated 15 December 2026</p>
        <p>Your saved recipes and your purchase history are managed separately.</p>
      </header>
      <main className={styles.main}>
        <h3>Remove data from your device</h3>
        <ul>
          <li>Keep a copy of recipes you want to save before deleting anything. Deletion is permanent.</li>
          <li>Delete individual recipes in the app. For the whole library, go to Settings → Handle data →
            Delete all data. This removes recipes, authors and categories. Reset preferences is separate.</li>
          <li>Check for pending drafts and shared items separately. To remove local app storage, delete
            the app rather than offloading it. Check backups and exported files separately.</li>
        </ul>
        <h3>Control AI processing</h3>
        <p>
          In version 3, turn off Settings → AI Conversion → Share with OpenAI to prevent new AI requests.
          Incoming shares stay in the draft inbox until you allow processing. You can still enter recipes
          manually. This setting does not delete previous results.
        </p>
        <h3>Request access or deletion</h3>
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
        <h3>Stop a subscription</h3>
        <p>
          Deleting data or uninstalling ReciGrab does not stop renewal. Cancel through
          {" "}<a href="https://support.apple.com/en-us/118428">Apple</a> or
          {" "}<a href="https://support.google.com/googleplay/answer/7018481">Google Play</a>.
          Restoring purchases restores eligible Pro access only.
        </p>

        <h3>Contact</h3>
        <p>{businessName} · Org.nr. {orgNumber}</p>
        <p>{businessAddress}</p>
        <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        <p><a href="https://recigrab.bysaether.com/privacy-policy">Privacy Policy</a></p>
        <p><a href="https://recigrab.bysaether.com/terms-of-service">Terms of Use</a></p>
      </main>
    </div>
  );
}
