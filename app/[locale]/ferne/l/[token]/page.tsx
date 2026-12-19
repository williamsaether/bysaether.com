import type {Metadata} from "next";
import Image from "next/image";
import styles from "@/app/ferne/l/[token]/invite.module.css";

// An invite to a list shared in Ferne (ferne.bysaether.com/l/…). With the app installed the link opens
// there instead (/.well-known/apple-app-site-association); this is for everyone else.
type Props = {params: Promise<{locale: string; token: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const no = (await params).locale === "no";
  return {
    title: no ? "En delt liste i Ferne" : "A shared list on Ferne",
    description: no ? "Steder noen har delt med deg i Ferne." : "Places to see, shared with you on Ferne.",
    robots: {index: false, follow: false},
    // The address is the key to the list: the posts linked here must not see it.
    referrer: "no-referrer",
  };
}

const APP_STORE = "https://apps.apple.com/app/ferne/id6839841784";

type Invite = {name: string; owner: string; members: number; places: {name: string; city: string | null; country: string | null; postUrl: string | null}[]};

/** Null when the link is off; throws when the server can't be reached. */
async function readInvite(token: string): Promise<Invite | null> {
  const response = await fetch(`https://api.bysaether.com/v2/ferne/invites/${encodeURIComponent(token)}`, {cache: "no-store", signal: AbortSignal.timeout(8000)});
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Invite answered ${response.status}`);
  return response.json();
}

export default async function InvitePage({params}: Props) {
  const {token, locale} = await params;
  const no = locale === "no";
  let invite: Invite | null = null;
  let failed = false;
  try {
    invite = /^[\w-]+$/.test(token) ? await readInvite(token) : null;
  } catch {
    failed = true;
  }

  if (!invite) {
    return (
      <main className={styles.page}>
        <Image src="/images/ferne/logo-1024.png" alt="Ferne" width={64} height={64} className={styles.logo} />
        <h1>{no ? (failed ? "Kunne ikke hente listen" : "Lenken er ikke lenger aktiv") : failed ? "Couldn't load this list" : "This link is off"}</h1>
        <p className={styles.muted}>
          {no ? (failed ? "Noe gikk galt hos oss. Prøv å laste siden på nytt om litt." : "Be vennen din om en ny lenke til listen.") : failed ? "Something went wrong on our side. Reload the page in a moment." : "Ask your friend for a new link to their list."}
        </p>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <Image src="/images/ferne/logo-1024.png" alt="Ferne" width={64} height={64} className={styles.logo} />
      <p className={styles.muted}>{invite.owner} {no ? "har invitert deg til en delt liste" : "invited you to a shared list"}</p>
      <h1>{invite.name}</h1>
      <p className={styles.muted}>
        {no ? `${invite.places.length} ${invite.places.length === 1 ? "sted" : "steder"}` : invite.places.length === 1 ? "1 place" : `${invite.places.length} places`} · {invite.members === 1 ? "1 person" : `${invite.members} ${no ? "personer" : "people"}`}
      </p>
      <div className={styles.actions}>
        <a className={styles.primary} href={`ferne://l/${encodeURIComponent(token)}`}>{no ? "Åpne i Ferne" : "Open in Ferne"}</a>
        <a className={styles.secondary} href={APP_STORE}>{no ? "Hent Ferne til iPhone" : "Get Ferne for iPhone"}</a>
      </div>
      <p className={styles.hint}>{no ? "Ny i Ferne? Installer appen og åpne lenken på nytt for å bli med." : "New to Ferne? Install it, then come back and tap this link again to join."}</p>
      <ul className={styles.places}>
        {invite.places.map((place, index) => (
          <li key={index}>
            <div>
              <strong>{place.name}</strong>
              <span className={styles.muted}>{[place.city !== place.name ? place.city : null, place.country].filter(Boolean).join(", ")}</span>
            </div>
            {place.postUrl?.startsWith("https://") ? <a href={place.postUrl} target="_blank" rel="noopener noreferrer nofollow" aria-label={no ? `Se innlegget om ${place.name}` : `Watch the post about ${place.name}`}>{no ? "Se innlegg" : "Watch post"}</a> : null}
          </li>
        ))}
      </ul>
    </main>
  );
}
