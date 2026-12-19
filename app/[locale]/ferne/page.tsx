import { ferneScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/ferne",
  ["Ferne — Save places from travel videos", "Send Ferne a travel video. Find the places on your own globe, keep the original post and plan a trip with friends."],
  ["Ferne — Lagre steder fra reisevideoer", "Del en reisevideo med Ferne. Se stedene på din egen globus, ta vare på innlegget og planlegg turen med venner."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="ferne" norwegian={no}
    headline={no ? "Finn stedene i videoene dine." : "Pin the places in your reels."}
    description={no ? "Del en reisevideo med Ferne. Se stedene på din egen globus, ta vare på innlegget og planlegg turen med venner." : "Send Ferne a travel video. Find the places on your own globe, keep the original post and plan a trip with friends."}
    chapters={no ? [
      ["Importer", "Hvor ble det filmet?", "Del en lenke fra Instagram, TikTok eller Facebook. Sjekk stedene Ferne fant og gi et hint hvis innlegget mangler noe.", ferneScreens.review],
      ["Globus", "Hva er i nærheten?", "Snurr på globusen og zoom inn til gatenivå. Stedene lagres på telefonen. Du trenger bare en konto for å dele lister med venner.", ferneScreens.globe],
      ["Lister", "Planlegg turen land for land.", "Se lagrede steder etter land, vis bare dem du fortsatt vil besøke og del en liste med en venn.", ferneScreens.places],
      ["Steder", "Hvorfor lagret du dette stedet?", "Se innlegget igjen, skriv et notat eller åpne stedet i Apple Kart eller Google Maps. Del listen som tekst eller eksporter den til Google My Maps.", ferneScreens.santorini],
      ["Besøkt", "Marker hvor du har vært.", "Merk et sted som besøkt eller trykk og hold på et land på globusen. Se hvor du har vært og hva du har igjen på listen.", ferneScreens.countries],
    ] : [
      ["Import", "Where was that filmed?", "Share a link from Instagram, TikTok or Facebook. Check the places Ferne found and add a hint if the post left something out.", ferneScreens.review],
      ["Globe", "See what’s nearby.", "Spin the globe and zoom down to street level. Places stay on your phone. You only need an account to share lists with friends.", ferneScreens.globe],
      ["Lists", "Plan a trip by country.", "Browse saved places by country, filter by the ones you still want to visit and share a list with a friend.", ferneScreens.places],
      ["Places", "Remember why you saved it.", "Rewatch the post, add a note or open a place in Apple Maps or Google Maps. Share a list as text or export it for Google My Maps.", ferneScreens.santorini],
      ["Visited", "Mark where you’ve been.", "Mark a place as visited or press and hold a country on the globe. See what you’ve covered and what’s still on your list.", ferneScreens.countries],
    ]} />;
}
