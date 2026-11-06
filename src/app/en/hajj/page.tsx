import type { Metadata } from "next";
import HajjHub from "@/app/components/hajj/HajjHub";

export const metadata: Metadata = {
  title: "Hajj 2027 Season — Dates, Cost Calculator & Pilgrim Tools",
  description:
    "Everything you need for Hajj 1448: expected Hajj 2027 dates, a countdown to Arafah, a Hajj cost calculator, prayer times, and Qibla direction.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj",
    languages: {
      ar: "https://adwatak.cloud/hajj",
      en: "https://adwatak.cloud/en/hajj",
      "x-default": "https://adwatak.cloud/en/hajj",
    },
  },
  openGraph: {
    title: "Hajj 2027 Season — Dates, Cost Calculator & Pilgrim Tools",
    description:
      "Expected Hajj 2027 dates, a cost calculator, prayer times, and Qibla tools in one place.",
    url: "https://adwatak.cloud/en/hajj",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajj 2027 Season — Pilgrim Tools",
    description:
      "Hajj 2027 dates, a cost calculator, prayer times, and Qibla direction.",
  },
};

export default function HajjPageEn() {
  return <HajjHub lang="en" />;
}
