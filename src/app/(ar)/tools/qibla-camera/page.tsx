import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE =
  "اتجاه القبلة بالكاميرا أونلاين — معرفة القبلة من موقعي بدون تحميل | أدواتك";
const DESCRIPTION =
  "اعرف اتجاه القبلة بالكاميرا (الواقع المعزز AR) مباشرة من موقعك أونلاين بدون تحميل تطبيق. دقة عالية عبر GPS مع مؤشر جودة البوصلة ودعم آيفون وأندرويد مجاناً.";
const URL = "https://adwatak.cloud/tools/qibla-camera";
const IMAGE = "https://adwatak.cloud/og/qibla-camera";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: URL,
      en: "https://adwatak.cloud/en/tools/qibla-camera",
      "x-default": "https://adwatak.cloud/en/tools/qibla-camera",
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
        alt: "معرفة اتجاه القبلة بالكاميرا أونلاين (الواقع المعزز)",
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
  const schemas = generateToolSchemas("qibla-camera", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client locale="ar" />
    </>
  );
}
