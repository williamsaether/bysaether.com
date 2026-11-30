'use client'

import ProductLandingPage, {type ProductView} from "@/components/ProductLandingPage";
import {
  IoCheckmarkCircle,
  IoEarth,
  IoFlag,
  IoImages,
  IoLink,
  IoList,
  IoLockClosed,
  IoMap,
} from "react-icons/io5";

const views: ProductView[] = [
  {
    id: "globe",
    label: "Globe",
    title: "Your someday places, on one globe.",
    screenshotUrl: "/images/ferne/screenshots/globe-b.webp",
    features: [
      {
        title: "Spin and zoom",
        description: "Turn the globe, then zoom down to the streets. Each place shows the cover of the post you saved it from.",
        icon: IoEarth,
      },
      {
        title: "Stays on your phone",
        description: "No account and no ads. Your places are stored on your device.",
        icon: IoLockClosed,
      },
    ],
  },
  {
    id: "import",
    label: "Import",
    title: "Share a reel. Ferne finds the places.",
    screenshotUrl: "/images/ferne/screenshots/review-b.webp",
    features: [
      {
        title: "From any reel",
        description: "Share a post from Instagram, TikTok or Facebook, or paste its link.",
        icon: IoLink,
      },
      {
        title: "Asks when it isn't sure",
        description: "Check the places before you save them, and add a hint when the post doesn't say where it is.",
        icon: IoCheckmarkCircle,
      },
    ],
  },
  {
    id: "place",
    label: "Places",
    title: "Every place keeps its post.",
    screenshotUrl: "/images/ferne/screenshots/place-b.webp",
    features: [
      {
        title: "See where it came from",
        description: "Open a place to see the reel you saved it from, add a note, or open it in Apple Maps or Google Maps.",
        icon: IoImages,
      },
      {
        title: "Sorted by country",
        description: "Browse your places by country, and share a list as text or as a file for Google My Maps.",
        icon: IoList,
      },
    ],
  },
  {
    id: "been",
    label: "Been",
    title: "Mark where you've been.",
    screenshotUrl: "/images/ferne/screenshots/countries-b.webp",
    features: [
      {
        title: "Places and countries",
        description: "Mark a place as been, or hold a country on the globe. \"You've been to 3 of 33.\"",
        icon: IoFlag,
      },
      {
        title: "Pay once",
        description: "Unlimited places and 100 imports for free. Ferne Pro is a one-time purchase. No subscription.",
        icon: IoMap,
      },
    ],
  },
];

export default function Ferne() {
  return (
    <ProductLandingPage
      projectId="ferne"
      name="Ferne"
      headline="The places you want to see someday."
      description="Save the travel reels you love and Ferne puts their places on your own globe, grouped by country. Mark them as been when you go."
      heroImage="/images/ferne/device-preview.webp"
      logo="/images/ferne/logo-1024.png"
      logoVariant="ferne"
      views={views}
      legalLinks={[
        {href: "/ferne/privacy-policy", label: "Privacy Policy"},
        {href: "/ferne/terms-of-service", label: "Terms of Service"},
      ]}
    />
  );
}
