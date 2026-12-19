"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import styles from "@/app/not-found.module.css";

export default function Missing() {
  const no = useParams()?.locale === "no";
  if (no) return (
    <main className={styles.missing}>
      <title>Fant ikke siden — BySaether</title>
      <h1>Vi finner ikke siden.</h1>
      <p>Gå til <Link href="/no/home">forsiden</Link>, se <Link href="/no/projects">alle prosjekter</Link> eller <Link href="/no/contact">få hjelp</Link>.</p>
    </main>
  );
  return (
    <main className={styles.missing}>
      <title>Page not found — BySaether</title>
      <h1>That page is missing.</h1>
      <p>Try the <Link href="/home">studio homepage</Link>, browse <Link href="/projects">all work</Link> or <Link href="/contact">get help</Link>.</p>
    </main>
  );
}
