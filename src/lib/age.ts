export interface DateParts {
  y: number;
  m: number;
  d: number;
}

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
}

export interface ZodiacSign {
  ar: string;
  en: string;
}

export function parseDateInput(value: string): DateParts | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
}

export function calculateAge(birth: DateParts, asOf: Date): AgeResult | null {
  const b = new Date(birth.y, birth.m - 1, birth.d);
  if (
    b.getFullYear() !== birth.y ||
    b.getMonth() !== birth.m - 1 ||
    b.getDate() !== birth.d ||
    b.getTime() > asOf.getTime()
  ) {
    return null;
  }

  let years = asOf.getFullYear() - b.getFullYear();
  let months = asOf.getMonth() - b.getMonth();
  let days = asOf.getDate() - b.getDate();

  if (days < 0) {
    months -= 1;
    const previousMonth = new Date(asOf.getFullYear(), asOf.getMonth(), 0);
    days += previousMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((asOf.getTime() - b.getTime()) / 86400000);
  return { years, months, days, totalDays };
}

const ZODIAC_SIGNS: ZodiacSign[] = [
  { ar: "الجدي", en: "Capricorn" },
  { ar: "الدلو", en: "Aquarius" },
  { ar: "الحوت", en: "Pisces" },
  { ar: "الحمل", en: "Aries" },
  { ar: "الثور", en: "Taurus" },
  { ar: "الجوزاء", en: "Gemini" },
  { ar: "السرطان", en: "Cancer" },
  { ar: "الأسد", en: "Leo" },
  { ar: "العذراء", en: "Virgo" },
  { ar: "الميزان", en: "Libra" },
  { ar: "العقرب", en: "Scorpio" },
  { ar: "القوس", en: "Sagittarius" },
];

const ZODIAC_LIMITS = [19, 18, 20, 19, 20, 20, 22, 22, 22, 22, 21, 21];

export function getZodiacSign(month: number, day: number): ZodiacSign {
  const m = Math.min(12, Math.max(1, Math.trunc(month)));
  return day <= ZODIAC_LIMITS[m - 1] ? ZODIAC_SIGNS[m - 1] : ZODIAC_SIGNS[m % 12];
}
