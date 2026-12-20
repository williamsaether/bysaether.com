import { localPath } from "@/data/locale";
import Image from "next/image";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { documentsFor, type Product } from "@/data/policies";
import { work } from "@/data/work";
import ProductTour, { type Chapter } from "./ProductTour";
import StoreLinks from "./StoreLinks";
import styles from "./ProductLandingPage.module.css";

type Props = {
  norwegian: boolean;
  id: Exclude<Product, "website">;
  headline: string;
  description: string;
  chapters: Chapter[];
};

export default function ProductLandingPage({ norwegian: no, id, headline, description, chapters }: Props) {
  const product = work.find(item => item.id === id)!;
  const { name, image, second } = product;
  const icon = ["oneset", "ferne"].includes(id) ? "logo-1024.png" : "logo.svg";
  const desktop = id === "codegrab";
  return (
    <main className={styles.product} data-product={id} data-shared-sky>
      <section className={styles.hero}>
        <div className={styles.copy}>
          <div className={styles.brand}>
            <Image src={`/images/${id}/${icon}`} alt="" width={52} height={52} />{name}
          </div>
          <h1>{headline}</h1>
          <p>{description}</p>
          <StoreLinks norwegian={no} id={id} />
          <a href="#tour" className={styles.explore}>{no ? "Se hvordan det fungerer" : "See how it works"} <FiArrowDown aria-hidden /></a>
        </div>
        <a href="#tour" className={styles.art} data-cursor={no ? "Utforsk" : "Explore"} aria-label={no ? `Utforsk ${name}` : `Explore ${name} features`}>
          <svg viewBox="-300 -300 600 600" aria-hidden>
            {Array.from({length: 16}, (_, i) => {
              if (id === "ferne") return <ellipse key={i} rx={285} ry={i * 18 + 10} transform="rotate(-28)" />;
              if (id === "oneset") return <circle key={i} r={150 + 9 * i} strokeDasharray={`${(150 + 9 * i) * 5.5} 500`} transform={`rotate(${i * 11})`} />;
              if (id === "recigrab") return <ellipse key={i} rx={272} ry={128} transform={`rotate(${i * 11.25})`} />;
              return <rect key={i} x={-270 + i * 16} y={-240} width={270} height={480} rx={38} transform="rotate(20)" />;
            })}
          </svg>
          {!desktop && <Image src={second} alt="" sizes="(max-width: 740px) 40vw, 19vw" priority />}
          <Image src={image} alt="" sizes={desktop ? "60vw" : "(max-width: 740px) 48vw, 23vw"} priority />
        </a>
      </section>
      <ProductTour norwegian={no} id={id} name={name} chapters={chapters} />
      <section className={styles.help}>
        <h2>{no ? "Hjelp med" : "Help with"} {name}</h2>
        <nav aria-label={no ? `Hjelp og vilkår for ${name}` : `${name} help and policies`}>
          <a href={localPath("/contact", no)}>{no ? "Kontakt brukerstøtte" : "Contact support"} <FiArrowUpRight aria-hidden /></a>
          {documentsFor(id, no).map(({href, label}) => <a key={href} href={href}>{label} <FiArrowUpRight aria-hidden /></a>)}
          {desktop && <a href="https://github.com/williamsaether/CodeGrab">{no ? "Se på GitHub" : "View on GitHub"} <FiArrowUpRight aria-hidden /></a>}
        </nav>
      </section>
    </main>
  );
}
