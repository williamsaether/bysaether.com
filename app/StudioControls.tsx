'use client'

import { localPath } from "@/data/locale";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiArrowUpRight, FiGlobe, FiMenu, FiX } from "react-icons/fi";
import { skando } from "@/data/work";
import styles from "./page.module.css";
import { projectEmail, supportEmail } from "@/constants/Constants";

type Language = { norwegian: boolean };

export function ScrollLogo({ norwegian: no, home = false }: Language & { home?: boolean }) {
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const logo = link.current!;
    const header = logo.parentElement?.querySelector("header");
    if (!header) return;

    const observer = new IntersectionObserver(([entry]) => {
      logo.toggleAttribute("data-visible", !entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <a ref={link} className={styles.scrollLogo} href={home ? "#top" : localPath("/home", no)}
      aria-label={home ? (no ? "Til toppen" : "Back to top") : (no ? "BySaether – forsiden" : "BySaether home")}>
      <Image src="/images/bysaether-short.svg" width={21} height={19} alt="" />
    </a>
  );
}

export function Navigation({ norwegian: no, interior = false, path = "/" }: Language & { interior?: boolean; path?: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  return (
    <header className={styles.header} onKeyDown={e => {
      if (open && e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }} onBlur={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) close();
    }}>
      <a href={localPath(interior ? "/home" : "/", no)} onClick={close}>
        <Image className={styles.logo} src="/images/bysaether.svg" width={162} height={30} alt="BySaether" priority />
      </a>
      <button className={styles.menuToggle} ref={toggle} type="button" aria-expanded={open}
        aria-label={open ? (no ? "Lukk meny" : "Close menu") : (no ? "Åpne meny" : "Open menu")}
        onClick={() => setOpen(!open)} aria-controls="navigation">
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav id="navigation" className={styles.navigation} data-open={open} onClick={close}
        aria-label={no ? "Hovedmeny" : "Main"}>
        <Link href={localPath("/services", no)}>{no ? "Tjenester" : "Services"}</Link>
        <Link href={localPath("/projects", no)}>{no ? "Prosjekter" : "Work"}</Link>
        <Link href={localPath("/about", no)}>{no ? "Om studioet" : "About"}</Link>
        <a className={styles.mobileContact} href={localPath("/contact?topic=project", no)}>{no ? "Ta kontakt" : "Get in touch"}</a>
      </nav>
      <div className={styles.actions}>
        <a className={styles.lang} href={localPath(path, !no)}
          onClick={event => {
            const current = window.location;
            const destination = current.pathname.replace(/^\/no(?=\/|$)/, "") || "/";
            event.currentTarget.href = localPath(destination, !no) + current.search + current.hash;
          }} hrefLang={no ? "en" : "nb"}
          aria-label={no ? "English" : "Norsk"} lang={no ? "en" : "nb"}>
          <FiGlobe aria-hidden />{no ? "EN" : "NO"}
        </a>
        <a className={styles.outline} href={localPath("/contact?topic=project", no)} onClick={close}>
          {no ? "Ta kontakt" : "Get in touch"} <FiArrowUpRight aria-hidden />
        </a>
      </div>
    </header>
  );
}

export function SkandoPreview({ norwegian: no }: Language) {
  const [listings, setListings] = useState(false);
  return (
    <div className={styles.skando}>
      <a href={skando.href} data-cursor={no ? "Se" : "View"}>
        <Image data-depth aria-hidden={listings} src={skando.image} width={2480} height={1744} unoptimized
          alt={no ? "Skando på Mac viser søkeord og rangeringer for en eksempelapp" : "Skando on Mac comparing keywords and rankings for a sample app"} />
        <Image data-depth aria-hidden={!listings} src={skando.second} width={2480} height={1744} unoptimized
          alt={no ? "Skando på Mac viser App Store-teksten for en eksempelapp" : "Skando on Mac editing a sample app’s App Store listing"} />
      </a>
      <div role="group" aria-label={no ? "Visning i Skando" : "Skando preview"}>
        <button type="button" aria-pressed={!listings} onClick={() => setListings(false)}>{no ? "Søkeord" : "Keywords"}</button>
        <button type="button" aria-pressed={listings} onClick={() => setListings(true)}>{no ? "App Store-tekst" : "Listings"}</button>
      </div>
    </div>
  );
}

export function Inquiry({ norwegian: no, support = false }: Language & { support?: boolean }) {
  const address = support ? supportEmail : projectEmail;
  const [state, setState] = useState<"idle" | "pending" | "sent" | "failed" | "limited">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "pending") return;
    const data = new FormData(e.currentTarget);
    if (!String(data.get("message")).trim()) {
      const message = e.currentTarget.querySelector("textarea")!;
      message.setCustomValidity(no ? "Skriv en melding." : "Enter a message.");
      message.reportValidity();
      return;
    }
    setState("pending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), kind: support ? "support" : "project" }),
      });
      if (response.status === 429) return setState("limited");
      setState(response.ok && (await response.json()).success ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  if (state === "sent") {
    return <p role="status">{no ? "Meldingen er sendt. Takk for at du tok kontakt!" : "Message sent. Thanks for getting in touch!"}</p>;
  }

  return (
    <form className={styles.form} method="post" onSubmit={submit}>
      <input name="website" tabIndex={-1} autoComplete="off" hidden />
      <label>{no ? "Navn" : "Name"}<input name="name" autoComplete="name" required maxLength={255} pattern=".*\S.*" /></label>
      <label>{no ? "E-post" : "Email"}<input type="email" name="email" autoComplete="email" required maxLength={255} /></label>
      <label>{no ? "Melding" : "Message"}
        <textarea onInput={event => event.currentTarget.setCustomValidity("")} name="message" rows={4} required maxLength={5000}
          placeholder={support ? (no ? "Hvilken app og enhet bruker du? Hva skjedde?" : "Which app and device are you using? What happened?") : no ? "Fortell litt om prosjektet ditt." : "Tell me about your project."} />
      </label>
      {(state === "failed" || state === "limited") && <p role="alert">
        {state === "limited"
          ? (no ? "For mange forsøk. Prøv igjen senere eller send e-post til " : "Too many attempts. Try later or email ")
          : (no ? "Kunne ikke sende. Prøv igjen eller send e-post til " : "Couldn’t send. Try again or email ")}
        <a href={`mailto:${address}`}>{address}</a>.
      </p>}
      <button className={styles.primary} type="submit" disabled={state === "pending"}>
        {state === "pending" ? (no ? "Sender…" : "Sending…") : (no ? "Send melding" : "Send message")}
        <FiArrowUpRight aria-hidden />
      </button>
    </form>
  );
}
