import { FiArrowUpRight } from "react-icons/fi";
import { github } from "@/constants/Constants";
import ContactForm from "@/app/contact/ContactForm";
import styles from "@/app/contact/contact.module.css";
import { localPath, localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/contact",
  ["Contact William and get app support — BySaether", "Get help with a BySaether app or contact William about a website or app project."],
  ["Kontakt William og få hjelp med en app — BySaether", "Få hjelp med en app fra BySaether eller ta kontakt med William om et nytt prosjekt."],
);

export default async function Contact({ searchParams, params }: LocaleProps & { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  const no = (await params).locale === "no";
  return (
    <main>
      <ContactForm norwegian={no} initialSupport={topic !== "project"} />
      <nav className={styles.links} aria-label={no ? "Flere måter å få hjelp på" : "More ways to get help"}>
        <a href={localPath("/legal", no)}>{no ? "Personvern og data" : "Privacy and data controls"} <FiArrowUpRight aria-hidden /></a>
        <a href="https://discord.gg/GxcPtwvX4P">{no ? "Bli med på Discord" : "Join Discord"} <FiArrowUpRight aria-hidden /></a>
        <a href={github}>GitHub <FiArrowUpRight aria-hidden /></a>
      </nav>
    </main>
  );
}
