import type { Metadata } from "next";
import HajjPrayerTimesPage from "@/app/components/hajj/HajjPrayerTimesPage";

export const metadata: Metadata = {
  title: "مواقيت الصلاة في مكة والمدينة والمشاعر المقدسة",
  description:
    "مواقيت الصلاة في مكة المكرمة والمدينة المنورة ومنى وعرفات ومزدلفة، مع روابط مباشرة وعد تنازلي للصلاة القادمة.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/prayer-times",
    languages: {
      ar: "https://adwatak.cloud/hajj/prayer-times",
      en: "https://adwatak.cloud/en/hajj/prayer-times",
      "x-default": "https://adwatak.cloud/en/hajj/prayer-times",
    },
  },
  openGraph: {
    title: "مواقيت الصلاة في مكة والمدينة والمشاعر",
    description: "افتح مواقيت الصلاة مباشرة لمكة أو المدينة أو منى أو عرفات أو مزدلفة.",
    url: "https://adwatak.cloud/hajj/prayer-times",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "مواقيت الصلاة في المشاعر المقدسة",
    description: "مواقيت مكة والمدينة ومنى وعرفات ومزدلفة.",
  },
};

export default function HajjPrayerTimesRoute() {
  return <HajjPrayerTimesPage lang="ar" />;
}
