import type { Metadata } from "next";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import Client from "./Client";

const TITLE =
  "المسبحة الإلكترونية أونلاين — سبحة إلكترونية وعدّاد تسبيح مجاني | أدواتك";
const DESCRIPTION =
  "استخدم المسبحة الإلكترونية أونلاين مجاناً وبدون تحميل. سبحة إلكترونية ذكية لحساب التسبيح والاستغفار والأذكار اليومية مع حفظ تلقائي للعدد، ووضع ليلي، وإمكانية تخصيص الذكر والهدف.";
const URL = "https://adwatak.cloud/tools/tasbeeh-counter";
const IMAGE = "https://adwatak.cloud/og/tasbeeh-counter";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: URL,
      en: "https://adwatak.cloud/en/tools/tasbeeh-counter",
      "x-default": "https://adwatak.cloud/en/tools/tasbeeh-counter",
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
        alt: "المسبحة الإلكترونية أونلاين — عدّاد تسبيح وأذكار يومية",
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
  const schemas = generateToolSchemas("tasbeeh-counter", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
    </>
  );
}
