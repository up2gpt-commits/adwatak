import type { Metadata } from "next";
import HajjRitualsPage from "@/app/components/hajj/HajjRitualsPage";

export const metadata: Metadata = {
  title: "مناسك الحج خطوة بخطوة — قائمة تفاعلية 1448",
  description:
    "قائمة تفاعلية لمناسك الحج من 8 إلى 13 ذي الحجة: خطوات كل يوم، حفظ التقدم، طباعة، وتنبيهات مهمة. أداة تنظيمية وليست فتوى.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/rituals",
    languages: {
      ar: "https://adwatak.cloud/hajj/rituals",
      en: "https://adwatak.cloud/en/hajj/rituals",
      "x-default": "https://adwatak.cloud/en/hajj/rituals",
    },
  },
  openGraph: {
    title: "مناسك الحج خطوة بخطوة — قائمة تفاعلية 1448",
    description:
      "تابع أيام الحج من 8 إلى 13 ذي الحجة وعلّم على كل خطوة. القائمة للتذكير والتنظيم وليست فتوى.",
    url: "https://adwatak.cloud/hajj/rituals",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "مناسك الحج خطوة بخطوة — 1448",
    description: "قائمة تفاعلية لأيام الحج مع حفظ التقدم والطباعة.",
  },
};

export default function HajjRitualsRoute() {
  return <HajjRitualsPage lang="ar" />;
}
