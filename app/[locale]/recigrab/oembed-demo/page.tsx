import Demo from "@/app/recigrab/oembed-demo/Demo";
import { localizedMetadata, type LocaleProps } from "@/data/locale";

const metadataForDemo = localizedMetadata("/recigrab/oembed-demo",
  ["ReciGrab Meta oEmbed Review Demo", "Preview a public post for Meta App Review."],
  ["ReciGrab – demonstrasjon av Meta oEmbed", "Forhåndsvis et offentlig innlegg for Metas appgjennomgang."],
);

export async function generateMetadata(props: LocaleProps) {
  return { ...await metadataForDemo(props), robots: { index: false } };
}

export default async function DemoPage({params}: LocaleProps) {
  return <Demo norwegian={(await params).locale === "no"} />;
}
