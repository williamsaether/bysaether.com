import { recigrabScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/recigrab",
  ["ReciGrab — Recipes from social posts", "Share a public recipe link with ReciGrab. If the recipe text is available, you can use AI to turn it into ingredients and steps."],
  ["ReciGrab — Oppskrifter fra sosiale medier", "Del en offentlig oppskriftslenke med ReciGrab. Hvis appen kan lese oppskriftsteksten, kan du bruke KI til å lage en ingrediensliste og fremgangsmåte."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="recigrab" norwegian={no}
    headline={no ? "Lag maten du lagret." : "Cook that recipe you saved."}
    description={no ? "Del en offentlig oppskriftslenke med ReciGrab. Hvis appen kan lese oppskriftsteksten, kan du bruke KI til å lage en ingrediensliste og fremgangsmåte." : "Share a public recipe link with ReciGrab. If the recipe text is available, you can use AI to turn it into ingredients and steps."}
    chapters={no ? [
      ["Del", "Fra skjermen til kjøkkenet.", "Åpne delingsmenyen i et innlegg og velg ReciGrab. Mangler teksten, kan du lime den inn selv. Sjekk ingrediensene og fremgangsmåten mot originalen før du lagrer.", recigrabScreens.share],
      ["Skann", "Ta vare på en oppskrift fra en bok.", "Skann en trykt oppskrift eller velg et bilde. Behold teksten slik den er, eller gjør den om til en ingrediensliste og fremgangsmåte.", recigrabScreens.scan],
      ["Samling", "Hva het den pastaretten?", "Bla gjennom bildene eller søk etter en rett eller ingrediens du husker.", recigrabScreens.library],
      ["Rediger", "Gjør oppskriften til din egen.", "Endre ingrediensene, legg til en tidtaker eller noter hvordan du liker å varme opp restene.", recigrabScreens.edit],
      ["Porsjoner", "Ble to gjester til seks?", "Endre antall porsjoner, så justeres mengdene automatisk. Kryss av for ingrediensene underveis.", recigrabScreens.orzo],
      ["Matlaging", "Hvor var du i oppskriften?", "Følg ett steg om gangen. Start en tidtaker rett under teksten og trykk på «Neste steg» når du er klar.", recigrabScreens.cook],
    ] : [
      ["Share", "From your feed to your kitchen.", "Open the share menu on a recipe post and choose ReciGrab. If the text is missing, paste it in. Check the ingredients and steps against the original before you save.", recigrabScreens.share],
      ["Scan", "Keep a recipe from a book.", "Scan a printed recipe or choose a photo. Keep the text as it is, or turn it into an ingredient list and instructions.", recigrabScreens.scan],
      ["Library", "What was that pasta dish?", "Browse your recipes by photo or search for a dish or ingredient you remember.", recigrabScreens.library],
      ["Edit", "Make the recipe yours.", "Adjust the ingredients, add a timer or jot down how you like to reheat the leftovers.", recigrabScreens.edit],
      ["Portions", "Two guests turned into six?", "Change the number of servings and the ingredient amounts update with it. Tick off each ingredient as you go.", recigrabScreens.orzo],
      ["Cooking mode", "Keep your place at the stove.", "Follow one step at a time. Start a timer right below the instructions, then tap Next step when you’re ready.", recigrabScreens.cook],
    ]} />;
}
