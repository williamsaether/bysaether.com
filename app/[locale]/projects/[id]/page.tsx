import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { localPath, pageMetadata } from "@/data/locale";
import { localizedWork, work } from "@/data/work";
import StoreLinks from "@/components/StoreLinks";
import styles from "@/app/projects/[id]/project.module.css";

type Props = {params: Promise<{id: string; locale: string}>};

export function generateStaticParams() {
  return work.map(({id}) => ({id}));
}

export async function generateMetadata({params}: Props) {
  const {id, locale} = await params;
  const no = locale === "no";
  const item = localizedWork(no).find(project => project.id === id);
  return item ? pageMetadata(`/projects/${id}`, no, `${item.name} — ${no ? "Prosjekt fra" : "Work by"} BySaether`, item.intro) : {};
}

export default async function Project({params}: Props) {
  const { id, locale } = await params;
  const no = locale === "no";
  const work = localizedWork(no);
  const index = work.findIndex(project => project.id === id);
  if (index < 0) notFound();
  const item = work[index];
  const next = work[(index + 1) % work.length];
  return (
    <main className={styles.page} data-project={id} data-shared-sky>
      <header className={styles.hero}>
        <div>
          <Link href={localPath("/projects", no)}><FiArrowLeft aria-hidden /> {no ? "Alle prosjekter" : "All work"}</Link>
          <h1>{item.name}</h1>
          <p>{item.intro}</p>
          <a href={item.href} className={styles.visit}>{item.action} <FiArrowUpRight aria-hidden /></a>
          <StoreLinks norwegian={no} id={item.id} />
        </div>
        <a className={styles.visual} href={item.href} data-cursor={no ? "Se" : "View"} aria-label={item.action}>
          <Image src={item.image} alt="" sizes="(max-width: 740px) 90vw, 46vw" priority />
        </a>
      </header>
      <section className={styles.story}>
        <div className={styles.visual}>
          <Image src={item.second} alt={id === "skando" ? (no ? "Skando på Mac sammenligner et utkast med teksten i App Store" : "Skando’s Mac editor comparing a sample listing with the live App Store text") : `${item.name} — ${item.decision}`} sizes="(max-width: 740px) 90vw, 46vw" />
        </div>
        <div>
          <h2>{item.decision}</h2>
          <p>{item.detail}</p>
          {id === "bysaether" && <small>{no ? "Bearbeidede høydedata" : "Adapted elevation data"} © <a href="https://www.kartverket.no/">Kartverket</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>}
          <Link href={localPath("/contact?topic=project", no)}>{no ? "Snakk med meg om et lignende prosjekt" : "Discuss a similar project"} <FiArrowUpRight aria-hidden /></Link>
        </div>
      </section>
      <a className={styles.next} href={localPath(`/projects/${next.id}`, no)}>
        <span>{no ? "Neste prosjekt" : "Next project"}</span><strong>{next.name} <FiArrowUpRight aria-hidden /></strong>
      </a>
    </main>
  );
}
