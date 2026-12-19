import { localPath } from "@/data/locale";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import Devices from "./Devices";
import styles from "../page.module.css";

const services = [
  {
    heading: { en: "Websites", nb: "Nettsider" },
    items: [
      {
        en: ["New websites", "I design and build landing pages, portfolios and company websites. I can help you decide what goes on each page."],
        nb: ["Nye nettsider", "Jeg lager landingssider, porteføljer og nettsider for bedrifter. Jeg kan også hjelpe deg med å velge innhold til hver side."],
      },
      {
        en: ["Redesigns", "I can give your existing site a new look, simplify the menus and adapt the layout for phones and larger screens."],
        nb: ["Redesign", "Jeg kan gi nettsiden et nytt uttrykk, gjøre menyene enklere og bygge om sider som er vanskelige å bruke på mobil."],
      },
      {
        en: ["Features", "Your site can connect to your booking system, collect enquiries through a custom form or let you publish updates yourself."],
        nb: ["Funksjoner", "Nettsiden kan kobles til bookingsystemet ditt og ha et eget kontaktskjema. Du kan også få en enkel måte å publisere innhold på."],
      },
    ],
  },
  {
    heading: { en: "Apps and tools", nb: "Apper og verktøy" },
    items: [
      {
        en: ["iPhone & Android", "I design and develop mobile apps, from the first sketches to the App Store and Google Play."],
        nb: ["iPhone og Android", "Jeg designer og utvikler mobilapper, fra de første skissene til publisering i App Store og Google Play."],
      },
      {
        en: ["Mac apps", "I build apps for macOS. Skando, for example, lets developers compare App Store search terms across countries in one window."],
        nb: ["Mac-apper", "Jeg lager apper for macOS. I Skando kan utviklere for eksempel sammenligne søkeord i App Store på tvers av land i samme vindu."],
      },
      {
        en: ["Web tools", "A price calculator for customers or an order dashboard for your team can run directly in the browser."],
        nb: ["Nettverktøy", "En priskalkulator for kundene dine eller en ordreoversikt for de ansatte kan kjøre rett i nettleseren."],
      },
    ],
  },
];

export default function Services({ norwegian: no = false, standalone = false }: { norwegian?: boolean; standalone?: boolean }) {
  const Title = standalone ? "h1" : "h2";
  const Heading = standalone ? "h2" : "h3";
  return (
    <section id="services" className={styles.services} data-reveal>
      <div>
        <Title><span className={styles.line}><span>{no ? "Tjenester." : "Services."}</span></span></Title>
        <Devices standalone={standalone} />
      </div>
      <div>
        {services.map(({ heading, items }, index) => (
          <article key={heading.en}>
            <Heading>{no ? heading.nb : heading.en}</Heading>
            <dl>
              {items.map(({ en, nb }) => {
                const [label, detail] = no ? nb : en;
                return <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>;
              })}
            </dl>
            {standalone && (
              <Link className={styles.textLink} href={localPath(index === 0 ? "/projects/bysaether" : "/projects", no)}>
                {no ? (index === 0 ? "Slik ble nettsiden laget" : "Se prosjektene") : (index === 0 ? "How this website was built" : "Explore the work")} <FiArrowUpRight aria-hidden />
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
