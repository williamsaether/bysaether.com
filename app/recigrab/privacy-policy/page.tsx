import styles from "@/app/legal.module.css";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";

export default function PrivacyPolicy() {
  return (
    <div className={styles.page}>
      <title>Privacy Policy - ReciGrab</title>
      <header className={styles.header}>
        <span id={"intersector"} />
        <h1>Privacy Policy</h1>
        <p className={styles.date}>Updated 15 December 2026</p>
        <p>Your recipe library lives on your device. You can use ReciGrab without creating an account.</p>
      </header>
      <main className={styles.main}>
        <h3>What stays on your device</h3>
        <p>
          {businessName} is the data controller for ReciGrab. The app stores saved recipes, drafts, queued shares,
          links, photos, categories, preferences, timers and cooking progress locally. Your device settings may
          include this data in backups. We do not maintain a cloud copy of your library.
        </p>
        <p>
          Camera and photo access let you choose material to scan. Text recognition runs on the device, including
          on supported multi-image posts. You can turn off camera, photo and notification permissions in system
          settings. Manual entry remains available.
        </p>
        <h3>What leaves your device</h3>
        <ul>
          <li><strong>Links and previews.</strong> Your device or our service at api.bysaether.com may contact the
            source site and media hosts to retrieve or refresh a post. They can receive the requested URL and
            network information such as an IP address. Our service can reuse the URL, title, caption, author
            name and image link for other people importing the same post. Use public links only.</li>
          <li><strong>AI features.</strong> To turn text into a recipe, fix it or translate it, the app sends
            relevant text to our service. This can include text read from images, your recipe, instructions,
            categories, language and unit preferences. In version 3, we ask for permission before sharing recipe content with OpenAI.
            Once allowed, incoming shares can be processed automatically. You can turn off future sharing
            in Settings → AI Conversion → Share with OpenAI. A matching request
            may reuse a cached result. Processing can happen before you save a draft. Avoid including personal
            or sensitive information.</li>
          <li><strong>Access and limits.</strong> We use device and app identifiers, security checks from Apple
            or Google, IP addresses, recipe and operation identifiers, input hashes, times, usage counts and
            request outcomes to verify requests, prevent abuse and avoid counting retries twice.</li>
          <li><strong>Purchases.</strong> Apple or Google processes payments. RevenueCat uses an app user ID,
            product and transaction details and purchase status to verify and restore Pro. Our service checks
            that status to apply your plan. We do not receive your payment card number.</li>
          <li><strong>Reliability and support.</strong> Sentry and Expo Insights help us diagnose problems using
            app and device details, events, logs and crash information. If you contact us, we receive the
            details you send, including your email address when you email us.</li>
        </ul>
        <h3>Advertising and earlier versions</h3>
        <p>
          ReciGrab 3 has no ads. Earlier versions may use Google AdMob to serve and measure ads, including
          device and advertising identifiers subject to your consent and settings. Where available, use
          Settings → Ad consent in those versions or change tracking permissions in system settings.
        </p>
        <h3>Why we process data and how long we keep it</h3>
        <p>
          We process requests and purchases to provide the features you choose under our agreement with you.
          We rely on our legitimate interests in securing the service, measuring operating costs and fixing
          errors, and on legal obligations for required records. Where consent is required, you can withdraw
          it at any time without affecting earlier lawful processing.
        </p>
        <p>
          Local data remains until you remove it or the app clears temporary files. Our cleanup process targets
          cached AI conversion results older than 30 days. This is separate from source previews, which we
          retain while useful for repeat imports and refresh as sources change. We keep device and usage
          records while needed to enforce starter and per-recipe limits, resolve retries and investigate abuse.
          We retain purchase records for access, disputes and statutory obligations, and diagnostics and support
          messages for troubleshooting and follow-up.
        </p>
        <h3>Providers and international transfers</h3>
        <p>
          Our hosting, database and cache providers, including Supabase, process service data for us.
          Providers may process data outside the European Economic Area, including in the United States.
          Transfers subject to EEA rules require an adequacy decision or another valid transfer mechanism,
          such as standard contractual clauses. Contact us for details of applicable safeguards or a copy.
        </p>
        <h3>Your rights</h3>
        <p>
          You can ask for access, correction, deletion, restriction or a portable copy of your data, and
          object to processing based on legitimate interests. These rights depend on the circumstances.
          See <a href="https://recigrab.bysaether.com/manage-data">Manage Your Data</a> for instructions.
          You can complain to <a href="https://www.datatilsynet.no/en/">Datatilsynet</a> in Norway
          or to your local data protection authority.
        </p>
        <p>
          ReciGrab is for people aged 13 and over. We will update this notice when our practices change.
        </p>

        <h3>Contact</h3>
        <p>{businessName} · Org.nr. {orgNumber}</p>
        <p>{businessAddress}</p>
        <p><a href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        <p><a href="https://recigrab.bysaether.com/terms-of-service">Terms of Use</a></p>
        <p><a href="https://recigrab.bysaether.com/manage-data">Manage Your Data</a></p>
      </main>
    </div>
  );
}
