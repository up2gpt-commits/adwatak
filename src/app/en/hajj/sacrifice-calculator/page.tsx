import type { Metadata } from "next";
import HajjHadiPage from "@/app/components/hajj/HajjHadiPage";

export const metadata: Metadata = {
  title: "Hadi Cost Calculator 1448 — Cost per Share and Pilgrim",
  description:
    "Estimate Hajj 1448 Hadi costs: sheep, cow, or camel price, number of shares, and cost per pilgrim. An estimation tool, not a fatwa.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/sacrifice-calculator",
    languages: {
      ar: "https://adwatak.cloud/hajj/sacrifice-calculator",
      en: "https://adwatak.cloud/en/hajj/sacrifice-calculator",
      "x-default": "https://adwatak.cloud/en/hajj/sacrifice-calculator",
    },
  },
  openGraph: {
    title: "Hadi Cost Calculator 1448",
    description:
      "Estimate the Hadi price and cost per share for sheep, cows, and camels.",
    url: "https://adwatak.cloud/en/hajj/sacrifice-calculator",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadi Cost Calculator 1448",
    description: "Animal price, total shares, and cost per pilgrim.",
  },
};

export default function HajjHadiRouteEn() {
  return <HajjHadiPage lang="en" />;
}
