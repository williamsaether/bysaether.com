import type { Metadata } from "next";
import SiteFrame from "@/components/SiteFrame";
import { Familjen_Grotesk, Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import type { LocaleProps } from "@/data/locale";
import SiteAnalytics from "@/components/SiteAnalytics";
import React from "react";

const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-studio" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BySaether",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "no" }];
}

export default async function RootLayout({ children, params }: LocaleProps & { children: React.ReactNode }) {
  const no = (await params).locale === "no";
  return (
    <html lang={no ? "nb" : "en"}>
      <head>
        <meta name="facebook-domain-verification" content="o9yuzf407ggfdsxjbx0z40i7iwd9r1" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${display.variable}`}>
        <SiteFrame norwegian={no}>{children}</SiteFrame>
        <SiteAnalytics />
      </body>
    </html>
  );
}
