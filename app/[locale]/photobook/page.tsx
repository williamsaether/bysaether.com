import Link from "next/link";
import styles from "@/app/not-found.module.css";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

const metadataForBook = localizedMetadata("/photobook",
  ["Photo book app coming soon — BySaether", "We are making an app that turns your trip photos into a printed photo book."],
  ["Fotobok-app kommer — BySaether", "Vi lager en app som gjør bildene fra turen til en trykt fotobok."],
);

// Not in the sitemap or search results until the app is out.
export async function generateMetadata(props: LocaleProps) {
  return { ...await metadataForBook(props), robots: { index: false } };
}

export default async function PhotoBook({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return (
    <main className={styles.missing}>
      <h1>{no ? "Fotobok-appen kommer." : "The photo book app is on its way."}</h1>
      <p>{no ? "Vi lager en app som gjør bildene fra turen til en trykt fotobok. Den er ikke ute ennå." : "We are making an app that turns your trip photos into a printed photo book. It isn’t out yet."}{" "}
        <Link href={no ? "/no/projects" : "/projects"}>{no ? "Se hva annet vi har laget" : "See what else we have made"}</Link>.</p>
    </main>
  );
}
