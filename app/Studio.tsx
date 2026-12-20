import { localPath, pageMetadata } from "@/data/locale";
import Link from "next/link";
import { cache } from "react";
import Services from "./services/Services";
import type { Metadata } from "next";
import { connection } from "next/server";
import Footer from "@/components/Footer";
import Pointer from "@/components/Pointer";
import { LuMountain } from "react-icons/lu";
import StudioMotion from "./StudioMotion";
import Image from "next/image";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { projectEmail } from "@/constants/Constants";
import { skando, work } from "@/data/work";
import { Inquiry, Navigation, ScrollLogo, SkandoPreview } from "./StudioControls";
import styles from "./page.module.css";

export function studioMetadata(no: boolean): Metadata {
  const title = no ? "BySaether — Nettsider og apper fra Norge" : "BySaether — Website and app design in Norway";
  const description = no
    ? "William Sæther designer og utvikler nettsider og apper i Norge. Se prosjekter og ta kontakt."
    : "William Sæther designs and builds websites and apps in Norway. Explore the work and get in touch.";
  return pageMetadata("/", no, title, description);
}

const recigrab = work.find(item => item.id === "recigrab")!;

const products = [
  { id: "ferne", en: "Save places from travel videos on a shared map.", nb: "Lagre steder fra reisevideoer på et kart du kan dele." },
  { id: "oneset", en: "Build a workout habit with one daily set.", nb: "Gjør trening til en vane med ett sett om dagen." },
  { id: "codecore", en: "Scan and organise barcodes and QR codes.", nb: "Skann og organiser strekkoder og QR-koder." },
  { id: "codegrab", en: "Turn a number on a webpage into a scannable code.", nb: "Gjør et tall på en nettside om til en skannbar kode." },
];

function ProductMark({ id }: { id: string }) {
  return <span aria-hidden className={`${styles.mark} ${styles[id]}`} />;
}

const peaks = [
  { name: "Slogen", height: "1,564", image: "slogen" },
  { name: "Romsdalshornet", height: "1,550", image: "horn" },
  { name: "Snøhetta", height: "2,286", image: "sno" },
];

const requestPeak = cache(() => peaks[Math.floor(Math.random() * peaks.length)]);

function Lines({ lines }: { lines: string[] }) {
  return lines.map(line => <span className={styles.line} key={line}><span>{line} </span></span>);
}

function Words({ text }: { text: string }) {
  return <p data-words>{text.split(" ").map((word, i) => <span key={i}>{word} </span>)}</p>;
}

export default async function Studio({ norwegian: no }: { norwegian: boolean }) {
  // Pick once per request so the preloaded image and the interactive terrain agree.
  await connection();
  const peak = requestPeak();
  return (
    <div id="top" lang={no ? "nb" : "en"} className={styles.studio}>
      <main>
        <section className={styles.hero} data-peak={peak.image}>
          <Navigation norwegian={no} />
          <div className={styles.landscape} aria-hidden>
            <div className={styles.vista}>
              <Image src={`/images/studio/${peak.image}.webp`} alt="" width={2304} height={1440}
                unoptimized loading="eager" fetchPriority="high" />
              <span className={styles.aurora} style={{ maskImage: `url(/images/studio/${peak.image}-sky.png)` }} />
            </div>
            <canvas />
          </div>
          <div className={styles.intro}>
            <p>{no
              ? "BySaether er et uavhengig design- og utviklingsstudio. Du jobber direkte med William Sæther."
              : "BySaether is an independent design and development studio. You work directly with William Sæther."}</p>
            <h1><Lines lines={no ? ["Nettsider og apper,", "designet og utviklet", "i Norge."] : ["Websites & apps,", "designed and built", "in Norway."]} /></h1>
            <div className={styles.ctas}>
              <a className={styles.primary} href={localPath("/contact?topic=project", no)}>{no ? "Ta kontakt" : "Start a project"} <FiArrowUpRight aria-hidden /></a>
              <Link className={styles.textLink} href={localPath("/projects", no)}>{no ? "Se prosjekter" : "View work"} <FiArrowUpRight aria-hidden /></Link>
            </div>
          </div>
          <div className={styles.peaks}>
            <LuMountain aria-hidden /> {peak.name}
            <span>{no ? peak.height.replace(",", " ") + " moh." : peak.height + " m"}</span>
          </div>
        </section>

        <Services norwegian={no} />

        <section id="work" className={styles.work}>
          <div className={styles.workIntro} data-reveal>
            <h2><Lines lines={[no ? "Utvalgte prosjekter." : "Selected work."]} /></h2>
            <p>{no ? "En Mac-app og en mobilapp fra BySaether." : "A Mac app and a mobile app built at BySaether."}</p>
          </div>
          <div className={styles.features} data-scenes>
            <article>
              <SkandoPreview norwegian={no} />
              <div data-depth className={styles.projectText}>
                <small>{no ? "Kommer snart til Mac" : "Mac app · Coming soon"}</small>
                <h3><a data-cursor={no ? "Se" : "View"} href={skando.href} aria-label="Skando ASO">Skando <FiArrowUpRight aria-hidden /></a></h3>
                <p>{no
                  ? "Hvilke ord bruker folk når de leter etter en app som din? I Skando kan du sammenligne søkeord fra land til land og skrive App Store-teksten på hvert språk."
                  : "What do people type into the App Store to find an app like yours? Skando lets you compare search terms by country and write a listing for each language."}</p>
              </div>
            </article>
            <article>
              <a data-cursor={no ? "Se" : "View"} className={styles.recigrab} href={localPath("/recigrab", no)} aria-label={no ? "Se ReciGrab" : "Visit ReciGrab"}>
                {[recigrab.image, recigrab.second].map(src => <Image data-depth key={src.src} src={src}
                  alt="" sizes="(max-width: 740px) 36vw, 20vw" />)}
              </a>
              <div data-depth className={styles.projectText}>
                <small>{no ? "App for iPhone og Android" : "iPhone and Android app"}</small>
                <h3><a data-cursor={no ? "Se" : "View"} href={localPath("/recigrab", no)}>ReciGrab <FiArrowUpRight aria-hidden /></a></h3>
                <p>{no
                  ? "Ingen vil spole i en video med mel på hendene. ReciGrab gjør teksten fra et innlegg om til en oppskrift med justerbare porsjoner og en egen visning for hvert trinn."
                  : "Nobody wants to scrub through a video with flour on their hands. ReciGrab turns a post’s caption into a recipe with adjustable servings and step-by-step cooking instructions."}</p>
              </div>
            </article>
          </div>
          <div className={styles.archiveLink}>
            <Link className={styles.textLink} href={localPath("/projects", no)}>{no ? "Se alle prosjektene" : "Explore all work"} <FiArrowUpRight aria-hidden /></Link>
          </div>
          <details className={styles.more}>
            <summary>
              {no ? "Flere produkter" : "More products"}
              <span className={styles.icons}>
                {products.map(({ id }) => <ProductMark key={id} id={id} />)}
              </span>
              <FiPlus aria-hidden />
            </summary>
            <p>{no
              ? "På tvers av appene registrerte RevenueCat rundt 158 aktive kunder i løpet av de 28 dagene frem til 18. desember 2026."
              : "Across the apps, RevenueCat recorded about 158 active customers in the 28 days ending 18 December 2026."}</p>
            {products.map(({ id, en, nb }) => {
              const project = work.find(item => item.id === id)!;
              const chrome = id === "codegrab";
              return (
                <a key={id} href={localPath(project.href, no)}>
                  <ProductMark id={id} />
                  <strong>{project.name}</strong>
                  <span>{no ? nb : en}
                    {chrome && <small>{no ? "Chrome Nettmarked · 10 ukentlige brukere i desember 2026" : "Chrome Web Store · 10 weekly users, December 2026"}</small>}
                  </span>
                  <FiArrowUpRight aria-hidden />
                </a>
              );
            })}
          </details>
        </section>

        <section id="about" className={styles.about} data-reveal>
          <div className={styles.portrait}><Image src="/images/team/william/side-portrait-FR_1x1.webp" width={600} height={600} sizes="(max-width: 740px) 55vw, 28vw" alt="William Sæther" /></div>
          <div>
            <h2><Lines lines={[no ? "Hei, jeg er William." : "Hi, I’m William."]} /></h2>
            <Words text={no
              ? "Jeg er designer og utvikler i Norge. Jeg startet BySaether for å gi ut mine egne apper."
              : "I’m a designer and developer based in Norway. I started BySaether as a home for my apps."} />
            <Words text={no
              ? "På fritiden liker jeg å filme norsk natur med drone. Fjellet øverst på siden er et lite nikk til det."
              : "When I’m away from my desk, I like filming Norway from above with my drone. That’s where the idea for the mountain came from."} />
          </div>
        </section>

        <section id="contact" className={styles.contact} data-reveal>
          <div>
            <h2><Lines lines={no ? ["Hva vil", "du lage?"] : ["What do you", "want to build?"]} /></h2>
            <p>{no ? "Skriv gjerne noen ord om prosjektet ditt. Meldingen går rett til meg." : "A few words about your project are enough. Your message goes straight to me."}</p>
            <a className={styles.textLink} href={`mailto:${projectEmail}`}>{projectEmail} <FiArrowUpRight aria-hidden /></a>
          </div>
          <Inquiry norwegian={no} />
        </section>
      </main>
      <Footer norwegian={no} terrain />
      <ScrollLogo norwegian={no} home />
      <Pointer />
      <StudioMotion />
    </div>
  );
}
