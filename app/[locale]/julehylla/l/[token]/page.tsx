import type {Metadata} from "next";
import styles from "./letter.module.css";
import {Letter, type LetterCard} from "./Letter";

// A Christmas card sent with Julehylla (julehylla.bysaether.com/l/…). With the app installed the link
// opens there instead; this is for everyone else, so it has to work for anyone with a browser.
type Props = {params: Promise<{locale: string; token: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const no = (await params).locale === "no";
  return {
    // Says nothing about who it's from: link previews are fetched and kept by others.
    title: no ? "Du har fått et julekort" : "You have a Christmas card",
    description: no ? "Trykk på brevet for å åpne det." : "Tap the letter to open it.",
    robots: {index: false, follow: false},
    referrer: "no-referrer",
  };
}

/** Null when the card is gone; throws when the server can't be reached. */
async function readLetter(token: string): Promise<LetterCard | null> {
  const response = await fetch(`https://api.bysaether.com/v2/jule/letters/${encodeURIComponent(token)}`, {cache: "no-store", signal: AbortSignal.timeout(8000)});
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Letter answered ${response.status}`);
  return response.json();
}

export default async function LetterPage({params}: Props) {
  const {token, locale} = await params;
  const no = locale === "no";
  let letter: LetterCard | null = null;
  let failed = false;
  try {
    letter = /^[\w-]{22}$/.test(token) ? await readLetter(token) : null;
  } catch {
    failed = true;
  }
  if (letter) return <Letter letter={letter} no={no} />;
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{failed ? (no ? "Vi fikk ikke hentet kortet" : "We couldn't get your card") : no ? "Kortet er ikke her lenger" : "This card is no longer here"}</h1>
      <p className={styles.note}>{failed ? (no ? "Last siden på nytt om litt." : "Reload the page in a moment.") : no ? "Den som sendte det kan ha tatt det tilbake. Spør om en ny lenke." : "The sender may have taken it back. Ask them for a new link."}</p>
    </main>
  );
}
