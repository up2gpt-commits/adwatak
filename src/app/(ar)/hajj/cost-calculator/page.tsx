import type { Metadata } from "next";
import HajjCalculatorPage from "@/app/components/hajj/HajjCalculatorPage";

export const metadata: Metadata = {
  title: "حاسبة تكلفة الحج 2027 — قدّر تكلفة الحج لكل حاج",
  description:
    "حاسبة تكلفة الحج 1448: قدّر التأشيرة والطيران والسكن ومخيمات منى وعرفات والنقل والطعام والهدي لكل حاج وللمجموعة، بعملات متعددة.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/cost-calculator",
    languages: {
      ar: "https://adwatak.cloud/hajj/cost-calculator",
      en: "https://adwatak.cloud/en/hajj/cost-calculator",
      "x-default": "https://adwatak.cloud/en/hajj/cost-calculator",
    },
  },
  openGraph: {
    title: "حاسبة تكلفة الحج 2027",
    description:
      "قدّر تكلفة الحج لكل حاج وللمجموعة: تأشيرة، طيران، سكن، مخيمات، نقل، طعام، هدي، ومصاريف أخرى.",
    url: "https://adwatak.cloud/hajj/cost-calculator",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "حاسبة تكلفة الحج 2027",
    description: "أدخل تقديراتك واحسب تكلفة الحج لكل حاج وللمجموعة.",
  },
};

export default function HajjCalculatorRoute() {
  return <HajjCalculatorPage lang="ar" />;
}
