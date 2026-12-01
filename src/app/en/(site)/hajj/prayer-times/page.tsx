import type { Metadata } from "next";
import HajjPrayerTimesPage from "@/app/components/hajj/HajjPrayerTimesPage";

export const metadata: Metadata = {
  title: "Prayer Times in Makkah, Madinah & the Holy Sites",
  description:
    "Prayer times for Makkah, Madinah, Mina, Arafat, and Muzdalifah, with direct links and a countdown to the next prayer.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/prayer-times",
    languages: {
      ar: "https://adwatak.cloud/hajj/prayer-times",
      en: "https://adwatak.cloud/en/hajj/prayer-times",
      "x-default": "https://adwatak.cloud/en/hajj/prayer-times",
    },
  },
  openGraph: {
    title: "Prayer Times in Makkah, Madinah & the Holy Sites",
    description: "Open prayer times directly for Makkah, Madinah, Mina, Arafat, or Muzdalifah.",
    url: "https://adwatak.cloud/en/hajj/prayer-times",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prayer Times in the Holy Sites",
    description: "Makkah, Madinah, Mina, Arafat, and Muzdalifah prayer times.",
  },
};

export default function HajjPrayerTimesRouteEn() {
  return <HajjPrayerTimesPage lang="en" />;
}
