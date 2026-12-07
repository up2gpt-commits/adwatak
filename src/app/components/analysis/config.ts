import type { AnalysisLang } from "./types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://adwatak.cloud"
).replace(/\/+$/, "");

export const PHASE1_SAMPLE_DATA = false;

export const SITE_NAME = "أدواتك";
export const SITE_NAME_EN = "Adwatak";

export const APP_NAME = "جرامك";
export const APP_NAME_EN = "Gramak";

export const APP_DOWNLOAD_URL =
  "https://play.google.com/store/apps/details?id=com.aistudio.goldlive.egp";

export const APP_IS_LIVE = false;

export const ANALYSIS_BASE_PATH = "/analysis";
export const ANALYSIS_BASE_PATH_EN = "/en/analysis";

export function basePathFor(lang: AnalysisLang): string {
  return lang === "en" ? ANALYSIS_BASE_PATH_EN : ANALYSIS_BASE_PATH;
}

export const GOLD_OUNCE_GRAMS = 31.1035;
export const SAR_PER_USD = 3.75;
export const AED_PER_USD = 3.6725;

export const OG_IMAGE = "/og/adwatak-analysis.png";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const ANALYSIS_TITLE = "تحليل الذهب اليومي";
export const ANALYSIS_TITLE_EN = "Daily Gold Price Analysis & XAU/USD Forecast";

export const ANALYSIS_DESCRIPTION =
  "تحليل يومي لسوق الذهب وتوقعات الأسعار في مصر والسعودية والإمارات: عيار 21 و24، الأونصة العالمية، المستويات الفنية والسيناريوهات — من أدواتك.";

export const ANALYSIS_DESCRIPTION_EN =
  "Daily XAU/USD gold technical & fundamental analysis, support and resistance levels, scenarios, and live gram prices in USD, SAR, AED, and EGP — by Adwatak.";

export const ANALYSIS_DISCLAIMER =
  "هذا التحليل لأغراض معلوماتية فقط وليس توصية استثمارية. أسعار الذهب متقلبة وقد تتغير بعد النشر، والتداول أو الاستثمار يحمل مخاطر. راجع قراراتك المالية بنفسك أو مع مستشار مؤهل.";

export const ANALYSIS_DISCLAIMER_EN =
  "This analysis is for informational purposes only and is not financial or investment advice. Gold prices are volatile and may change after publication. Always review your financial decisions independently or with a qualified advisor.";

export const ANALYSIS_SOURCES_NOTE =
  "منهجية التحليل: قراءة فنية وكمية يومية لبيانات السوق وأسعار الصرف المتاحة وقت النشر بإشراف فريق أدواتك. قد تختلف الأسعار اللحظية عن أرقام التقرير.";

export const ANALYSIS_SOURCES_NOTE_EN =
  "Methodology: Daily technical and quantitative market analysis curated by the Adwatak editorial team using session candles and available FX rates at publication time. Spot prices may differ in real time.";

export const AUTHOR_NAME = "فريق أدواتك";
export const AUTHOR_NAME_EN = "Adwatak Research Team";

export const CURRENCY_LABEL = "ج.م";
export const AR_LOCALE = "ar_EG";
export const EN_LOCALE = "en_US";

export const ANALYSIS_KEYWORDS = [
  "تحليل الذهب اليوم",
  "توقعات أسعار الذهب",
  "سعر الذهب اليوم في السعودية",
  "سعر الذهب اليوم في مصر",
  "سعر الذهب اليوم في الإمارات",
  "عيار 21",
  "الأونصة العالمية",
  "أدواتك",
];

export const ANALYSIS_KEYWORDS_EN = [
  "gold price forecast today",
  "XAU/USD technical analysis",
  "gold support and resistance levels",
  "gold price today USD",
  "gold price Saudi Arabia SAR",
  "gold price Dubai UAE AED",
  "Adwatak",
];
