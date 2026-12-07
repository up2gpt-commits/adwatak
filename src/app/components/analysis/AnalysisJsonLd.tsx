import {
  AUTHOR_NAME,
  AUTHOR_NAME_EN,
  OG_IMAGE,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_URL,
} from "./config";
import type { AnalysisLang, AnalysisReport, BreadcrumbItem } from "./types";

function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function AnalysisJsonLd({
  report,
  breadcrumbs,
  canonicalPath,
  lang = "ar",
}: {
  report: AnalysisReport;
  breadcrumbs?: BreadcrumbItem[];
  canonicalPath?: string;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const pageUrl = canonicalPath ? absoluteUrl(canonicalPath) : report.url;
  const image = absoluteUrl(OG_IMAGE);
  const publisherLogo = absoluteUrl(OG_IMAGE);

  const article = {
    "@type": "AnalysisNewsArticle",
    "@id": `${pageUrl}#article`,
    headline: report.headline,
    description: report.summary,
    datePublished: report.publishedAt,
    dateModified: report.publishedAt,
    inLanguage: lang,
    isAccessibleForFree: true,
    articleSection: isEn ? "Gold Market Analysis" : "تحليل الذهب",
    url: pageUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#analysis-headline", ".analysis-summary"],
    },
    image: [image],
    author: {
      "@type": "Organization",
      name: isEn ? AUTHOR_NAME_EN : AUTHOR_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: isEn ? SITE_NAME_EN : SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: publisherLogo,
      },
    },
    about: isEn
      ? [
          { "@type": "Thing", name: "Gold (XAU/USD)" },
          { "@type": "Thing", name: "Gold Price in Saudi Arabia" },
          { "@type": "Thing", name: "Gold Price in UAE" },
          { "@type": "Thing", name: "Gold Price in Egypt" },
        ]
      : [
          { "@type": "Thing", name: "الذهب" },
          { "@type": "Thing", name: "سعر الذهب في السعودية" },
          { "@type": "Thing", name: "سعر الذهب في مصر" },
          { "@type": "Thing", name: "سعر الذهب في الإمارات" },
        ],
  };

  const graph: Record<string, unknown>[] = [article];

  if (breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.label,
        item: item.href ? absoluteUrl(item.href) : pageUrl,
      })),
    });
  }

  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
