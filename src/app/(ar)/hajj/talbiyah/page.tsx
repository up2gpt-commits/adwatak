import type { Metadata } from "next";
import HajjTalbiyahPage from "@/app/components/hajj/HajjTalbiyahPage";

export const metadata: Metadata = {
  title: "عداد التلبية — تلبية الحج 1448",
  description:
    "نص التلبية وعداد تفاعلي يحفظ عددك في المتصفح، مع تذكير بمعنى التلبية وأدوات الحج.",
  alternates: {
    canonical: "https://adwatak.cloud/hajj/talbiyah",
    languages: {
      ar: "https://adwatak.cloud/hajj/talbiyah",
      en: "https://adwatak.cloud/en/hajj/talbiyah",
      "x-default": "https://adwatak.cloud/en/hajj/talbiyah",
    },
  },
  openGraph: {
    title: "عداد التلبية — تلبية الحج 1448",
    description: "نص التلبية وعداد بسيط للتذكير والعد.",
    url: "https://adwatak.cloud/hajj/talbiyah",
    type: "website",
    locale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "عداد التلبية — 1448",
    description: "نص التلبية وعداد تفاعلي.",
  },
};

export default function HajjTalbiyahRoute() {
  return <HajjTalbiyahPage lang="ar" />;
}
