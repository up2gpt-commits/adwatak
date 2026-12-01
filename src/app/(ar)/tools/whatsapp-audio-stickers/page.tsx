import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import WhatsAppStickerAdTags from "@/app/components/WhatsAppStickerAdTags";
import WhatsAppStickerBannerAd from "@/app/components/WhatsAppStickerBannerAd";
import Client from "./Client";

const TITLE =
  "ملصقات واتساب بالصوت مجاناً | صانع ستيكرات صوتية ومعرض جاهز";
const DESCRIPTION =
  "اصنع ملصقات واتساب بالصوت (Sound Stickers) أونلاين مجاناً من صورك أو فيديوهاتك بدون تحميل تطبيقات، أو نزّل من معرض الستيكرات الصوتية الجاهزة بخصوصية تامة.";
const OG_TITLE =
  "صانع ملصقات واتساب بالصوت — اصنع ستيكراتك الصوتية في ثوانٍ | أدواتك";
const OG_DESCRIPTION =
  "أداة مجانية تعمل داخل المتصفح لتحويل الفيديو أو الصور إلى ملصقات واتساب صوتية بالمقاس الرسمي (512×512) مع معرض ستيكرات جاهزة.";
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
      <WhatsAppStickerBannerAd />
      <WhatsAppStickerAdTags />
    </>
  );
}
