import type { Metadata } from "next";
import HajjCalculatorPage from "@/app/components/hajj/HajjCalculatorPage";

export const metadata: Metadata = {
  title: "Hajj 2027 Cost Calculator — Estimate Your Pilgrimage Budget",
  description:
    "Estimate Hajj 1448 costs per pilgrim and for your group: visa, flights, accommodation, Mina and Arafat camps, transport, food, Hadi, and other expenses.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/cost-calculator",
    languages: {
      ar: "https://adwatak.cloud/hajj/cost-calculator",
      en: "https://adwatak.cloud/en/hajj/cost-calculator",
      "x-default": "https://adwatak.cloud/en/hajj/cost-calculator",
    },
  },
  openGraph: {
    title: "Hajj 2027 Cost Calculator",
    description:
      "Estimate Hajj costs per pilgrim and for your group with editable categories and multiple currencies.",
    url: "https://adwatak.cloud/en/hajj/cost-calculator",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajj 2027 Cost Calculator",
    description: "Estimate visa, flights, stays, camps, transport, food, and Hadi costs.",
  },
};

export default function HajjCalculatorRouteEn() {
  return <HajjCalculatorPage lang="en" />;
}
