import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE =
  "Tasbeeh Counter Online: Digital Dhikr Tally";
const DESCRIPTION =
  "Free online tasbeeh counter that keeps your dhikr count, daily total and streak in your browser. Custom dhikr, 33/99/100 targets, sound and haptics, no app.";
const URL = "https://adwatak.cloud/en/tools/tasbeeh-counter";
const IMAGE = "https://adwatak.cloud/en/og/tasbeeh-counter";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: "https://adwatak.cloud/tools/tasbeeh-counter",
      en: URL,
      "x-default": URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adwatak",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "Tasbeeh Counter Online — Dhikr & Tally",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function Page() {
  const schemas = generateToolSchemas("tasbeeh-counter", "en");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
