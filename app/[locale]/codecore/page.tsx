import { codecoreScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/codecore",
  ["CodeCore — Barcode and QR scanner", "Keep barcodes and QR codes in named lists. Save a loyalty card, bring up a ticket or scan a whole batch of labels."],
  ["CodeCore — Skanner for strekkoder og QR-koder", "Samle strekkoder og QR-koder i egne lister. Lagre et medlemskort, hent frem en billett eller skann en hel bunke etiketter."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="codecore" norwegian={no}
    headline={no ? "Skann én gang. Finn igjen." : "Scan once. Find it again."}
    description={no ? "Samle strekkoder og QR-koder i egne lister. Lagre et medlemskort, hent frem en billett eller skann en hel bunke etiketter." : "Keep barcodes and QR codes in named lists. Save a loyalty card, bring up a ticket or scan a whole batch of labels."}
    chapters={no ? [
      ["Skann", "Bruk kameraet eller et bilde.", "Rett kameraet mot en strekkode eller QR-kode, velg et lagret bilde eller skriv inn verdien selv.", codecoreScreens.scan],
      ["Historikk", "Finn det siste du skannet.", "Bla gjennom skanninger etter dato. En liten forhåndsvisning ved hvert navn hjelper deg å finne riktig kode.", codecoreScreens.recent],
      ["Strekkode", "Klar til skanning.", "Vis strekkoden i fullskjerm i kassa eller slå opp nummeret på en nettside du velger selv.", codecoreScreens.barcode],
      ["Søk", "Husker du bare noen få sifre?", "Skriv inn deler av nummeret eller navnet for å korte ned listen. Trykk på et treff for å åpne koden.", codecoreScreens.search],
    ] : [
      ["Scan", "Start with a camera or a photo.", "Point the camera at a barcode or QR code, choose a saved image or enter the value by hand.", codecoreScreens.scan],
      ["History", "Find the last thing you scanned.", "Browse recent scans by date. The preview next to each name helps you spot the right code.", codecoreScreens.recent],
      ["Barcode", "Ready for the scanner.", "Show the barcode full screen at checkout or look up its number on a website you choose.", codecoreScreens.barcode],
      ["Search", "Only remember a few digits?", "Type part of a number or name to narrow down the list, then tap a result to open the code.", codecoreScreens.search],
    ]} />;
}
