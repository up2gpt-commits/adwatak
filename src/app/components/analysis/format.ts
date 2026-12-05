import type { AnalysisVerdict } from "./types";

const arabicDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Cairo",
});

const arabicShortDate = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Africa/Cairo",
});

const arabicDateTime = new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Cairo",
});

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

const priceFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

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

export function formatDateLong(isoDate: string): string {
  return arabicDate.format(dateOnlyToDate(isoDate));
}

export function formatDateShort(isoDate: string): string {
  return arabicShortDate.format(dateOnlyToDate(isoDate));
}

export function formatDateTime(isoDateTime: string): string {
  return arabicDateTime.format(new Date(isoDateTime));
}

export function dateOnlyToDate(isoDate: string): Date {
  // Noon UTC keeps the calendar date stable in every target timezone.
  return new Date(`${isoDate}T12:00:00Z`);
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

export function scoreLabel(score: number): string {
  return `${Math.round(score)}/100`;
}
