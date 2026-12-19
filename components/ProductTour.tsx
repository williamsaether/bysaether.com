"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import styles from "./ProductLandingPage.module.css";

export type Chapter = [label: string, title: string, description: string, screen: StaticImageData];

export default function ProductTour({ norwegian: no, id, name, chapters }: { norwegian: boolean; id: string; name: string; chapters: Chapter[] }) {
  const [current, setCurrent] = useState(0);
  const [label, title, description, screen] = chapters[current];
  const desktop = id === "codegrab";
  return (
    <section id="tour" className={styles.tour} aria-label={no ? `Slik fungerer ${name}` : `How ${name} works`}>
      <div className={styles.switcher} role="group" aria-label={no ? "Utforsk funksjonene" : "Explore features"}>
        {chapters.map(([text], i) => (
          <button key={text} type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>{text}</button>
        ))}
      </div>
      <div className={styles.preview}>
        <Image key={screen.src} src={screen} alt={`${name} — ${label}`}
          sizes={desktop ? "60vw" : "350px"} />
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={screen.src} className={styles.explanation}>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>
    </section>
  );
}
