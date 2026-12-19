import { codegrabScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codegrab",
  ["CodeGrab — Barcodes and QR codes for Chrome", "Right-click a value on a webpage to turn it into a barcode or QR code. CodeGrab runs in Chrome and works offline."],
  ["CodeGrab — Strekkoder og QR-koder i Chrome", "Høyreklikk på en verdi på en nettside for å lage en strekkode eller QR-kode. CodeGrab kjører i Chrome og fungerer uten nett."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="codegrab" norwegian={no}
    headline={no ? "Gjør et tall skannbart." : "Make a number scannable."}
    description={no ? "Høyreklikk på en verdi på en nettside for å lage en strekkode eller QR-kode. CodeGrab kjører i Chrome og fungerer uten nett." : "Right-click a value on a webpage to turn it into a barcode or QR code. CodeGrab runs in Chrome and works offline."}
    chapters={no ? [
      ["Lag kode", "Behold nettsiden i sikte.", "Velg et element eller skriv inn en verdi selv. Koden vises over siden, klar til å skannes, kopieres eller lastes ned som PNG.", codegrabScreens.barcode],
      ["Husk felt", "Samme felt, ny bestilling.", "La CodeGrab huske hvor verdien står på nettstedet. Neste gang du åpner en side med samme oppsett, kan utvidelsen lage den nye koden automatisk.", codegrabScreens.qr],
    ] : [
      ["Generate", "Keep the page in view.", "Pick an element or enter a value by hand. The code opens over the page, ready to scan, copy or download as a PNG.", codegrabScreens.barcode],
      ["Remember", "Same field, different order.", "Let CodeGrab remember where the value appears on this site. The next time you open a matching page, it can generate the new code automatically.", codegrabScreens.qr],
    ]} />;
}
