import { ferneScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/ferne",
  ["Ferne — Save places from travel videos", "Share a travel video with Ferne. Save places on your globe and keep the original post. On iPhone, you can plan trips together in shared lists."],
  ["Ferne — Lagre steder fra reisevideoer", "Del en reisevideo med Ferne. Lagre stedene på globusen og ta vare på innlegget. På iPhone kan dere planlegge turen sammen i delte lister."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="ferne" norwegian={no}
    headline={no ? "Finn stedene i videoene dine." : "Pin the places in your reels."}
    description={no ? "Del en reisevideo med Ferne. Lagre stedene på globusen og ta vare på innlegget. På iPhone kan dere planlegge turen sammen i delte lister." : "Share a travel video with Ferne. Save places on your globe and keep the original post. On iPhone, you can plan trips together in shared lists."}
    chapters={no ? [
      ["Importer", "Hvor ble det filmet?", "Del en lenke fra Instagram, TikTok eller Facebook. Sjekk stedene Ferne fant og gi et hint hvis innlegget mangler noe.", ferneScreens.review],
      ["Globus", "Hva er i nærheten?", "Snurr på globusen og zoom inn til gatenivå. Dine egne steder lagres på telefonen. Steder du legger i en delt liste, blir synlige for de andre på listen.", ferneScreens.globe],
      ["Lister", "Planlegg turen sammen.", "På iPhone kan du logge inn med Apple og bli med på en delt liste gratis. Du trenger Ferne Pro for å opprette en.", ferneScreens.places],
      ["Steder", "Hvorfor lagret du dette stedet?", "Se innlegget igjen, skriv et notat eller åpne stedet i Apple Kart eller Google Maps. På både Android og iPhone kan du dele listen som tekst eller eksportere den til Google My Maps.", ferneScreens.santorini],
      ["Besøkt", "Marker hvor du har vært.", "Merk et sted som besøkt eller trykk og hold på et land på globusen. Se hvor du har vært og hva du har igjen på listen.", ferneScreens.countries],
    ] : [
      ["Import", "Where was that filmed?", "Share a link from Instagram, TikTok or Facebook. Check the places Ferne found and add a hint if the post left something out.", ferneScreens.review],
      ["Globe", "See what’s nearby.", "Spin the globe and zoom down to street level. Your personal places are stored on your phone. When you add a place to a shared list, others on the list can see it.", ferneScreens.globe],
      ["Lists", "Plan a trip together.", "On iPhone, sign in with Apple to join a shared list for free. Creating one requires Ferne Pro.", ferneScreens.places],
      ["Places", "Remember why you saved it.", "Rewatch the post, add a note or open a place in Apple Maps or Google Maps. On Android and iPhone, share a list as text or export it for Google My Maps.", ferneScreens.santorini],
      ["Visited", "Mark where you’ve been.", "Mark a place as visited or press and hold a country on the globe. See what you’ve covered and what’s still on your list.", ferneScreens.countries],
    ]} />;
}
