import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import Archive from "@/app/projects/Archive";
import styles from "@/app/projects/projects.module.css";
import { localPath, localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/projects",
  ["Work — BySaether", "Explore websites, apps and Chrome extensions designed and built by William Sæther."],
  ["Prosjekter — BySaether", "Se nettsider, apper og Chrome-utvidelser som William Sæther har designet og utviklet."],
);

export default async function Projects({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return (
    <main className={styles.page}>
      <header>
        <h1>{no ? "Prosjekter." : "Work."}</h1>
        <p>{no ? "Nettsider, apper og verktøy fra BySaether. I hvert prosjekt kan du se hvilket problem jeg ville løse, og hvordan det formet designet." : "Websites, apps and tools built at BySaether. Each project tells the story of one problem and how the design solves it."}</p>
      </header>
      <Archive norwegian={no} />
      <div className={styles.end}>
        <p>{no ? "Har du et prosjekt i tankene?" : "Have a project of your own?"}</p>
        <Link href={localPath("/contact?topic=project", no)}>{no ? "Fortell meg om det" : "Tell me about it"} <FiArrowUpRight aria-hidden /></Link>
      </div>
    </main>
  );
}
