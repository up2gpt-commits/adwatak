import type { Metadata } from "next";
import HajjPackingPage from "@/app/components/hajj/HajjPackingPage";

export const metadata: Metadata = {
  title: "Hajj 2027 Packing Checklist — Printable",
  description:
    "An interactive Hajj packing checklist: documents, Ihram, health, money, worship, and extras, with saved progress and printing.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/packing-list",
    languages: {
      ar: "https://adwatak.cloud/hajj/packing-list",
      en: "https://adwatak.cloud/en/hajj/packing-list",
      "x-default": "https://adwatak.cloud/en/hajj/packing-list",
    },
  },
  openGraph: {
    title: "Hajj 2027 Packing Checklist",
    description: "Pack without missing the essentials, with saved progress and printing.",
    url: "https://adwatak.cloud/en/hajj/packing-list",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajj 2027 Packing Checklist",
    description: "An interactive checklist for documents, Ihram, health, and extras.",
  },
};

export default function HajjPackingRouteEn() {
  return <HajjPackingPage lang="en" />;
}
