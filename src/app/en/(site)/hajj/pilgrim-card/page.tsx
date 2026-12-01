import type { Metadata } from "next";
import HajjPilgrimPage from "@/app/components/hajj/HajjPilgrimPage";

export const metadata: Metadata = {
  title: "Printable Pilgrim Information Card — Hajj 1448",
  description:
    "A printable pilgrim information card with name, group, hotel, Mina camp, and emergency phone, saved in the browser only.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/pilgrim-card",
    languages: {
      ar: "https://adwatak.cloud/hajj/pilgrim-card",
      en: "https://adwatak.cloud/en/hajj/pilgrim-card",
      "x-default": "https://adwatak.cloud/en/hajj/pilgrim-card",
    },
  },
  openGraph: {
    title: "Printable Pilgrim Information Card",
    description: "A small emergency card with your name, group, hotel, and camp.",
    url: "https://adwatak.cloud/en/hajj/pilgrim-card",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pilgrim Information Card",
    description: "A printable emergency information card.",
  },
};

export default function HajjPilgrimRouteEn() {
  return <HajjPilgrimPage lang="en" />;
}
