import type { Metadata } from "next";
import {
  ANALYSIS_BASE_PATH,
  ANALYSIS_DESCRIPTION,
  ANALYSIS_KEYWORDS,
  ANALYSIS_TITLE,
  AUTHOR_NAME,
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  PHASE1_SAMPLE_DATA,
  SITE_NAME,
  SITE_URL,
} from "./config";
import { formatDateLong, truncate } from "./format";
import type { AnalysisReport } from "./types";

function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).toString();
}

function ogImageUrl(): string {
  return absoluteUrl(OG_IMAGE);
}

export function buildAnalysisMetadata(
  report: AnalysisReport,
  options?: { canonicalPath?: string }
): Metadata {
  const canonical = options?.canonicalPath
    ? absoluteUrl(options.canonicalPath)
    : report.url;
  const title = `${report.headline} | ${ANALYSIS_TITLE}`;
  const description = truncate(report.summary, 165);
  const image = {
    url: ogImageUrl(),
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    alt: report.headline,
  };

  return {
    title,
    description,
    keywords: ANALYSIS_KEYWORDS,
    authors: [{ name: AUTHOR_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: "تحليل الذهب",
    alternates: {
      canonical,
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
      locale: "ar_EG",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      publishedTime: report.publishedAt,
      modifiedTime: report.publishedAt,
      section: "تحليل الذهب",
      authors: [AUTHOR_NAME],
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
      "article:section": "تحليل الذهب",
      "article:language": report.lang,
    },
  };
}

export function buildArchiveMetadata(page: number): Metadata {
  const canonical =
    page > 1
      ? absoluteUrl(`${ANALYSIS_BASE_PATH}/archive?page=${page}`)
      : absoluteUrl(`${ANALYSIS_BASE_PATH}/archive`);
  const title = `أرشيف ${ANALYSIS_TITLE}`;
  const description =
    "كل تقارير تحليل الذهب اليومي المنشورة: العيارات المصرية، الأوقية العالمية، المستويات الفنية والسيناريوهات — أرشيف قابل للبحث والمشاركة.";

  return {
    title,
    description,
    keywords: ANALYSIS_KEYWORDS,
    alternates: {
      canonical,
    },
    robots: {
      index: !PHASE1_SAMPLE_DATA,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      url: canonical,
      siteName: SITE_NAME,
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

export function buildAnalysisNotFoundMetadata(): Metadata {
  return {
    title: "التقرير غير موجود",
    description: "التقرير المطلوب غير موجود في أرشيف تحليل الذهب اليومي.",
    robots: {
      index: false,
      follow: true,
    },
  };
}

export function buildAnalysisTitle(report: AnalysisReport): string {
  return `${report.headline} — ${formatDateLong(report.date)}`;
}

export { ANALYSIS_DESCRIPTION, ANALYSIS_TITLE };
