/**
 * Phase 1 configuration.
 *
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment. The fallback is the
 * production domain so canonical/OG URLs are absolute even in a local build.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adwatak.cloud"
).replace(/\/+$/, "");

/**
 * Shows the trial banner and keeps the pages out of search results while the
 * pages still use sample content. Real D1-backed reports are live now, so this
 * stays false; flip it back only if the page must return to sample data.
 */
export const PHASE1_SAMPLE_DATA = false;

export const SITE_NAME = "أدواتك";

export const APP_NAME = "جرامك";

/**
 * TODO before publish: replace with the final Gramak Play Store listing.
 * The package below is the current Gramak application id.
 */
export const APP_DOWNLOAD_URL =
  "https://play.google.com/store/apps/details?id=com.aistudio.goldlive.egp";

/** Flip to true once the Gramak Play Store listing is publicly available. */
export const APP_IS_LIVE = false;

export const ANALYSIS_BASE_PATH = "/analysis";

export const OG_IMAGE = "/og/adwatak-analysis.png";

export const OG_IMAGE_WIDTH = 1200;

export const OG_IMAGE_HEIGHT = 630;

export const ANALYSIS_TITLE = "تحليل الذهب اليومي";

export const ANALYSIS_DESCRIPTION =
  "تحليل يومي لسوق الذهب المصري: عيار 21، الأوقية العالمية، الدولار، المستويات الفنية والسيناريوهات المحتملة — من أدواتك وجرامك.";

export const ANALYSIS_DISCLAIMER =
  "هذا التحليل لأغراض معلوماتية فقط وليس توصية استثمارية. أسعار الذهب متقلبة وقد تتغير بعد النشر، والتداول أو الاستثمار يحمل مخاطر. راجع قراراتك المالية بنفسك أو مع مستشار مؤهل.";

export const ANALYSIS_SOURCES_NOTE =
  "الأرقام محسوبة من شموع الجلسات وأسعار الصرف المتاحة وقت النشر، والأخبار من المصادر المذكورة. قد تختلف الأسعار اللحظية عن أرقام التقرير.";

export const AUTHOR_NAME = "أدواتك";

export const CURRENCY_LABEL = "ج.م";

export const AR_LOCALE = "ar_EG";

export const ANALYSIS_KEYWORDS = [
  "تحليل الذهب",
  "سعر الذهب اليوم",
  "الذهب في مصر",
  "عيار 21",
  "الأوقية العالمية",
  "جرامك",
  "أدواتك",
];
