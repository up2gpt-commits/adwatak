import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import WhatsAppStickerVignetteAd from "@/app/components/WhatsAppStickerVignetteAd";
import IframeTitleFix from "@/app/components/IframeTitleFix";
import Client from "./Client";

const TITLE =
  "WhatsApp Audio Stickers Online — Sound Sticker Maker & Ready Gallery | Adwatak";
const DESCRIPTION =
  "Create WhatsApp audio stickers from short videos free: add a caption or record your voice, then download an animated 512×512 WebP plus a separate WAV clip.";
const URL = "https://adwatak.cloud/en/tools/whatsapp-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: "https://adwatak.cloud/tools/whatsapp-audio-stickers",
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
        alt: "WhatsApp Audio Stickers — sound sticker maker and gallery",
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
  const schemas = generateToolSchemas("whatsapp-audio-stickers", "en");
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
