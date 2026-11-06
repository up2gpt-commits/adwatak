import type { Metadata } from "next";
import HajjPilgrimPage from "@/app/components/hajj/HajjPilgrimPage";

export const metadata: Metadata = {
  title: "بطاقة معلومات الحاج للطباعة — الحج 1448",
  description:
    "بطاقة معلومات الحاج للطباعة: الاسم والمجموعة والفندق ومخيم منى وهاتف الطوارئ، تُحفظ في المتصفح فقط.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/pilgrim-card",
    languages: {
      ar: "https://adwatak.cloud/hajj/pilgrim-card",
      en: "https://adwatak.cloud/en/hajj/pilgrim-card",
      "x-default": "https://adwatak.cloud/en/hajj/pilgrim-card",
    },
  },
  openGraph: {
    title: "بطاقة معلومات الحاج للطباعة",
    description: "بطاقة صغيرة للطوارئ تحمل اسمك ومجموعتك وفندقك ومخيمك.",
    url: "https://adwatak.cloud/hajj/pilgrim-card",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "بطاقة معلومات الحاج",
    description: "بطاقة معلومات للطوارئ قابلة للطباعة.",
  },
};

export default function HajjPilgrimRoute() {
  return <HajjPilgrimPage lang="ar" />;
}
