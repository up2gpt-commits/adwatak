import { AED_PER_USD, GOLD_OUNCE_GRAMS, SAR_PER_USD } from "./config";
import type { AnalysisLang, AnalysisSnapshot, AnalysisVerdict } from "./types";

const arabicDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Cairo",
});

const englishDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const arabicShortDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Cairo",
});

const englishShortDate = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const arabicDateTime = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Cairo",
});

const englishDateTime = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const priceFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatPriceNumber(value: number): string {
  return priceFormatter.format(value);
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${priceFormatter.format(value)}%`;
}

export function formatSignedAmount(value: number): string {
  const sign = value > 0 ? "+" : "";
  return `${sign}${numberFormatter.format(value)}`;
}

export function formatDateLong(isoDate: string, lang: AnalysisLang = "ar"): string {
  const d = dateOnlyToDate(isoDate);
  return lang === "en" ? englishDate.format(d) : arabicDate.format(d);
}

export function formatDateShort(isoDate: string, lang: AnalysisLang = "ar"): string {
  const d = dateOnlyToDate(isoDate);
  return lang === "en" ? englishShortDate.format(d) : arabicShortDate.format(d);
}

export function formatDateTime(isoDateTime: string, lang: AnalysisLang = "ar"): string {
  const d = new Date(isoDateTime);
  return lang === "en" ? `${englishDateTime.format(d)} UTC` : arabicDateTime.format(d);
}

export function dateOnlyToDate(isoDate: string): Date {
  return new Date(`${isoDate}T12:00:00Z`);
}

/** True when the report date is today's date in New York (the worker's clock). */
export function isSameNyDate(isoDate: string, now = new Date()): boolean {
  const nyDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return isoDate === nyDate;
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = dateOnlyToDate(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function truncate(value: string, maxLength = 160): string {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength - 1).trimEnd()}…`;
}

export const verdictLabels: Record<AnalysisVerdict, string> = {
  BULLISH: "ميل صاعد",
  BEARISH: "ميل هابط",
  NEUTRAL: "محايد",
};

export const verdictLabelsEn: Record<AnalysisVerdict, string> = {
  BULLISH: "Bullish Bias",
  BEARISH: "Bearish Bias",
  NEUTRAL: "Neutral",
};

export function getVerdictLabel(verdict: AnalysisVerdict, lang: AnalysisLang = "ar"): string {
  return lang === "en" ? verdictLabelsEn[verdict] : verdictLabels[verdict];
}

export function scoreLabel(score: number): string {
  return `${Math.round(score)}/100`;
}

/**
 * اشتقاق أسعار الجرام للسعودية والإمارات والدولار ومصر بدقة من سعر الأونصة
 * داخل نفس التقرير بدون أي طلبات API إضافية.
 */
export function deriveRegionalPrices(snapshot: AnalysisSnapshot) {
  const usdGram24 = snapshot.ounceUsd / GOLD_OUNCE_GRAMS;
  const sarGram24 = usdGram24 * SAR_PER_USD;
  const aedGram24 = usdGram24 * AED_PER_USD;
  const egpGram21 = snapshot.currentEgp21;
  const egpGram24 = egpGram21 * (24 / 21);

  return {
    usd: {
      ounce: round2(snapshot.ounceUsd),
      k24: round2(usdGram24),
      k22: round2(usdGram24 * (22 / 24)),
      k21: round2(usdGram24 * (21 / 24)),
      k18: round2(usdGram24 * (18 / 24)),
    },
    sar: {
      ounce: round2(snapshot.ounceUsd * SAR_PER_USD),
      k24: round2(sarGram24),
      k22: round2(sarGram24 * (22 / 24)),
      k21: round2(sarGram24 * (21 / 24)),
      k18: round2(sarGram24 * (18 / 24)),
    },
    aed: {
      ounce: round2(snapshot.ounceUsd * AED_PER_USD),
      k24: round2(aedGram24),
      k22: round2(aedGram24 * (22 / 24)),
      k21: round2(aedGram24 * (21 / 24)),
      k18: round2(aedGram24 * (18 / 24)),
    },
    egp: {
      k24: round2(egpGram24),
      k21: round2(egpGram21),
      k18: round2(egpGram24 * (18 / 24)),
    },
  };
}

export type LevelMarket = "egp21" | "sar21" | "aed22" | "usdOz";

/**
 * تحويل مستوى فني (دعم/مقاومة/ارتكاز) من ج.م عيار 21 إلى الدولار/أونصة
 * أو السعودية عيار 21 أو الإمارات عيار 22 بنفس النسبة المئوية من السعر الحالي.
 */
export function convertTechnicalLevel(
  egp21Value: number,
  snapshot: AnalysisSnapshot,
  market: LevelMarket
): number {
  if (market === "egp21" || snapshot.currentEgp21 <= 0) {
    return round2(egp21Value);
  }
  const ratio = egp21Value / snapshot.currentEgp21;
  const levelUsdOz = snapshot.ounceUsd * ratio;

  if (market === "usdOz") return round2(levelUsdOz);
  if (market === "sar21") {
    return round2((levelUsdOz / GOLD_OUNCE_GRAMS) * SAR_PER_USD * (21 / 24));
  }
  // aed22 (الأكثر شيوعًا في دبي والإمارات)
  return round2((levelUsdOz / GOLD_OUNCE_GRAMS) * AED_PER_USD * (22 / 24));
}
