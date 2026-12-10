import type { Metadata } from "next";
import { ReactNode } from "react";
import QiblaLensBanner from "@/app/components/QiblaLensBanner";
import ToolBlogLinks from "@/app/components/ToolBlogLinks";

const baseUrl = "https://adwatak.cloud";

export function createToolMetadata(
  name: string,
  description: string,
  slug: string,
  lang: "ar" | "en" = "ar",
  extraKeywords?: string[]
): Metadata {
  const title = lang === "ar" ? `${name} | أدواتك` : `${name} | Adwatak`;
  const locale = lang === "ar" ? "ar_SA" : "en_US";
  const baseUrl = lang === "ar" ? "https://adwatak.cloud" : `https://adwatak.cloud/${lang}`;
  const canonical = lang === "ar"
    ? `https://adwatak.cloud/tools/${slug}`
    : `https://adwatak.cloud/${lang}/tools/${slug}`;

  return {
    title,
    description: description.substring(0, 160),
    ...(extraKeywords ? { keywords: extraKeywords } : {}),
    alternates: {
      canonical,
      languages: {
        "ar": `https://adwatak.cloud/tools/${slug}`,
        "en": `https://adwatak.cloud/en/tools/${slug}`,
      },
    },
    openGraph: {
      title,
      description: description.substring(0, 200),
      url: canonical,
      siteName: lang === "ar" ? "أدواتك" : "Adwatak",
      locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: description.substring(0, 200),
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
  };
}

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToolBlogLinks lang="ar" />
      <QiblaLensBanner />
    </>
  );
}
