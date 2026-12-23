import { onesetScreens } from "@/data/screens";
import ProductLandingPage from "@/components/ProductLandingPage";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

export const generateMetadata = localizedMetadata("/oneset",
  ["OneSet — Workout streaks", "Pick an exercise and a schedule. OneSet shows what’s due, reminds you when to do it and keeps track of your streak."],
  ["OneSet — Hold på treningsvanen", "Velg en øvelse og når du vil trene. OneSet viser deg dagens plan, minner deg på økten og teller hvor mange dager du har holdt det gående."],
);

export default async function Product({params}: LocaleProps) {
  const no = (await params).locale === "no";
  return <ProductLandingPage id="oneset" norwegian={no}
    headline={no ? "Ett sett i dag. Neste sett når det står på planen." : "One set today. The next on your schedule."}
    description={no ? "Velg en øvelse og når du vil trene. OneSet viser deg dagens plan, minner deg på økten og teller hvor mange dager du har holdt det gående." : "Pick an exercise and a schedule. OneSet shows what’s due, reminds you when to do it and keeps track of your streak."}
    chapters={no ? [
      ["Rutine", "Start med én øvelse.", "Velg armhevinger, kroppshevinger, situps, knebøy eller en egen aktivitet. Tren daglig, annenhver dag eller på faste ukedager.", onesetScreens.routine],
      ["I dag", "Ett trykk etter settet.", "Åpne appen, se hva som står på planen og marker det du har gjort. Telleren oppdateres underveis.", onesetScreens.today],
      ["Fremgang", "Se tilbake på måneden.", "Kalenderen viser hvilke dager du trente og hvilke du gikk glipp av. Sammenlign perioden du er inne i, med rekorden din for hver aktivitet.", onesetScreens.progress],
      ["Påminnelser", "Når har du et ledig minutt?", "Velg treningsdager og få en påminnelse om morgenen, til lunsj, på ettermiddagen eller om kvelden.", onesetScreens.reminders],
      ["Widgeter", "Se fremgangen på låseskjermen.", "Legg til OneSet på låseskjermen for å se hvor lenge du har holdt det gående og hvor mange sett du har igjen i dag.", onesetScreens.lockscreen],
    ] : [
      ["Routine", "Start with an exercise.", "Choose push-ups, pull-ups, sit-ups, squats or an activity of your own. Set a daily routine, alternate days or pick the days you want.", onesetScreens.routine],
      ["Today", "One tap after your set.", "Open the app, see what’s due and mark it done. Your streak updates as you go.", onesetScreens.today],
      ["Progress", "Look back over the month.", "See completed and missed days on a calendar. Compare your current run with your longest streak for each activity.", onesetScreens.progress],
      ["Reminders", "When do you have a minute?", "Pick the days you want to train and choose a reminder for the morning, lunchtime, afternoon or evening.", onesetScreens.reminders],
      ["Widgets", "Your streak at a glance.", "Add OneSet to your Lock Screen to see your streak and how many sets are left today.", onesetScreens.lockscreen],
    ]} />;
}
