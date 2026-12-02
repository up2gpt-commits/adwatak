import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import WhatsAppStickerVignetteAd from "@/app/components/WhatsAppStickerVignetteAd";
import IframeTitleFix from "@/app/components/IframeTitleFix";
import Client from "./Client";

const TITLE =
  "ملصقات واتساب بالصوت مجاناً | صانع ستيكرات صوتية ومعرض جاهز";
const DESCRIPTION =
  "اصنع ملصقات واتساب بالصوت من مقاطع الفيديو القصيرة مجاناً، أضف نصاً أو سجّل صوتك، وحمّل WebP 512×512 مع WAV منفصل أو تصفّح المعرض الجاهز.";
const OG_TITLE =
  "صانع ملصقات واتساب بالصوت — اصنع ستيكراتك الصوتية في ثوانٍ | أدواتك";
const OG_DESCRIPTION =
  "أداة مجانية داخل المتصفح: حوّل فيديو قصيراً إلى ملصق واتساب WebP 512×512، أضف نصاً أو سجّل صوتك، ونزّل WAV منفصلاً.";
const URL = "https://adwatak.cloud/tools/whatsapp-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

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
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: URL,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "صانع ملصقات واتساب بالصوت — ستيكرات صوتية جاهزة للتحميل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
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
      <WhatsAppStickerVignetteAd />
      <IframeTitleFix />
    </>
  );
}
