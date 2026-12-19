import { FiArrowUpRight } from "react-icons/fi";
import { businessAddress, businessName, orgNumber, supportEmail } from "@/constants/Constants";
import { documentsFor, policyIndex, type Product } from "@/data/policies";
import { DocumentCover } from "@/components/LegalDocument";
import styles from "@/app/legal.module.css";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/legal",
  ["Privacy, terms and data controls — BySaether", "Find privacy policies, terms and data settings for BySaether and its apps."],
  ["Personvern og vilkår — BySaether", "Finn personvernerklæringer, bruksvilkår og datainnstillinger for BySaether og appene våre."],
);

export default async function Legal({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return (
    <main className={styles.page}>
      <DocumentCover type="index">
        <h1>{no ? "Juridisk." : "Legal."}</h1>
        <p>{no ? "Her finner du personvernerklæringer, bruksvilkår og veiledninger for å administrere dataene dine." : "Find a privacy policy, check the terms for an app or see how to manage your data."}</p>
      </DocumentCover>
      <div className={styles.directory}>
        {(Object.keys(policyIndex) as Product[]).map(id => (
          <section id={id} key={id}>
            <h2>{id === "website" ? "BySaether.com" : policyIndex[id].name}</h2>
            <div>
              {documentsFor(id, no).map(({href, label}) => (
                <a key={href} href={href}>{label} <FiArrowUpRight aria-hidden /></a>
              ))}
            </div>
          </section>
        ))}
        <section>
          <h2>{no ? "Foretak" : "Company"}</h2>
          <address>{businessName}<br />Org.nr. {orgNumber}<br />{no ? businessAddress.replace("Norway", "Norge") : businessAddress}<br />
            <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </address>
        </section>
      </div>
    </main>
  );
}
