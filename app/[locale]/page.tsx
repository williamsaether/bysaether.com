import Studio, { studioMetadata } from "@/app/Studio";
import type { LocaleProps } from "@/data/locale";

export async function generateMetadata({params}: LocaleProps) {
  return studioMetadata((await params).locale === "no");
}

export default async function Home({params}: LocaleProps) {
  return <Studio norwegian={(await params).locale === "no"} />;
}
