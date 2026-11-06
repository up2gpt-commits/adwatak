import type { Metadata } from "next";
import HajjTalbiyahPage from "@/app/components/hajj/HajjTalbiyahPage";

export const metadata: Metadata = {
  title: "Talbiyah Counter — Hajj 1448",
  description:
    "The Talbiyah text with an interactive counter that saves your count in the browser, plus Hajj tools and reminders.",
  alternates: {
    canonical: "https://adwatak.cloud/en/hajj/talbiyah",
    languages: {
      ar: "https://adwatak.cloud/hajj/talbiyah",
      en: "https://adwatak.cloud/en/hajj/talbiyah",
      "x-default": "https://adwatak.cloud/en/hajj/talbiyah",
    },
  },
  openGraph: {
    title: "Talbiyah Counter — Hajj 1448",
    description: "The Talbiyah text with a simple reminder counter.",
    url: "https://adwatak.cloud/en/hajj/talbiyah",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Talbiyah Counter — 1448",
    description: "The Talbiyah text and an interactive counter.",
  },
};

export default function HajjTalbiyahRouteEn() {
  return <HajjTalbiyahPage lang="en" />;
}
