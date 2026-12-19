import type { Metadata } from "next";

export type LocaleProps = { params: Promise<{ locale: string }> };
export const origin = "https://www.bysaether.com";

export function localPath(path: string, no: boolean) {
  if (!no || !path.startsWith("/")) return path;
  return path === "/" ? "/no" : `/no${path}`;
}

export function pageMetadata(path: string, no: boolean, title: string, description: string): Metadata {
  const languages = { en: origin + path, nb: origin + localPath(path, true) };
  const canonical = no ? languages.nb : languages.en;
  return {
    title, description,
    alternates: { canonical, languages },
    openGraph: {
      title, description, url: canonical, siteName: "BySaether",
      locale: no ? "nb_NO" : "en_GB", images: [origin + "/images/studio/slogen.webp"],
    },
  };
}

export function localizedMetadata(path: string, en: [string, string], nb: [string, string]) {
  return async ({params}: LocaleProps) => {
    const no = (await params).locale === "no";
    const [title, description] = no ? nb : en;
    return pageMetadata(path, no, title, description);
  };
}
