import type { Metadata } from "next";
import HajjDatesPage from "@/app/components/hajj/HajjDatesPage";

export const metadata: Metadata = {
  title: "مواعيد الحج 2027 — العد التنازلي ليوم عرفة",
  description:
    "مواعيد الحج 1448 المتوقعة من 14 إلى 19 مايو 2027، يوم عرفة 15 مايو، عيد الأضحى 16 مايو، وجدول أيام الحج والعد التنازلي ليوم عرفة.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/2027-dates",
    languages: {
      ar: "https://adwatak.cloud/hajj/2027-dates",
      en: "https://adwatak.cloud/en/hajj/2027-dates",
      "x-default": "https://adwatak.cloud/en/hajj/2027-dates",
    },
  },
  openGraph: {
    title: "مواعيد الحج 2027 — العد التنازلي ليوم عرفة",
    description:
      "جدول أيام الحج 1448 والعد التنازلي ليوم عرفة. التواريخ متوقعة وتُؤكد بعد رؤية الهلال.",
    url: "https://adwatak.cloud/hajj/2027-dates",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "مواعيد الحج 2027 والعد التنازلي ليوم عرفة",
    description: "جدول أيام الحج 1448 ويوم عرفة وعيد الأضحى 2027.",
  },
};

export default function HajjDatesRoute() {
  return <HajjDatesPage lang="ar" />;
}
