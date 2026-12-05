import {
  AUTHOR_NAME,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "./config";
import type { AnalysisReport, BreadcrumbItem } from "./types";

function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function AnalysisJsonLd({
  report,
  breadcrumbs,
}: {
  report: AnalysisReport;
  breadcrumbs?: BreadcrumbItem[];
}) {
  const image = absoluteUrl(OG_IMAGE);
  const publisherLogo = absoluteUrl(OG_IMAGE);

  const article = {
    "@type": "NewsArticle",
    "@id": `${report.url}#article`,
    headline: report.headline,
    description: report.summary,
    datePublished: report.publishedAt,
    dateModified: report.publishedAt,
    inLanguage: report.lang,
    isAccessibleForFree: true,
    articleSection: "تحليل الذهب",
    url: report.url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": report.url,
    },
    image: [image],
    author: {
      "@type": "Organization",
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: publisherLogo,
      },
    },
    about: [
      {
        "@type": "Thing",
        name: "الذهب",
      },
      {
        "@type": "Thing",
        name: "الذهب المصري",
      },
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
        item: item.href
          ? absoluteUrl(item.href)
          : report.url,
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
