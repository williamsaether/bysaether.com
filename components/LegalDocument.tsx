import { localPath } from "@/data/locale";
import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";
import { FiArrowLeft, FiArrowUpRight, FiDisc, FiFileText, FiFolder, FiLock, FiSliders } from "react-icons/fi";
import { documentsFor, policyIndex, type Product, type DocumentType } from "@/data/policies";
import styles from "@/app/legal.module.css";
import Contents from "./Contents";

const symbols = {
  "privacy-policy": FiLock, "terms-of-service": FiFileText, "manage-data": FiSliders,
  "cookie-policy": FiDisc, index: FiFolder,
};

export function DocumentCover({ type, children }: { type: keyof typeof symbols; children: ReactNode }) {
  const Symbol = symbols[type];
  return (
    <header className={styles.cover}>
      <div>{children}</div>
      <div className={styles.sheets} aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ "--sheet": i } as CSSProperties}>{i === 11 && <Symbol />}</span>
        ))}
      </div>
    </header>
  );
}

type Props = {
  norwegian?: boolean;
  product: Product;
  type: DocumentType;
  title: string;
  date: string;
  intro: ReactNode;
  children: ReactNode;
};

export default function LegalDocument({ norwegian: no = false, product, type, title, date, intro, children }: Props) {
  const sections: {id: string; title: string}[] = [];
  const body = Children.map(children, child => {
    if (!isValidElement<{children: string; id?: string}>(child) || child.type !== "h2") return child;
    const text = child.props.children;
    const id = child.props.id ?? text.toLowerCase().replaceAll("å", "a").replaceAll("ø", "o").replaceAll("æ", "ae").replace(/^\d+\. /, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
    sections.push({id, title: text});
    return cloneElement(child, {id});
  });
  const name = policyIndex[product].name;
  return (
    <main className={styles.page} data-product={product}>
      <DocumentCover type={type}>
        <div className={styles.path}>
          <a href={localPath("/legal", no)}><FiArrowLeft aria-hidden /> {no ? "Juridisk" : "Legal"}</a>
          <a href={localPath(product === "website" ? "/home" : `/${product}`, no)}>{name}</a>
        </div>
        <h1>{title}</h1>
        <p className={styles.date}>{date}</p>
      </DocumentCover>
      <div className={styles.reading}>
        {sections.length > 1 && <Contents sections={sections} norwegian={no} />}
        <article className={styles.body}>
          <div className={styles.lead}>{intro}</div>
          {body}
        </article>
      </div>
      <div className={styles.related}>
        <a href={localPath("/legal", no)}>{no ? "Alle dokumenter" : "All policies"} <FiArrowUpRight aria-hidden /></a>
        {documentsFor(product, no).filter(item => item.page !== type).map(item =>
          <a key={item.page} href={item.href}>{no ? `${item.label} · ${name}` : `${name} ${item.label.toLowerCase()}`} <FiArrowUpRight aria-hidden /></a>)}
      </div>
    </main>
  );
}
