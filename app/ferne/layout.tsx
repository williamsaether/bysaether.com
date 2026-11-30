import type {Metadata} from "next";

// The landing page is a client component, so its title lives here; the root layout's "BySaether" wins otherwise.
export const metadata: Metadata = {
  title: "Ferne - BySaether",
  description: "Save the travel reels you love and Ferne puts their places on your own globe.",
};

export default function FerneLayout({children}: {children: React.ReactNode}) {
  return children;
}
