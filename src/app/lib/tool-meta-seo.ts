import { TOOLS_META } from "./tool-metadata";
import { getToolSeoDescription, getToolSeoTitle } from "./tool-seo";

/**
 * Generate Next.js Metadata for a tool page
 */
export function generateToolMetadata(slug: string, lang: "ar" | "en" | "tr" | "id" | "fr" = "ar") {
  const tool = TOOLS_META[slug];
  if (!tool) return null;

  const name = lang === "ar" ? tool.nameAr : lang === "tr" ? tool.nameTr : lang === "id" ? tool.nameId : lang === "fr" ? tool.nameFr : tool.nameEn;
  const desc = lang === "ar" ? tool.descAr : lang === "tr" ? tool.descTr : lang === "id" ? tool.descId : lang === "fr" ? tool.descFr : tool.descEn;
  // لقب/وصف مُحسَّن SEO من سجل tool-seo، مع الرجوع للاسم والوصف الافتراضيين
  const seoTitle = getToolSeoTitle(slug, lang);
  const seoDesc = getToolSeoDescription(slug, lang);
  // Don't append site name — root layout template adds "%s — أدواتك" automatically
  const title = seoTitle ?? name;
  const metaDesc = seoDesc ?? desc;
  const canonical = lang === "ar"
    ? `https://adwatak.cloud/tools/${slug}`
    : lang === "tr"
    ? `https://adwatak.cloud/tr/tools/${slug}`
    : lang === "id"
    ? `https://adwatak.cloud/id/tools/${slug}`
    : lang === "fr"
    ? `https://adwatak.cloud/fr/tools/${slug}`
    : `https://adwatak.cloud/en/tools/${slug}`;

  return {
    title,
    description: metaDesc.substring(0, 160),
    alternates: {
      canonical,
      languages: {
        ar: `https://adwatak.cloud/tools/${slug}`,
        en: `https://adwatak.cloud/en/tools/${slug}`,
        tr: `https://adwatak.cloud/tr/tools/${slug}`,
        id: `https://adwatak.cloud/id/tools/${slug}`,
        fr: `https://adwatak.cloud/fr/tools/${slug}`,
        "x-default": `https://adwatak.cloud/tools/${slug}`,
      },
    },
    openGraph: {
      title,
      description: metaDesc.substring(0, 200),
      url: canonical,
      siteName: lang === "ar" ? "أدواتك" : "Adwatak",
      locale: lang === "ar" ? "ar_SA" : lang === "tr" ? "tr_TR" : lang === "id" ? "id_ID" : lang === "fr" ? "fr_FR" : "en_US",
      type: "website" as const,
      images: [
        {
          url: lang === "ar"
            ? `https://adwatak.cloud/og/${slug}`
            : lang === "tr"
            ? `https://adwatak.cloud/tr/og/${slug}`
            : lang === "id"
            ? `https://adwatak.cloud/id/og/${slug}`
            : lang === "fr"
            ? `https://adwatak.cloud/fr/og/${slug}`
            : `https://adwatak.cloud/en/og/${slug}`,
          width: 1200,
          height: 630,
          alt: name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description: metaDesc.substring(0, 200),
      images: [
        lang === "ar"
          ? `https://adwatak.cloud/og/${slug}`
          : lang === "tr"
          ? `https://adwatak.cloud/tr/og/${slug}`
          : lang === "id"
          ? `https://adwatak.cloud/id/og/${slug}`
          : `https://adwatak.cloud/en/og/${slug}`,
      ],
    },
  };
}

