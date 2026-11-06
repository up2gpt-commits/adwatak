import type { Metadata } from "next";
import HajjHub from "@/app/components/hajj/HajjHub";

export const metadata: Metadata = {
  title: "موسم الحج 1448 — أدوات الحاج ومواعيد الحج 2027",
  description:
    "كل ما يحتاجه الحاج في موسم الحج 1448: مواعيد الحج 2027، العد التنازلي ليوم عرفة، حاسبة تكلفة الحج، مواقيت الصلاة، واتجاه القبلة.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj",
    languages: {
      ar: "https://adwatak.cloud/hajj",
      en: "https://adwatak.cloud/en/hajj",
      "x-default": "https://adwatak.cloud/en/hajj",
    },
  },
  openGraph: {
    title: "موسم الحج 1448 — أدوات الحاج ومواعيد الحج 2027",
    description:
      "مواعيد الحج 2027، حاسبة تكلفة الحج، وأدوات الحاج في مكان واحد.",
    url: "https://adwatak.cloud/hajj",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "موسم الحج 1448 — أدوات الحاج 2027",
    description:
      "مواعيد الحج 2027، حاسبة تكلفة الحج، ومواقيت الصلاة واتجاه القبلة.",
  },
};

export default function HajjPage() {
  return <HajjHub lang="ar" />;
}
