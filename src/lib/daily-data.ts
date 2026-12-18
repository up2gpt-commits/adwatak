import { toGregorian, toHijri } from "@/lib/hijri";
import {
  EGYPT_GOLD_FX_PREMIUM,
  EGYPT_GOLD_FX_PREMIUM_AS_OF,
  EGYPT_GOLD_FX_PREMIUM_HIGH,
  EGYPT_GOLD_FX_PREMIUM_LOW,
} from "@/lib/gold-fx";

const GOLD_WORKER = "https://green-darkness-beba.nutnutnut223344.workers.dev";
const SAR_PER_USD = 3.75;
const GOLD_OUNCE_GRAMS = 31.1035;
const DAY_MS = 86_400_000;

export const HIJRI_MONTHS = [
  "محرم",
  "صفر",
  "ربيع الأول",
  "ربيع الآخر",
  "جمادى الأولى",
  "جمادى الآخرة",
  "رجب",
  "شعبان",
  "رمضان",
  "شوال",
  "ذو القعدة",
  "ذو الحجة",
] as const;

export const HIJRI_WEEKDAYS = [
  "الأحد",
  "الاثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
  "السبت",
] as const;

export type GoldCountryKey = "saudi-arabia" | "egypt" | "uae";

export interface GoldCountry {
  key: GoldCountryKey;
  name: string;
  currency: string;
  symbol: string;
  ogLocale: string;
  intlLocale: string;
  timezone: string;
  jewelryVatRate: number;
  fixedFx?: number;
  /** فرق «دولار الصاغة» فوق سعر البنك، بالعملة المحلية لكل دولار أمريكي */
  goldFxPremium?: number;
  goldFxPremiumLow?: number;
  goldFxPremiumHigh?: number;
  /** تاريخ آخر مراجعة لفرق دولار الصاغة (YYYY-MM-DD) */
  goldFxPremiumAsOf?: string;
}

export const GOLD_COUNTRIES: Record<GoldCountryKey, GoldCountry> = {
  "saudi-arabia": {
    key: "saudi-arabia",
    name: "السعودية",
    currency: "ريال سعودي",
    symbol: "ر.س",
    ogLocale: "ar_SA",
    intlLocale: "ar-SA-u-nu-latn",
    timezone: "Asia/Riyadh",
    jewelryVatRate: 0.15,
    fixedFx: SAR_PER_USD,
  },
  egypt: {
    key: "egypt",
    name: "مصر",
    currency: "جنيه مصري",
    symbol: "ج.م",
    ogLocale: "ar_EG",
    intlLocale: "ar-EG-u-nu-latn",
    timezone: "Africa/Cairo",
    jewelryVatRate: 0,
    goldFxPremium: EGYPT_GOLD_FX_PREMIUM,
    goldFxPremiumLow: EGYPT_GOLD_FX_PREMIUM_LOW,
    goldFxPremiumHigh: EGYPT_GOLD_FX_PREMIUM_HIGH,
    goldFxPremiumAsOf: EGYPT_GOLD_FX_PREMIUM_AS_OF,
  },
  uae: {
    key: "uae",
    name: "الإمارات",
    currency: "درهم إماراتي",
    symbol: "د.إ",
    ogLocale: "ar_AE",
    intlLocale: "ar-AE-u-nu-latn",
    timezone: "Asia/Dubai",
    jewelryVatRate: 0.05,
    fixedFx: 3.6725,
  },
};

export type PrayerCityKey = "riyadh" | "makkah" | "cairo" | "dubai";

export interface PrayerCity {
  key: PrayerCityKey;
  name: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  method: number;
  methodName: string;
}

export const PRAYER_CITIES: Record<PrayerCityKey, PrayerCity> = {
  riyadh: {
    key: "riyadh",
    name: "الرياض",
    country: "السعودية",
    lat: 24.7136,
    lng: 46.6753,
    timezone: "Asia/Riyadh",
    method: 4,
    methodName: "أم القرى",
  },
  makkah: {
    key: "makkah",
    name: "مكة المكرمة",
    country: "السعودية",
    lat: 21.4225,
    lng: 39.8262,
    timezone: "Asia/Riyadh",
    method: 4,
    methodName: "أم القرى",
  },
  cairo: {
    key: "cairo",
    name: "القاهرة",
    country: "مصر",
    lat: 30.0444,
    lng: 31.2357,
    timezone: "Africa/Cairo",
    method: 5,
    methodName: "الهيئة المصرية العامة للمساحة",
  },
  dubai: {
    key: "dubai",
    name: "دبي",
    country: "الإمارات",
    lat: 25.2048,
    lng: 55.2708,
    timezone: "Asia/Dubai",
    method: 8,
    methodName: "طريقة دول الخليج",
  },
};

function round(value: number, digits = 2): number {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

async function fetchJson<T>(
  url: string,
  revalidate: number,
  attempts = 3
): Promise<T | null> {
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; Adwatak/1.0)" },
        next: { revalidate },
        signal: AbortSignal.timeout(15_000),
      });
      if (response.ok) {
        return (await response.json()) as T;
      }
      // Retry transient upstream failures (rate limits / 5xx), but not a
      // genuine 4xx answer.
      if (response.status !== 429 && response.status < 500) return null;
    } catch {
      // Network timeout / transient failure: retry below.
    }
    if (attempt < attempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
    }
  }
  return null;
}

async function getUsdToEgp(): Promise<number | null> {
  const primary = await fetchJson<{ rates?: { EGP?: number } }>(
    "https://open.er-api.com/v6/latest/USD",
    3600
  );
  const rate = primary?.rates?.EGP;
  if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
    return rate;
  }
  const fallback = await fetchJson<{
    usd?: { egp?: number };
  }>(
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
    3600
  );
  const fallbackRate = fallback?.usd?.egp;
  if (
    typeof fallbackRate === "number" &&
    Number.isFinite(fallbackRate) &&
    fallbackRate > 0
  ) {
    return fallbackRate;
  }
  return null;
}

export interface GoldHistoryPoint {
  date: string;
  price24: number;
  price21: number;
  price18: number;
  changePct: number | null;
}

export interface GoldBullionItem {
  label: string;
  grams: number;
  price: number;
  usd: number;
}

export interface GoldMarketEstimate {
  /** سعر الدولار الرسمي في البنك */
  bankFxRate: number;
  /** سعر الدولار المستخدم في تسعير الذهب محليًا (البنك + فرق الصاغة) */
  goldFxRate: number;
  /** فرق دولار الصاغة فوق البنك */
  premium: number;
  premiumLow: number | null;
  premiumHigh: number | null;
  premiumAsOf: string | null;
  /** السعر العالمي العادل محسوبًا بسعر البنك */
  fairK24: number;
  fairK21: number;
  /** فرق تقدير السوق المحلي عن السعر العادل لعيار 21 */
  gapK21: number;
  gapPercentK21: number;
}

export interface GoldDailyData {
  country: GoldCountry;
  usdPerOz: number;
  fxRate: number;
  market: GoldMarketEstimate;
  updatedAt: string;
  current: {
    ounce: number;
    kg24: number;
    k24: number;
    k22: number;
    k21: number;
    k18: number;
    k14: number;
    k12: number;
  };
  currentUsd: {
    ounce: number;
    k24: number;
    k22: number;
    k21: number;
    k18: number;
    k14: number;
    k12: number;
  };
  pounds: {
    p21: number;
    half21: number;
    quarter21: number;
    p22: number;
    p24: number;
    p21Usd: number;
  };
  bullion: GoldBullionItem[];
  zakatNisab: number;
  previous24: number;
  previous21: number;
  change24: number;
  change21: number;
  changePercent: number;
  weekChangePercent: number | null;
  history: GoldHistoryPoint[]; // تصاعدي للرسم البياني
  last7: GoldHistoryPoint[];   // تنازلي (الأحدث أولًا)
  last30: GoldHistoryPoint[];  // تنازلي (الأحدث أولًا)
}

/**
 * وقت آخر تحديث فعلي لسعر الذهب من نفس المصدر الذي تغذّيه صفحات /gold-price
 * (وليس وقت البناء أو وقت الطلب) — يُستخدم في lastmod داخل sitemap.
 */
export async function getGoldLastUpdated(): Promise<Date | null> {
  const gold = await fetchJson<{ updatedAt?: string }>(GOLD_WORKER, 900);
  if (!gold?.updatedAt) return null;
  const d = new Date(gold.updatedAt);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function getGoldDaily(
  countryKey: GoldCountryKey,
  options?: { throwOnFailure?: boolean }
): Promise<GoldDailyData | null> {
  const country = GOLD_COUNTRIES[countryKey];
  if (!country) return null;

  const [gold, historyRaw, egpRate] = await Promise.all([
    fetchJson<{
      price?: number;
      updatedAt?: string;
    }>(GOLD_WORKER, 900),
    fetchJson<Array<{ date: string; price: number }>>(
      `${GOLD_WORKER}/history`,
      1800
    ),
    country.fixedFx ? Promise.resolve(country.fixedFx) : getUsdToEgp(),
  ]);

  const usdPerOz = gold?.price;
  const bankFxRate =
    typeof egpRate === "number" && Number.isFinite(egpRate) && egpRate > 0
      ? egpRate
      : null;

  if (
    !usdPerOz ||
    !Number.isFinite(usdPerOz) ||
    usdPerOz <= 0 ||
    bankFxRate === null
  ) {
    // عند تفعيل throwOnFailure أثناء ISR، يحتفظ Next.js بآخر نسخة كاش سليمة
    // بدل استبدالها بصفحة خطأ 200 OK قد يفهرسها Googlebot كـ Soft 404.
    if (options?.throwOnFailure) {
      throw new Error(`Failed to fetch live gold data for ${countryKey}`);
    }
    return null;
  }

  const premium = country.goldFxPremium ?? 0;
  const fxRate = bankFxRate + premium;
  const factor = fxRate / SAR_PER_USD;
  const usdGram24 = usdPerOz / GOLD_OUNCE_GRAMS;
  const current24 = usdGram24 * fxRate;
  const karat = (value: number, k: number) => round(value * (k / 24), 2);

  const rawHistory = (historyRaw ?? [])
    .filter(
      (point) =>
        point &&
        typeof point.price === "number" &&
        Number.isFinite(point.price) &&
        /^\d{4}-\d{2}-\d{2}$/.test(point.date)
    )
    .map((point) => {
      const price24 = point.price * factor;
      return {
        date: point.date,
        price24: round(price24, 2),
        price21: round(price24 * (21 / 24), 2),
        price18: round(price24 * (18 / 24), 2),
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-31); // 31 يومًا لحساب نسبة التغير لليوم الـ 30 بدقة

  const historyWithChange: GoldHistoryPoint[] = rawHistory.map((point, index) => {
    const prev = rawHistory[index - 1];
    const changePct =
      prev && prev.price21 > 0
        ? round(((point.price21 - prev.price21) / prev.price21) * 100, 2)
        : null;
    return { ...point, changePct };
  });

  const history = historyWithChange.slice(-30);
  const previous24 = history.at(-1)?.price24 ?? current24;
  const current21 = karat(current24, 21);
  const previous21 = round(previous24 * (21 / 24), 2);
  const change24 = current24 - previous24;
  const change21 = current21 - previous21;
  const changePercent = previous24 > 0 ? (change24 / previous24) * 100 : 0;

  // السعر العالمي «العادل» بسعر البنك، وفرق تقدير السوق المحلي عنه.
  const fair24 = usdGram24 * bankFxRate;
  const fairK24 = round(fair24, 2);
  const fairK21 = round(fair24 * (21 / 24), 2);
  const gapK21 = round(current21 - fairK21, 2);
  const gapPercentK21 =
    fairK21 > 0 ? round((gapK21 / fairK21) * 100, 2) : 0;

  const weekAgo = history.length >= 7 ? history[history.length - 7] : history[0];
  const weekChangePercent =
    weekAgo && weekAgo.price21 > 0
      ? round(((current21 - weekAgo.price21) / weekAgo.price21) * 100, 2)
      : null;

  const bullionSpecs: Array<{ label: string; grams: number }> = [
    { label: "سبيكة 1 جرام", grams: 1 },
    { label: "سبيكة 2.5 جرام", grams: 2.5 },
    { label: "سبيكة 5 جرام", grams: 5 },
    { label: "سبيكة 10 جرام", grams: 10 },
    { label: "سبيكة 20 جرام", grams: 20 },
    { label: "سبيكة أونصة (31.1 جرام)", grams: GOLD_OUNCE_GRAMS },
    { label: "سبيكة 50 جرام", grams: 50 },
    { label: "سبيكة 100 جرام", grams: 100 },
    { label: "سبيكة 1 كيلو", grams: 1000 },
  ];

  const bullion: GoldBullionItem[] = bullionSpecs.map((item) => ({
    label: item.label,
    grams: item.grams,
    price: round(current24 * item.grams, 2),
    usd: round(usdGram24 * item.grams, 2),
  }));

  const k24 = round(current24, 2);
  const k22 = karat(current24, 22);
  const k21 = current21;
  const k18 = karat(current24, 18);
  const k14 = karat(current24, 14);
  const k12 = karat(current24, 12);

  return {
    country,
    usdPerOz: round(usdPerOz, 2),
    fxRate: round(fxRate, 4),
    market: {
      bankFxRate: round(bankFxRate, 4),
      goldFxRate: round(fxRate, 4),
      premium: round(premium, 2),
      premiumLow:
        country.goldFxPremiumLow !== undefined
          ? round(country.goldFxPremiumLow, 2)
          : null,
      premiumHigh:
        country.goldFxPremiumHigh !== undefined
          ? round(country.goldFxPremiumHigh, 2)
          : null,
      premiumAsOf: country.goldFxPremiumAsOf ?? null,
      fairK24,
      fairK21,
      gapK21,
      gapPercentK21,
    },
    updatedAt: gold?.updatedAt || new Date().toISOString(),
    current: {
      ounce: round(usdPerOz * fxRate, 2),
      kg24: round(current24 * 1000, 2),
      k24,
      k22,
      k21,
      k18,
      k14,
      k12,
    },
    currentUsd: {
      ounce: round(usdPerOz, 2),
      k24: round(usdGram24, 2),
      k22: karat(usdGram24, 22),
      k21: karat(usdGram24, 21),
      k18: karat(usdGram24, 18),
      k14: karat(usdGram24, 14),
      k12: karat(usdGram24, 12),
    },
    pounds: {
      p21: round(k21 * 8, 2),
      half21: round(k21 * 4, 2),
      quarter21: round(k21 * 2, 2),
      p22: round(k22 * 8, 2),
      p24: round(k24 * 8, 2),
      p21Usd: round(karat(usdGram24, 21) * 8, 2),
    },
    bullion,
    zakatNisab: round(current24 * 85, 2),
    previous24: round(previous24, 2),
    previous21: round(previous21, 2),
    change24: round(change24, 2),
    change21: round(change21, 2),
    changePercent: round(changePercent, 2),
    weekChangePercent,
    history,
    last7: [...history.slice(-7)].reverse(),
    last30: [...history].reverse(),
  };
}

export interface PrayerTiming {
  key: string;
  label: string;
  time: string;
}

export interface PrayerDay {
  date: string;
  gregorianDate: string;
  hijriDate: string;
  hijriMonth: string;
  hijriYear: string;
  timings: PrayerTiming[];
}

export interface PrayerData {
  city: PrayerCity;
  today: PrayerDay;
  monthDays: PrayerDay[];
  qibla: number;
  updatedAt: string;
}

const PRAYER_LABELS: Record<string, string> = {
  Fajr: "الفجر",
  Sunrise: "الشروق",
  Dhuhr: "الظهر",
  Asr: "العصر",
  Maghrib: "المغرب",
  Isha: "العشاء",
};

const PRAYER_KEYS = [
  "Fajr",
  "Sunrise",
  "Dhuhr",
  "Asr",
  "Maghrib",
  "Isha",
] as const;

function cleanTiming(value: string): string {
  return value.replace(/\s*\([^)]*\)\s*/g, "").trim();
}

function localDateParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(date)
    .reduce<Record<string, string>>((acc, part) => {
      if (part.type !== "literal") acc[part.type] = part.value;
      return acc;
    }, {});
  return {
    y: Number(parts.year),
    m: Number(parts.month),
    d: Number(parts.day),
  };
}

function qiblaBearing(lat: number, lng: number): number {
  const kaabaLat = (21.4225 * Math.PI) / 180;
  const kaabaLng = (39.8262 * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  const lambda = (lng * Math.PI) / 180;
  const y = Math.sin(kaabaLng - lambda);
  const x =
    Math.cos(phi) * Math.tan(kaabaLat) -
    Math.sin(phi) * Math.cos(kaabaLng - lambda);
  const bearing = (Math.atan2(y, x) * 180) / Math.PI;
  return (bearing + 360) % 360;
}

interface AladhanDay {
  timings: Record<string, string>;
  date: {
    gregorian: { date: string; day: string; month: { number: number }; year: string };
    hijri: {
      date: string;
      day: string;
      month: { ar: string; number: number };
      year: string;
    };
  };
}

export async function getPrayerData(
  cityKey: PrayerCityKey,
  now = new Date()
): Promise<PrayerData | null> {
  const city = PRAYER_CITIES[cityKey];
  if (!city) return null;
  const local = localDateParts(now, city.timezone);
  const url = `https://api.aladhan.com/v1/calendar?latitude=${city.lat}&longitude=${city.lng}&method=${city.method}&month=${local.m}&year=${local.y}`;
  const response = await fetchJson<{ data?: AladhanDay[] }>(url, 21_600);
  const days = response?.data;
  if (!days?.length) return null;

  const mapped: PrayerDay[] = days.map((day) => ({
    date: day.date.gregorian.date,
    gregorianDate: day.date.gregorian.date,
    hijriDate: day.date.hijri.date,
    hijriMonth: day.date.hijri.month.ar,
    hijriYear: day.date.hijri.year,
    timings: PRAYER_KEYS.map((key) => ({
      key,
      label: PRAYER_LABELS[key],
      time: cleanTiming(day.timings[key] ?? ""),
    })),
  }));

  const today =
    mapped.find(
      (day) =>
        day.gregorianDate ===
        `${String(local.d).padStart(2, "0")}-${String(local.m).padStart(2, "0")}-${local.y}`
    ) ?? mapped[0];

  return {
    city,
    today,
    monthDays: mapped,
    qibla: round(qiblaBearing(city.lat, city.lng), 1),
    updatedAt: now.toISOString(),
  };
}

export interface HijriDay {
  gregorian: { y: number; m: number; d: number };
  hijri: { y: number; m: number; d: number };
  hijriLabel: string;
  weekday: number;
}

export interface HijriMonthData {
  hy: number;
  hm: number;
  monthName: string;
  label: string;
  days: HijriDay[];
  leading: number;
  prev: { hy: number; hm: number };
  next: { hy: number; hm: number };
  firstGregorian: { y: number; m: number; d: number };
  lastGregorian: { y: number; m: number; d: number };
}

function toUtcDate(y: number, m: number, d: number): Date {
  return new Date(Date.UTC(y, m - 1, d));
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

let umalquraFormatter: Intl.DateTimeFormat | null | undefined;

function getUmalquraFormatter(): Intl.DateTimeFormat | null {
  if (umalquraFormatter === undefined) {
    try {
      umalquraFormatter = new Intl.DateTimeFormat(
        "en-u-ca-islamic-umalqura",
        {
          day: "numeric",
          month: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }
      );
    } catch {
      umalquraFormatter = null;
    }
  }
  return umalquraFormatter;
}

function hijriParts(gregorian: Date): { y: number; m: number; d: number } {
  const formatter = getUmalquraFormatter();
  if (formatter) {
    const parts = formatter.formatToParts(gregorian).reduce<
      Record<string, string>
    >((acc, part) => {
      if (part.type !== "literal") acc[part.type] = part.value;
      return acc;
    }, {});
    const y = Number(parts.year);
    const m = Number(parts.month);
    const d = Number(parts.day);
    if (Number.isFinite(y) && Number.isFinite(m) && Number.isFinite(d)) {
      return { y, m, d };
    }
  }
  return toHijri(
    gregorian.getUTCFullYear(),
    gregorian.getUTCMonth() + 1,
    gregorian.getUTCDate()
  );
}

function toGregorianUmalqura(
  hy: number,
  hm: number,
  hd: number
): { y: number; m: number; d: number } {
  const estimate = toGregorian(hy, hm, hd);
  const center = toUtcDate(estimate.y, estimate.m, estimate.d).getTime();
  for (let offset = -4; offset <= 4; offset++) {
    const date = new Date(center + offset * DAY_MS);
    const parts = hijriParts(date);
    if (parts.y === hy && parts.m === hm && parts.d === hd) {
      return {
        y: date.getUTCFullYear(),
        m: date.getUTCMonth() + 1,
        d: date.getUTCDate(),
      };
    }
  }
  return estimate;
}

export function getHijriMonthData(hy: number, hm: number): HijriMonthData {
  const first = toGregorianUmalqura(hy, hm, 1);
  const nextFirst =
    hm === 12
      ? toGregorianUmalqura(hy + 1, 1, 1)
      : toGregorianUmalqura(hy, hm + 1, 1);
  const firstDate = toUtcDate(first.y, first.m, first.d);
  const nextDate = toUtcDate(nextFirst.y, nextFirst.m, nextFirst.d);
  const days: HijriDay[] = [];
  for (let cursor = firstDate; cursor < nextDate; cursor = addDays(cursor, 1)) {
    const parts = hijriParts(cursor);
    days.push({
      gregorian: {
        y: cursor.getUTCFullYear(),
        m: cursor.getUTCMonth() + 1,
        d: cursor.getUTCDate(),
      },
      hijri: parts,
      hijriLabel: `${parts.d} ${HIJRI_MONTHS[parts.m - 1]}`,
      weekday: cursor.getUTCDay(),
    });
  }
  const last = days.at(-1)?.gregorian ?? first;
  const prev = hm === 1 ? { hy: hy - 1, hm: 12 } : { hy, hm: hm - 1 };
  const next = hm === 12 ? { hy: hy + 1, hm: 1 } : { hy, hm: hm + 1 };
  const leading = firstDate.getUTCDay();
  return {
    hy,
    hm,
    monthName: HIJRI_MONTHS[hm - 1],
    label: `${HIJRI_MONTHS[hm - 1]} ${hy} هـ`,
    days,
    leading,
    prev,
    next,
    firstGregorian: first,
    lastGregorian: last,
  };
}

export function getHijriToday(now = new Date(), timeZone = "Asia/Riyadh") {
  const local = localDateParts(now, timeZone);
  const date = toUtcDate(local.y, local.m, local.d);
  const hijri = hijriParts(date);
  const weekday = date.getUTCDay();
  return {
    gregorian: local,
    hijri,
    weekday,
    label: `${HIJRI_MONTHS[hijri.m - 1]} ${hijri.y} هـ`,
    longLabel: `${hijri.d} ${HIJRI_MONTHS[hijri.m - 1]} ${hijri.y} هـ`,
  };
}

export interface HijriCountdown {
  label: string;
  days: number;
  date: string;
}

export function getHijriCountdowns(now = new Date()): HijriCountdown[] {
  const local = localDateParts(now, "Asia/Riyadh");
  const todayDate = toUtcDate(local.y, local.m, local.d);
  const today = todayDate.getTime();
  const currentHijriYear = hijriParts(todayDate).y;
  const events = [
    { label: "رمضان", hm: 9, hd: 1 },
    { label: "عيد الفطر", hm: 10, hd: 1 },
    { label: "يوم عرفة", hm: 12, hd: 9 },
    { label: "عيد الأضحى", hm: 12, hd: 10 },
    { label: "رأس السنة الهجرية", hm: 1, hd: 1 },
  ];
  const upcoming: Array<HijriCountdown & { time: number }> = [];
  for (const event of events) {
    for (let hy = currentHijriYear; hy <= currentHijriYear + 2; hy++) {
      const date = toGregorianUmalqura(hy, event.hm, event.hd);
      const time = toUtcDate(date.y, date.m, date.d).getTime();
      if (time >= today) {
        upcoming.push({
          label: event.label,
          days: Math.ceil((time - today) / DAY_MS),
          date: `${date.d}/${date.m}/${date.y}`,
          time,
        });
        break;
      }
    }
  }
  return upcoming
    .sort((a, b) => a.time - b.time)
    .slice(0, 3)
    .map(({ time: _time, ...event }) => event);
}
