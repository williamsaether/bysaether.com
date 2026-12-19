"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projectEmail, supportEmail } from "@/constants/Constants";
import { Inquiry } from "../StudioControls";
import shared from "../page.module.css";
import styles from "./contact.module.css";

export default function ContactForm({ initialSupport, norwegian: no }: { initialSupport: boolean; norwegian: boolean }) {
  const [support, setSupport] = useState(initialSupport);
  function chooseSupport(next: boolean) {
    setSupport(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.delete("topic");
    else url.searchParams.set("topic", "project");
    window.history.replaceState(null, "", url);
  }
  const email = support ? supportEmail : projectEmail;
  return (
    <section id="contact" className={`${shared.contact} ${styles.panel}`}>
      <div>
        <div className={styles.tabs} role="group" aria-label={no ? "Hva kan jeg hjelpe deg med?" : "What can I help with?"}>
          <button aria-pressed={support} onClick={() => chooseSupport(true)}>{no ? "Apphjelp" : "App support"}</button>
          <button aria-pressed={!support} onClick={() => chooseSupport(false)}>{no ? "Nytt prosjekt" : "Start a project"}</button>
        </div>
        <div aria-live="polite">
          <h1>{no ? (support ? "Trenger du hjelp?" : "Hva vil du lage?") : support ? "Need a hand?" : "What are you building?"}</h1>
          <p>{no ? (support ? "Hvilken app bruker du? Fortell hva du forventet og hva som skjedde. Unngå å sende passord eller private lenker." : "Fortell litt om det du vil lage eller endre. Har du en nettside eller app fra før, kan du gjerne sende en lenke.") : support ? "Tell me which app you’re using, what you expected and what happened instead. Leave out passwords and private links." : "Tell me what you’d like to build or change. If you have a website or app already, feel free to include a link."}</p>
          <a className={shared.textLink} href={`mailto:${email}`}>{email} <FiArrowUpRight aria-hidden /></a>
        </div>
      </div>
      <div hidden={!support}><Inquiry norwegian={no} support /></div>
      <div hidden={support}><Inquiry norwegian={no} /></div>
    </section>
  );
}
