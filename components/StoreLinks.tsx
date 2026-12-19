import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import projects from "@/data/projects";
import styles from "./ProductLandingPage.module.css";

export default function StoreLinks({ id, norwegian: no }: { id: string; norwegian: boolean }) {
  const links = projects.find(project => project.id === id)?.appStore;
  if (!links) return null;
  return (
    <div className={styles.stores}>
      {links.apple && <a href={links.apple}><Image src={no ? "/images/appstore/apple-no.svg" : "/images/appstore/apple-darkmode.svg"} alt={no ? "Last ned fra App Store" : "Download on the App Store"} width={150} height={50} /></a>}
      {links.google && <a href={links.google}><Image src={no ? "/images/appstore/google-no.png" : "/images/appstore/google.svg"} className={no ? styles.googleNO : undefined} unoptimized alt={no ? "Last ned på Google Play" : "Get it on Google Play"} width={no ? 646 : 180} height={no ? 250 : 53} /></a>}
      {links.chrome && <a href={links.chrome}>
        {no ? <span className={styles.chrome}>Hent fra Chrome Nettmarked <FiArrowUpRight aria-hidden /></span>
          : <Image src="/images/appstore/cws-darkmode.png" alt="Get it on the Chrome Web Store" width={178} height={50} />}
      </a>}
    </div>
  );
}
