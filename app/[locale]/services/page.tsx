import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Services from "@/app/services/Services";
import styles from "@/app/projects/projects.module.css";
import { localPath, localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/services",
  ["Website and app development — BySaether", "Website design, redesigns, mobile and Mac apps, and custom web tools by William Sæther in Norway."],
  ["Nettsider og apputvikling — BySaether", "William Sæther designer og utvikler nettsider, mobilapper, Mac-apper og nettverktøy i Norge."],
);

export default async function ServicesPage({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return (
    <main>
      <Services norwegian={no} standalone />
      <div className={styles.end} style={{ margin: "0 var(--edge) var(--space)" }}>
        <p>{no ? "Har du et prosjekt i tankene?" : "Have a project in mind?"}</p>
        <Link href={localPath("/contact?topic=project", no)}>{no ? "Ta kontakt" : "Start a project"} <FiArrowUpRight aria-hidden /></Link>
      </div>
    </main>
  );
}
