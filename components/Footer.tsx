import { localPath } from "@/data/locale";
import Link from "next/link";
import Image from "next/image";
import { businessName, github, instagram, linkedin, orgNumber } from "@/constants/Constants";
import styles from "@/app/page.module.css";

export default function Footer({ norwegian: no = false, terrain = false }: { norwegian?: boolean; terrain?: boolean }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.identity}>
        {terrain && <Image src="/images/bysaether-short.svg" width={38} height={34} alt="BySaether" />}
        <small>© 2027 {businessName}<br />Org.nr. {orgNumber}</small>
      </div>
      <div>
        <Link href={localPath("/projects", no)}>{no ? "Alle prosjekter" : "All work"}</Link>
        <a href={localPath("/about", no)}>{no ? "Om studioet" : "About"}</a>
        <a href={localPath("/contact", no)}>{no ? "Apphjelp" : "App support"}</a>
      </div>
      <div><a href={linkedin}>LinkedIn</a><a href={instagram}>Instagram</a><a href={github}>GitHub</a></div>
      <div><a href={localPath("/legal", no)}>{no ? "Juridisk" : "Legal"}</a><a href={localPath("/privacy-policy", no)}>{no ? "Personvern" : "Privacy"}</a><a href={localPath("/cookie-policy", no)}>{no ? "Informasjonskapsler" : "Cookies"}</a></div>
      {terrain && <small>{no ? "Bearbeidede høydedata" : "Adapted terrain data"} © <a href="https://www.kartverket.no/">Kartverket</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>}
      <div className={styles.signature} aria-hidden><Image data-signature src="/images/bysaether.svg" width={2901} height={538} alt="" /></div>
    </footer>
  );
}
