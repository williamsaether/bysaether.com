import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { projectEmail } from "@/constants/Constants";
import styles from "@/app/about/about.module.css";
import { localPath, localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/about",
  ["William Sæther — About BySaether", "Meet William Sæther, the designer and developer behind BySaether in Norway."],
  ["William Sæther — Om BySaether", "Møt William Sæther, designeren og utvikleren bak BySaether."],
);

export default async function About({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <div>
          <h1>{no ? "Hei, jeg heter William Sæther." : "Hi, I’m William Sæther."}</h1>
          <p>{no ? "Jeg er designer og utvikler i Norge. I BySaether lager jeg nettsider og apper." : "I’m a designer and developer based in Norway. BySaether is my studio for websites and apps."}</p>
          <a href={`mailto:${projectEmail}`}>{projectEmail} <FiArrowUpRight aria-hidden /></a>
        </div>
        <div className={styles.portrait}>
          <Image src="/images/team/william/side-portrait-FR_1x1.webp" width={900} height={900} priority sizes="(max-width: 740px) 86vw, 38vw" alt="William Sæther" />
        </div>
      </section>
      <section className={styles.story}>
        <h2>{no ? "Slik begynte det." : "How it started."}</h2>
        <div>
          <p>{no ? "Jeg startet BySaether for å gi ut mine egne apper. ReciGrab og Ferne løser det samme problemet. Du lagrer en video for én liten detalj og må se hele videoen på nytt for å finne den igjen." : "I started BySaether to publish my own apps. Two of them, ReciGrab and Ferne, tackle the same problem. You save a video for one detail and end up watching the whole thing again to find it."}</p>
          <p>{no ? "ReciGrab samler ingredienser og fremgangsmåte i en oppskrift du kan følge på kjøkkenet. Ferne finner stedene i en reisevideo og viser dem på et kart." : "ReciGrab puts the ingredients and instructions in a recipe you can cook from. Ferne takes the places in a travel video and puts them on a map."}</p>
          <Link href={localPath("/projects", no)}>{no ? "Se prosjektene" : "Explore the work"} <FiArrowUpRight aria-hidden /></Link>
        </div>
      </section>
      <section className={styles.landscape}>
        <Image src="/images/studio/horn.webp" alt="" fill unoptimized />
        <div>
          <h2>{no ? "Norge fra lufta." : "Above Norway."}</h2>
          <p>{no ? "På fritiden liker jeg å ta med dronen ut og filme landskapet. Derfor har også forsiden fått et lite stykke norsk natur. Tusenvis av punkter følger terrenget på et ekte norsk fjell." : "In my spare time I like taking my drone out to film the landscape. The mountain on the homepage is a nod to that. It’s a view of real Norwegian terrain made from thousands of points."}</p>
          <small>Romsdalshornet · {no ? "Bearbeidede høydedata" : "Adapted elevation data"} © <a href="https://www.kartverket.no/">Kartverket</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small>
        </div>
      </section>
      <nav className={styles.links} aria-label={no ? "Mer om William" : "More about William"}>
        <a href="https://william.bysaether.com">{no ? "Min portefølje" : "Personal portfolio"} <FiArrowUpRight aria-hidden /></a>
        <a href="https://www.linkedin.com/in/williamsaether/">LinkedIn <FiArrowUpRight aria-hidden /></a>
        <a href="https://github.com/williamsaether">GitHub <FiArrowUpRight aria-hidden /></a>
      </nav>
    </main>
  );
}
