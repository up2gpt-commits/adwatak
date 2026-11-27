import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE =
  "Qibla Direction by Camera Online — Find Qibla from Your Location, No Download | Adwatak";
const DESCRIPTION =
  "Find the Qibla direction with your camera (AR) directly from your location online, with no app download. High accuracy via GPS with a compass quality indicator, for iPhone and Android — free.";
const URL = "https://adwatak.cloud/en/tools/qibla-camera";
const IMAGE = "https://adwatak.cloud/en/og/qibla-camera";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: "https://adwatak.cloud/tools/qibla-camera",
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
        alt: "Find Qibla Direction with Your Camera Online (AR)",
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
  const schemas = generateToolSchemas("qibla-camera", "en");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client locale="en" />
    </>
  );
}
