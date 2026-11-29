import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE =
  "ملصقات واتساب بالصوت أونلاين — صانع ستيكرات صوتية ومعرض جاهز | أدواتك";
const DESCRIPTION =
  "اصنع وحمّل ملصقات واتساب الصوتية أونلاين مجاناً بدون برامج. معرض ستيكرات جاهزة بالصوت واستوديو لصنع ملصق من صورتك وصوتك بصيغة MP4 512×512 متوافقة مع تحديث واتساب 2026.";
const URL = "https://adwatak.cloud/tools/whatsapp-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: URL,
      en: "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
      "x-default": "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "أدواتك",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "ملصقات واتساب بالصوت أونلاين — صانع ستيكرات صوتية ومعرض جاهز",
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
  const schemas = generateToolSchemas("whatsapp-audio-stickers", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
