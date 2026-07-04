import type { Metadata } from "next";
const OG_URL = "https://adwatak.cloud/og/gold-calculator-ar.jpg";
export const metadata: Metadata = {
  title: "حاسبة سعر الذهب والمصنعية | أدواتك",
  description:
    "أسعار الذهب الحية بالدولار والريال والجنيه — حساب المصنعية والزكاة — أدق حاسبة ذهب عربية",
  openGraph: {
    title: "حاسبة سعر الذهب والمصنعية | أدواتك",
    description:
      "أسعار الذهب الحية بالدولار والريال والجنيه — حساب المصنعية والزكاة — أدق حاسبة ذهب عربية",
    url: "https://adwatak.cloud/tools/gold-calculator",
    siteName: "أدواتك",
    images: [
      {
        url: OG_URL,
        width: 1280,
        height: 670,
        alt: "حاسبة سعر الذهب والمصنعية — أدواتك",
      },
    ],
    locale: "ar_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "حاسبة سعر الذهب والمصنعية | أدواتك",
    description:
      "أسعار الذهب الحية بالدولار والريال والجنيه — حساب المصنعية والزكاة",
    images: [OG_URL],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
