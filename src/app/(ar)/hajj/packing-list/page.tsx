import type { Metadata } from "next";
import HajjPackingPage from "@/app/components/hajj/HajjPackingPage";

export const metadata: Metadata = {
  title: "قائمة تجهيزات الحج 1448 — Checklist قابلة للطباعة",
  description:
    "قائمة تجهيزات الحاج التفاعلية: المستندات، الإحرام، الصحة، المال، العبادة، والمتفرقات، مع حفظ التقدم والطباعة.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/packing-list",
    languages: {
      ar: "https://adwatak.cloud/hajj/packing-list",
      en: "https://adwatak.cloud/en/hajj/packing-list",
      "x-default": "https://adwatak.cloud/en/hajj/packing-list",
    },
  },
  openGraph: {
    title: "قائمة تجهيزات الحج 1448",
    description: "جهّز حقيبتك دون أن تنسى شيئًا، مع حفظ التقدم والطباعة.",
    url: "https://adwatak.cloud/hajj/packing-list",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "قائمة تجهيزات الحج 1448",
    description: "قائمة تفاعلية للمستندات والإحرام والصحة والمتفرقات.",
  },
};

export default function HajjPackingRoute() {
  return <HajjPackingPage lang="ar" />;
}
