import type { Metadata } from "next";
import HajjDatesPage from "@/app/components/hajj/HajjDatesPage";

export const metadata: Metadata = {
  title: "Hajj 2027 Dates — Countdown to Arafah",
  description:
    "Expected Hajj 1448 dates from 14 to 19 May 2027, Arafah on 15 May, Eid al-Adha on 16 May, the daily Hajj calendar, and a countdown to Arafah.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/2027-dates",
    languages: {
      ar: "https://adwatak.cloud/hajj/2027-dates",
      en: "https://adwatak.cloud/en/hajj/2027-dates",
      "x-default": "https://adwatak.cloud/en/hajj/2027-dates",
    },
  },
  openGraph: {
    title: "Hajj 2027 Dates — Countdown to Arafah",
    description:
      "The Hajj 1448 daily calendar and countdown to Arafah. Dates are expected and confirmed after the moon sighting.",
    url: "https://adwatak.cloud/en/hajj/2027-dates",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajj 2027 Dates and Countdown to Arafah",
    description: "Hajj 1448 dates, Arafah, Eid al-Adha, and the daily calendar.",
  },
};

export default function HajjDatesRouteEn() {
  return <HajjDatesPage lang="en" />;
}
