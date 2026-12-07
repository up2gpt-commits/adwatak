import type { Metadata } from "next";
import {
  ANALYSIS_BASE_PATH,
  ANALYSIS_BASE_PATH_EN,
  ANALYSIS_DESCRIPTION,
  ANALYSIS_DESCRIPTION_EN,
  ANALYSIS_KEYWORDS,
  ANALYSIS_KEYWORDS_EN,
  ANALYSIS_TITLE,
  ANALYSIS_TITLE_EN,
  AR_LOCALE,
  AUTHOR_NAME,
  AUTHOR_NAME_EN,
  EN_LOCALE,
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PHASE1_SAMPLE_DATA,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_URL,
  basePathFor,
} from "./config";
import { formatDateLong, isSameNyDate, truncate } from "./format";
import type { AnalysisLang, AnalysisReport } from "./types";

function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

function ogImageUrl(): string {
  return absoluteUrl(OG_IMAGE);
}

export function buildAnalysisMetadata(
  report: AnalysisReport,
  options?: {
    canonicalPath?: string;
    lang?: AnalysisLang;
    isLatest?: boolean;
    hasAlternate?: boolean;
  }
): Metadata {
  const lang: AnalysisLang = options?.lang ?? report.lang ?? "ar";
  const isEn = lang === "en";
  const base = basePathFor(lang);
  const canonicalPath =
    options?.canonicalPath ?? (options?.isLatest ? base : `${base}/${report.date}`);
  const canonical = absoluteUrl(canonicalPath);

  const arHref = options?.isLatest
    ? absoluteUrl(ANALYSIS_BASE_PATH)
    : absoluteUrl(`${ANALYSIS_BASE_PATH}/${report.date}`);
  const enHref = options?.isLatest
    ? absoluteUrl(ANALYSIS_BASE_PATH_EN)
    : absoluteUrl(`${ANALYSIS_BASE_PATH_EN}/${report.date}`);

  // Hubs and archives exist in both languages; dated reports only when the
  // worker has actually published the other locale. Never point hreflang at
  // a dated URL that returns 404.
  const hasAlternate = options?.hasAlternate ?? true;
  const languages: Record<string, string> = {};
  if (isEn) {
    languages.en = enHref;
    if (hasAlternate) languages.ar = arHref;
    languages["x-default"] = enHref;
  } else {
    languages.ar = arHref;
    if (hasAlternate) languages.en = enHref;
    languages["x-default"] = hasAlternate ? enHref : arHref;
  }

  const longDate = formatDateLong(report.date, lang);
  const isToday = isSameNyDate(report.date);
  const title = isEn
    ? options?.isLatest
      ? isToday
        ? `Gold Price Analysis & XAU/USD Forecast Today (${longDate}) | ${SITE_NAME_EN}`
        : `Gold Price Analysis & XAU/USD Forecast — Latest Report (${longDate}) | ${SITE_NAME_EN}`
      : `${report.headline} | ${ANALYSIS_TITLE_EN}`
    : options?.isLatest
      ? isToday
        ? `تحليل الذهب اليوم وتوقعات الأسعار (${longDate}) — ${report.headline} | ${SITE_NAME}`
        : `تحليل الذهب — آخر تقرير منشور (${longDate}) — ${report.headline} | ${SITE_NAME}`
      : `${report.headline} | ${ANALYSIS_TITLE}`;

  const description = truncate(report.summary, 165);
  const image = {
    url: ogImageUrl(),
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt: report.headline,
  };

  return {
    title: { absolute: title },
    description,
    keywords: isEn ? ANALYSIS_KEYWORDS_EN : ANALYSIS_KEYWORDS,
    authors: [{ name: isEn ? AUTHOR_NAME_EN : AUTHOR_NAME }],
    creator: isEn ? SITE_NAME_EN : SITE_NAME,
    publisher: isEn ? SITE_NAME_EN : SITE_NAME,
    category: isEn ? "Gold Market Analysis" : "تحليل الذهب",
    alternates: {
      canonical,
      languages,
    },
    robots: {
      index: !PHASE1_SAMPLE_DATA,
      follow: true,
      googleBot: {
        index: !PHASE1_SAMPLE_DATA,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "article",
      locale: isEn ? EN_LOCALE : AR_LOCALE,
      url: canonical,
      siteName: isEn ? SITE_NAME_EN : SITE_NAME,
      title,
      description,
      publishedTime: report.publishedAt,
      modifiedTime: report.publishedAt,
      section: isEn ? "Gold Analysis" : "تحليل الذهب",
      authors: [isEn ? AUTHOR_NAME_EN : AUTHOR_NAME],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl()],
    },
    other: {
      "article:published_time": report.publishedAt,
      "article:section": isEn ? "Gold Analysis" : "تحليل الذهب",
      "article:language": lang,
    },
  };
}

export function buildArchiveMetadata(
  page: number,
  lang: AnalysisLang = "ar"
): Metadata {
  const isEn = lang === "en";
  const base = basePathFor(lang);
  const canonical =
    page > 1
      ? absoluteUrl(`${base}/archive?page=${page}`)
      : absoluteUrl(`${base}/archive`);

  const title = isEn
    ? `Gold Analysis Archive | ${SITE_NAME_EN}`
    : `أرشيف ${ANALYSIS_TITLE} | ${SITE_NAME}`;
  const description = isEn
    ? "Browse all published daily XAU/USD gold analysis reports, technical levels, and market scenarios on Adwatak."
    : "كل تقارير تحليل الذهب اليومي المنشورة: مصر والسعودية والإمارات والأونصة العالمية والمستويات الفنية والسيناريوهات.";

  return {
    title: { absolute: title },
    description,
    keywords: isEn ? ANALYSIS_KEYWORDS_EN : ANALYSIS_KEYWORDS,
    alternates: {
      canonical,
      languages: {
        ar: absoluteUrl(`${ANALYSIS_BASE_PATH}/archive`),
        en: absoluteUrl(`${ANALYSIS_BASE_PATH_EN}/archive`),
        "x-default": absoluteUrl(`${ANALYSIS_BASE_PATH_EN}/archive`),
      },
    },
    robots: {
      index: !PHASE1_SAMPLE_DATA,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: isEn ? EN_LOCALE : AR_LOCALE,
      url: canonical,
      siteName: isEn ? SITE_NAME_EN : SITE_NAME,
      title,
      description,
      images: [
        {
          url: ogImageUrl(),
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl()],
    },
  };
}

export function buildAnalysisNotFoundMetadata(lang: AnalysisLang = "ar"): Metadata {
  const isEn = lang === "en";
  return {
    title: isEn ? "Report Not Found" : "التقرير غير موجود",
    description: isEn
      ? "The requested report is not available in the daily gold analysis archive."
      : "التقرير المطلوب غير موجود في أرشيف تحليل الذهب اليومي.",
    robots: {
      index: false,
      follow: true,
    },
  };
}

export function buildAnalysisTitle(
  report: AnalysisReport,
  lang: AnalysisLang = "ar"
): string {
  return `${report.headline} — ${formatDateLong(report.date, lang)}`;
}

export {
  ANALYSIS_DESCRIPTION,
  ANALYSIS_DESCRIPTION_EN,
  ANALYSIS_TITLE,
  ANALYSIS_TITLE_EN,
};
