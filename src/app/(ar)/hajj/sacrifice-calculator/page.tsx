import type { Metadata } from "next";
import HajjHadiPage from "@/app/components/hajj/HajjHadiPage";

export const metadata: Metadata = {
  title: "حاسبة تكلفة الهدي 1448 — سعر الحصة والمشارك",
  description:
    "قدّر تكلفة الهدي في الحج 1448: سعر الشاة أو البقرة أو البدنة، عدد الحصص، وتكلفة المشارك الواحد. حاسبة تقديرية وليست فتوى.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/sacrifice-calculator",
    languages: {
      ar: "https://adwatak.cloud/hajj/sacrifice-calculator",
      en: "https://adwatak.cloud/en/hajj/sacrifice-calculator",
      "x-default": "https://adwatak.cloud/en/hajj/sacrifice-calculator",
    },
  },
  openGraph: {
    title: "حاسبة تكلفة الهدي 1448",
    description:
      "قدّر سعر الهدي وتكلفة الحصة لكل مشارك للشاة والبقرة والبدنة.",
    url: "https://adwatak.cloud/hajj/sacrifice-calculator",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "حاسبة تكلفة الهدي 1448",
    description: "سعر الحيوان، عدد الحصص، وتكلفة المشارك الواحد.",
  },
};

export default function HajjHadiRoute() {
  return <HajjHadiPage lang="ar" />;
}
