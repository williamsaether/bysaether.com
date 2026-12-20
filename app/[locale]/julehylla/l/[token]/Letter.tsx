"use client";

import { useState } from "react";
import styles from "./letter.module.css";

export type LetterCard = {
  token: string;
  from: string;
  to: string;
  text: string;
  inside: string;
  photoUrl: string | null;
};

export function Letter({ letter, no }: { letter: LetterCard; no: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <main className={styles.page}>
      {open ? (
        <>
          <article className={styles.card}>
            {/* eslint-disable-next-line @next/next/no-img-element -- a private link that lasts an hour: not for the image cache */}
            {letter.photoUrl ? (
              <img
                src={letter.photoUrl}
                alt={
                  no ? `Bilde fra ${letter.from}` : `Photo from ${letter.from}`
                }
              />
            ) : null}
            <h1 className={styles.title}>{letter.text} ♡</h1>
<p className={styles.from}>{no?"Juleklem fra ":"With love from "}{letter.from}</p>
</article>
            {letter.inside ? (
              <p className={styles.inside}>{letter.inside}</p>
            ) : null}

          <a className={styles.button} href={`julehylla://l/${letter.token}`}>
            {no ? "Sett kortet på hylla" : "Put it on your shelf"}
          </a>
          <p className={styles.note}>
            {no
              ? "Med Julehylla på telefonen står kortet framme hele jula."
              : "With Julehylla on your phone, the card stays up all Christmas."}
          </p>
        </>
      ) : (
        <>
          <h1 className={styles.title}>
            {no ? `Til ${letter.to}` : `To ${letter.to}`}
          </h1>
          <button
            type="button"
            className={styles.envelope}
            onClick={() => setOpen(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/julehylla/envelope.png"
              alt=""
              width={720}
              height={480}
            />
            <span>{no ? "Åpne brevet" : "Open the letter"}</span>
          </button>
        </>
      )}
    </main>
  );
}
