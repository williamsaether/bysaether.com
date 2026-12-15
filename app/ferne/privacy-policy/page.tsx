import type {Metadata} from "next";
import styles from "@/app/legal.module.css";
import {
  businessAddress,
  businessName,
  orgNumber,
  supportEmail
} from "@/constants/Constants";

export const metadata: Metadata = {title: "Privacy Policy - Ferne"};

export default function PrivacyPolicy() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span id={"intersector"} />
        <h1>Privacy Policy</h1>
        <p className={styles.date}>Updated December 2026</p>
        <p>
          Ferne keeps your places on your phone. There are no ads, no analytics and no tracking, and you only need an
          account if you share a list with friends. When you import a post, we send that post&apos;s text and pictures
          to our server to find the places in it. This policy explains that, and the few other things Ferne sends over
          the internet.
        </p>
      </header>
      <main className={styles.main}>
        <h3>1. Who We Are</h3>
        <p>Ferne is provided by {businessName}, Org.nr: {orgNumber}, trading as BySaether. We are the data controller.</p>
        <p>Business address: {businessAddress}</p>
        <p>Privacy contact: {supportEmail}</p>

        <h3>2. What Stays on Your Phone</h3>
        <p>
          Your places, notes, &quot;been&quot; marks, covers and thumbnails are stored only on your phone. We
          can&apos;t see them. The exception is a place you put on a list shared with friends (see section 3). If you
          make a backup or export a list, it&apos;s a file you save or share yourself.
          Deleting Ferne deletes this data.
        </p>

        <h3>3. What We Process, and Why</h3>
        <h4><strong>The posts you import</strong></h4>
        <ul>
          <li>
            When you import a post, Ferne sends its link, caption, title, location tag and cover image to our server
            at <strong>api.bysaether.com</strong>, which uses an AI service to find the places in it.
          </li>
          <li>
            If you type a hint, mark a place as wrong, or share a screen recording so Ferne can look closer, that is
            sent too. Frames from a screen recording are deleted as soon as the answer comes back.
          </li>
          <li>
            When you ask Ferne about a place in Add, or to fix a place you saved, what you type is sent the same way,
            together with the place&apos;s name and the post it came from, if it has one.
          </li>
          <li>
            Ferne tells you this the first time, before anything is sent, and sends nothing if you choose Not now.
          </li>
          <li>
            Our server keeps the link and the places found, shared across users, so the same post isn&apos;t
            processed twice. They&apos;re kept for as long as they&apos;re useful, and aren&apos;t linked to your
            device or to you. Results from hints and fixes aren&apos;t kept.
          </li>
          <li>Legal basis: contract. It&apos;s what you asked Ferne to do.</li>
        </ul>
        <h4><strong>Lists you share with friends</strong></h4>
        <ul>
          <li>
            Making or joining a shared list needs Sign in with Apple. We store the ID Apple gives us for you, and the
            name your friends see: your first name from Apple, or whatever you change it to. We don&apos;t ask for your
            email address.
          </li>
          <li>
            On our server we store each shared list&apos;s name, who is on it, and for each place its name, town,
            country, category, position on the map, the link to the post it came from, and who added it. Your notes,
            &quot;been&quot; marks and pictures are never shared.
          </li>
          <li>
            People on a list see all of this. Anyone with the invite link can see the list&apos;s name, its
            places with their post links, how many people are on it, and the name of the person who made it. The person
            who made the list can turn the link off.
          </li>
          <li>
            It&apos;s kept until you remove it. Choose Delete account in Ferne&apos;s settings to delete your name and
            sign-in and leave every list. Lists you made pass to the next person on them, or are deleted if you were
            the only one. Places you added to other people&apos;s lists stay there without your name.
          </li>
          <li>Legal basis: contract. It&apos;s what you asked Ferne to do.</li>
        </ul>
        <h4><strong>A random device ID</strong></h4>
        <ul>
          <li>
            The first time Ferne contacts our server, it creates a random device ID. Apple App Attest or Google Play
            Integrity checks that requests come from the real app.
          </li>
          <li>
            We use the device ID to count imports for the daily limit, and to log each import (whether it was already
            known, how many places were found). These logs don&apos;t contain the post itself.
          </li>
          <li>Legal basis: legitimate interest, to keep the service affordable and free from abuse.</li>
        </ul>
        <h4><strong>Server logs and errors</strong></h4>
        <ul>
          <li>
            Our server records the IP address, app version and time of requests, and error reports, to keep it secure
            and fix problems. Server logs are kept for up to 30 days.
          </li>
          <li>Legal basis: legitimate interest.</li>
        </ul>
        <h4><strong>Ferne Pro purchases</strong></h4>
        <ul>
          <li>
            When you open the paywall, buy or restore Ferne Pro, your purchase status and an anonymous app user ID are
            handled by RevenueCat, Apple or Google.
          </li>
          <li>Legal basis: contract, and legal obligation for bookkeeping.</li>
        </ul>
        <h4><strong>Support emails</strong></h4>
        <ul>
          <li>If you email us, we use your email and what you write to answer you.</li>
          <li>Legal basis: legitimate interest.</li>
        </ul>
        <p>
          We don&apos;t sell your data, use it for ads, or build profiles. The AI service doesn&apos;t get your device
          ID or IP address from us.
        </p>

        <h3>4. Services Your Phone Contacts Directly</h3>
        <p>
          Some features load data straight from other services. They see your IP address and what was asked for,
          under their own privacy policies:
        </p>
        <ul>
          <li>
            <strong>The site the post is on</strong> (Instagram, TikTok, Facebook and others): Ferne opens the
            post&apos;s public page to read it, without logging in.
          </li>
          <li>
            <strong>Apple Maps</strong> (iOS) or <strong>Google&apos;s geocoder</strong> (Android): Ferne sends a
            place&apos;s name or a map location to find where it is. Ferne doesn&apos;t use location permission and
            never reads where you are.
          </li>
          <li><strong>OpenFreeMap:</strong> the map tiles for the area you look at.</li>
          <li><strong>Wikipedia:</strong> a place&apos;s name and location, to show a photo of it.</li>
          <li><strong>Expo:</strong> checks for app updates, sending the app version and platform.</li>
        </ul>

        <h3>5. Who Processes Data for Us</h3>
        <ul>
          <li><strong>OpenAI:</strong> reads imported posts to find places. Under OpenAI&apos;s API terms, this data isn&apos;t used to train its models.</li>
          <li><strong>Vercel, Supabase and Upstash:</strong> host our server, its database (with shared lists) and the import counters and cache.</li>
          <li><strong>Sentry:</strong> error reports from our server.</li>
          <li><strong>RevenueCat:</strong> manages Ferne Pro purchases.</li>
          <li><strong>Apple and Google:</strong> Sign in with Apple, App Attest, Play Integrity, app stores and payments.</li>
        </ul>
        <p>
          Some of these providers are in the USA. When data goes outside the EEA, it&apos;s covered by the EU-US Data
          Privacy Framework where the provider is certified, or by the EU Standard Contractual Clauses.
        </p>

        <h3>6. Your Rights</h3>
        <p>
          You can ask us for a copy of your data, to correct or delete it, to limit or object to how we use it, or to
          receive it in a portable format. Email {supportEmail} and we&apos;ll reply within a month.
        </p>
        <p>
          If you share lists, you can change your name and delete your account in Ferne&apos;s settings. The rest of
          Ferne has no account, so we usually can&apos;t tell which device ID is yours, and most of what we
          hold isn&apos;t linked to you at all. To start fresh, delete Ferne. On iPhone, the device ID is stored in the
          keychain and can survive a reinstall. Tell us and we&apos;ll delete it.
        </p>
        <p>
          You can complain to{" "}
          <a href="https://www.datatilsynet.no" target="_blank" rel="noopener noreferrer">Datatilsynet</a>, the
          Norwegian Data Protection Authority, or to the authority where you live.
        </p>

        <h3>7. Children</h3>
        <p>Ferne isn&apos;t meant for children under 13, and we don&apos;t knowingly process their data.</p>

        <h3>8. Changes to This Policy</h3>
        <p>If we change how Ferne uses data, we&apos;ll update this page and tell you in the app before the change applies.</p>

        <h3>9. Contact</h3>
        <p>{businessName}</p>
        <p>Org.nr: {orgNumber}</p>
        <p>Address: {businessAddress}</p>
        <p>Contact: {supportEmail}</p>
        <p>
          <a href={"/ferne/terms-of-service"} rel="noopener noreferrer">
            Terms of Service
          </a>
        </p>
      </main>
    </div>
  );
}
