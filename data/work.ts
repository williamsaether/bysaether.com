import { localPath } from "./locale";
import { recigrabScreens, ferneScreens, onesetScreens, codecoreScreens, codegrabScreens } from "./screens";
import keywords from "@/public/images/skando/screenshots/keywords.webp";
import listings from "@/public/images/skando/screenshots/listings.webp";
import slogen from "@/public/images/studio/slogen.webp";
import horn from "@/public/images/studio/horn.webp";
import frontpage from "@/public/images/portfolio/screenshots/frontpage.webp";
import experience from "@/public/images/portfolio/screenshots/experience.webp";

export const skando = {
  id: "skando", name: "Skando ASO", category: "Apps", href: "https://skando.app/",
  action: "Visit skando.app", image: keywords,
  headline: "Which words help people find your app?",
  intro: "Skando ASO is an upcoming Mac app for developers. Compare App Store search terms by country, edit your listing and see how your rankings change after a release.",
  decision: "Which words make the cut?",
  detail: "Apple gives you 30 characters for an app name and another 30 for the subtitle. Skando shows how much room you have left as you write. Switch languages to see the draft for each market alongside the wording that’s live.",
  second: listings,
} as const;

export const work = [
  skando,
  {
    id: "recigrab", name: "ReciGrab", category: "Apps", href: "/recigrab",
    action: "Explore ReciGrab", image: recigrabScreens.orzo,
    headline: "From a saved post to dinner.",
    intro: "ReciGrab turns captions into recipes you can follow with a phone propped up on the kitchen counter.",
    decision: "Give cooking its own screen.",
    detail: "Choosing dinner calls for photos, ingredients and portions. At the stove, the next step and the time left matter most. Cooking mode keeps one step and its timer together so you can pick up where you left off.",
    second: recigrabScreens.cook,
  },
  {
    id: "ferne", name: "Ferne", category: "Apps", href: "/ferne",
    action: "Explore Ferne", image: ferneScreens.globe,
    headline: "Where was that little seaside town?",
    intro: "Ferne puts the places from travel videos on a globe you can explore with friends.",
    decision: "Keep the post with the place.",
    detail: "A pin tells you where a place is. The original clip reminds you why you saved it. Ferne pairs the two, so you can start with a country, revisit the video and open directions when you arrive.",
    second: ferneScreens.santorini,
  },
  {
    id: "oneset", name: "OneSet", category: "Apps", href: "/oneset",
    action: "Explore OneSet", image: onesetScreens.today,
    headline: "One set is enough to get started.",
    intro: "A workout tracker built around the small decision to show up today.",
    decision: "Make today the main screen.",
    detail: "A single exercise and a completion button take priority. The calendar takes a longer view, showing which days you trained and how your streak has grown. A widget brings the next set to the Home Screen.",
    second: onesetScreens.progress,
  },
  {
    id: "codecore", name: "CodeCore", category: "Apps", href: "/codecore",
    action: "Explore CodeCore", image: codecoreScreens.recent,
    headline: "Your codes, ready at the scanner.",
    intro: "Scan a barcode or QR code once, give it a name and find it again when you need it.",
    decision: "From a list to a single barcode.",
    detail: "A date, a name and a small preview help you pick the right scan from your history. Open it and the barcode takes centre stage. You can show it full screen at the till or look up the number on a website you choose.",
    second: codecoreScreens.barcode,
  },
  {
    id: "codegrab", name: "CodeGrab", category: "Extensions", href: "/codegrab",
    action: "Explore CodeGrab", image: codegrabScreens.barcode,
    headline: "From a number to a scannable code.",
    intro: "A Chrome extension that turns text on a webpage into a barcode or QR code in place.",
    decision: "Remember the field.",
    detail: "In this example, two orders share the same layout. Select the first order number and tick “Remember this element”. Open CodeGrab on the next order and it picks up the new number from the same field. The order stays in view while you scan.",
    second: codegrabScreens.qr,
  },
  {
    id: "bysaether", name: "BySaether", category: "Websites", href: "/",
    action: "Visit the studio", image: slogen,
    headline: "A piece of Norway in the browser.",
    intro: "A website for the studio, with a landscape that responds to your movements.",
    decision: "Give a real mountain depth.",
    detail: "Elevation data from Kartverket gives the particles their shape. Move across a ridge and the points lift under the pointer. Scroll down and the landscape gives way to the work. The same peak is available as a still image for visitors who prefer less motion.",
    second: horn,
  },
  {
    id: "portfolio", name: "William Sæther", category: "Websites", href: "https://william.bysaether.com",
    action: "Visit the portfolio", image: frontpage,
    headline: "A personal portfolio.",
    intro: "A separate home for William’s experience, education and individual projects.",
    decision: "Let people choose how far to go.",
    detail: "A visitor looking for a particular role can scan the timeline. Someone interested in how a piece of software was built can go straight to the projects. Both paths start in the same compact navigation.",
    second: experience,
  },
] as const;

export type Work = (typeof work)[number];

type ProjectCopy = Record<"action" | "headline" | "intro" | "decision" | "detail", string>;
const norwegianWork: Record<Work["id"], ProjectCopy> = {
  skando: {
    action: "Besøk skando.app",
    headline: "Hvilke ord bruker folk for å finne appen din?",
    intro: "Skando ASO er en kommende Mac-app for utviklere. Sammenlign søkeord i App Store fra land til land, rediger appteksten og se hvordan plasseringen endrer seg etter en lansering.",
    decision: "Hvilke ord får plass?",
    detail: "Apple gir deg 30 tegn til appnavnet og 30 til undertittelen. Skando viser hvor mye plass du har igjen mens du skriver. Bytt språk for å sammenligne utkastet for hvert marked med teksten som ligger ute.",
  },
  recigrab: {
    action: "Utforsk ReciGrab",
    headline: "Fra lagret innlegg til ferdig middag.",
    intro: "ReciGrab gjør bildetekster om til oppskrifter du kan følge med telefonen på kjøkkenbenken.",
    decision: "En egen visning ved komfyren.",
    detail: "Når du velger middag, vil du se bilder, ingredienser og porsjoner. Ved komfyren trenger du neste steg og tiden som gjenstår. I matlagingsmodus står hvert steg sammen med tidtakeren sin, så det er lett å finne tilbake hvis du blir avbrutt.",
  },
  ferne: {
    action: "Utforsk Ferne",
    headline: "Hvor lå den lille byen ved havet?",
    intro: "Ferne finner stedene i reisevideoene dine og setter dem på en globus du kan utforske med venner.",
    decision: "Ta vare på både stedet og videoen.",
    detail: "En nål på kartet viser hvor stedet ligger. Videoen minner deg på hvorfor du lagret det. I Ferne kan du velge et land, se videoen igjen og åpne veibeskrivelsen når du er fremme.",
  },
  oneset: {
    action: "Utforsk OneSet",
    headline: "Ett sett er nok til å komme i gang.",
    intro: "En treningsapp som gjør det enkelt å ta dagens første sett og holde på vanen over tid.",
    decision: "Dagens øvelse først.",
    detail: "Når du åpner appen, ser du én øvelse og en knapp for å markere at du er ferdig. Kalenderen viser hvilke dager du har trent og hvor lenge du har holdt det gående. En widget viser neste sett på Hjem-skjermen.",
  },
  codecore: {
    action: "Utforsk CodeCore",
    headline: "Koden er klar når du står i kassa.",
    intro: "Skann en strekkode eller QR-kode én gang, gi den et navn og finn den igjen når du trenger den.",
    decision: "Fra en hel liste til én strekkode.",
    detail: "Dato, navn og en liten forhåndsvisning hjelper deg å finne riktig kode i historikken. Når du åpner den, får strekkoden hele plassen. Vis den i fullskjerm i kassa eller slå opp nummeret på en nettside du velger selv.",
  },
  codegrab: {
    action: "Utforsk CodeGrab",
    headline: "Fra tall til skannbar kode.",
    intro: "En Chrome-utvidelse som gjør tekst om til en strekkode eller QR-kode direkte på nettsiden.",
    decision: "Husk hvor nummeret står.",
    detail: "Her har to bestillinger samme oppsett. Marker det første ordrenummeret og velg «Remember this element». Neste gang du åpner CodeGrab på en bestilling, henter utvidelsen det nye nummeret fra samme felt. Du ser fortsatt bestillingen mens du skanner.",
  },
  bysaether: {
    action: "Gå til forsiden",
    headline: "Et lite stykke Norge i nettleseren.",
    intro: "En nettside for studioet med et landskap som følger bevegelsene dine.",
    decision: "Slik får fjellet dybde.",
    detail: "Høydedata fra Kartverket gir punktene form. Når du beveger pekeren langs en fjellrygg, løfter punktene seg under den. Ruller du nedover, glir fjellet ut og prosjektene kommer til syne. Besøkende som foretrekker mindre bevegelse, får et stillbilde av samme fjell.",
  },
  portfolio: {
    action: "Se porteføljen",
    headline: "En personlig portefølje.",
    intro: "En egen nettside for Williams arbeidserfaring, utdanning og personlige prosjekter.",
    decision: "Hvor mye vil du vite?",
    detail: "Ser du etter en bestemt jobb, kan du skumme tidslinjen. Vil du vite hvordan et program ble til, kan du gå rett til prosjektene. Begge deler ligger i den samme lille menyen.",
  },
};

export function localizedWork(no: boolean) {
  return work.map(item => ({
    ...item, ...(no ? norwegianWork[item.id] : {}),
    href: localPath(item.href === "/" ? "/home" : item.href, no),
  }));
}
