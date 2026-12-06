import { toGregorian, toHijri } from "@/lib/hijri";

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
  fixedFx?: number;
}

export const GOLD_COUNTRIES: Record<GoldCountryKey, GoldCountry> = {
  "saudi-arabia": {
    key: "saudi-arabia",
    name: "السعودية",
    currency: "ريال سعودي",
    symbol: "ر.س",
    fixedFx: SAR_PER_USD,
  },
  egypt: {
    key: "egypt",
    name: "مصر",
    currency: "جنيه مصري",
    symbol: "ج.م",
  },
  uae: {
    key: "uae",
    name: "الإمارات",
    currency: "درهم إماراتي",
    symbol: "د.إ",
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
  revalidate: number
): Promise<T | null> {
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; Adwatak/1.0)" },
      next: { revalidate },
      signal: AbortSignal.timeout(15_000),
    });
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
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
  // No invented rate: a missing FX quote must fail the page rather than show
  // a stale constant as today's Egyptian price.
  return null;
}

export interface GoldHistoryPoint {
  date: string;
  price24: number;
  price21: number;
}

export interface GoldDailyData {
  country: GoldCountry;
  usdPerOz: number;
  fxRate: number;
  updatedAt: string;
  current: {
    ounce: number;
    kg24: number;
    k24: number;
    k22: number;
    k21: number;
    k18: number;
  };
  previous24: number;
  change24: number;
  changePercent: number;
  history: GoldHistoryPoint[];
  last7: GoldHistoryPoint[];
}

export async function getGoldDaily(
  countryKey: GoldCountryKey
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
  if (!usdPerOz || !Number.isFinite(usdPerOz) || usdPerOz <= 0) {
    return null;
  }

  const fxRate =
    typeof egpRate === "number" && Number.isFinite(egpRate) && egpRate > 0
      ? egpRate
      : null;
  if (fxRate === null) return null;

  const factor = fxRate / SAR_PER_USD;
  const current24 = (usdPerOz / GOLD_OUNCE_GRAMS) * fxRate;
  const karat = (value: number, k: number) => round(value * (k / 24), 2);

  const history: GoldHistoryPoint[] = (historyRaw ?? [])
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
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30);

  const previous24 = history.at(-1)?.price24 ?? current24;
  const change24 = current24 - previous24;
  const changePercent =
    previous24 > 0 ? (change24 / previous24) * 100 : 0;

  return {
    country,
    usdPerOz: round(usdPerOz, 2),
    fxRate: round(fxRate, 4),
    updatedAt: gold?.updatedAt || new Date().toISOString(),
    current: {
      ounce: round(usdPerOz * fxRate, 2),
      kg24: round(current24 * 1000, 2),
      k24: round(current24, 2),
      k22: karat(current24, 22),
      k21: karat(current24, 21),
      k18: karat(current24, 18),
    },
    previous24: round(previous24, 2),
    change24: round(change24, 2),
    changePercent: round(changePercent, 2),
    history,
    last7: history.slice(-7),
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
  const kaabaLat = ((21.4225 * Math.PI) / 180);
  const kaabaLng = ((39.8262 * Math.PI) / 180);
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

// Umm al-Qura is the calendar Saudi Arabia uses officially. It is computed
// locally by Intl, so the daily page needs no API. Fall back to the tabular
// algorithm only if the runtime lacks the calendar.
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

// Gregorian date for a Hijri (Umm al-Qura) date. The tabular converter gives
// an estimate within a couple of days; scan that window for the exact match.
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
  const prev =
    hm === 1 ? { hy: hy - 1, hm: 12 } : { hy, hm: hm - 1 };
  const next =
    hm === 12 ? { hy: hy + 1, hm: 1 } : { hy, hm: hm + 1 };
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

export function getHijriToday(now = new Date()) {
  const local = localDateParts(now, "Asia/Riyadh");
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
  // Fixed month/day events, rolled forward to the next Hijri year once the
  // current year's occurrence has passed. Nothing goes stale after Eid.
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
