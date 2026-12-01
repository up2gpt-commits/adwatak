import type { Metadata } from "next";
import HajjRitualsPage from "@/app/components/hajj/HajjRitualsPage";

export const metadata: Metadata = {
  title: "Hajj Rites Step by Step — Interactive Checklist 1448",
  description:
    "An interactive Hajj rites checklist from 8 to 13 Dhul-Hijjah: daily steps, saved progress, printing, and important notes. An organisational tool, not a fatwa.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/rituals",
    languages: {
      ar: "https://adwatak.cloud/hajj/rituals",
      en: "https://adwatak.cloud/en/hajj/rituals",
      "x-default": "https://adwatak.cloud/en/hajj/rituals",
    },
  },
  openGraph: {
    title: "Hajj Rites Step by Step — Interactive Checklist 1448",
    description:
      "Follow the days of Hajj from 8 to 13 Dhul-Hijjah and tick each step. An organisational checklist, not a fatwa.",
    url: "https://adwatak.cloud/en/hajj/rituals",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hajj Rites Step by Step — 1448",
    description: "An interactive daily Hajj checklist with saved progress and printing.",
  },
};

export default function HajjRitualsRouteEn() {
  return <HajjRitualsPage lang="en" />;
}
