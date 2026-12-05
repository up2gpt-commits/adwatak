import {
  NY_TIME_ZONE,
  PRIMARY_HOUR_NY,
  PRIMARY_MINUTE_NY,
  RETRY_HOUR_NY,
  RETRY_MINUTE_NY,
} from "../config";

export interface NyParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  weekday: string;
}

const nyFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: NY_TIME_ZONE,
  weekday: "short",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function getNyParts(date: Date): NyParts {
  const values: Record<string, string> = {};
  for (const part of nyFormatter.formatToParts(date)) {
    if (part.type !== "literal") values[part.type] = part.value;
  }
  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
    second: Number(values.second),
    weekday: values.weekday || "",
  };
}

export function nyDateKey(date: Date): string {
  const p = getNyParts(date);
  return `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
}

export function nyTimeKey(date: Date): string {
  const p = getNyParts(date);
  return `${pad2(p.hour)}:${pad2(p.minute)}`;
}

const CRON_WINDOW_MINUTES = 15;

export function isPrimaryWindow(date: Date): boolean {
  const p = getNyParts(date);
  return (
    p.hour === PRIMARY_HOUR_NY &&
    p.minute >= PRIMARY_MINUTE_NY &&
    p.minute < PRIMARY_MINUTE_NY + CRON_WINDOW_MINUTES
  );
}

export function isRetryWindow(date: Date): boolean {
  const p = getNyParts(date);
  return (
    p.hour === RETRY_HOUR_NY &&
    p.minute >= RETRY_MINUTE_NY &&
    p.minute < RETRY_MINUTE_NY + CRON_WINDOW_MINUTES
  );
}

/**
 * Converts a wall-clock time in America/New_York to a UTC Date without a
 * timezone library. The offset is discovered from Intl itself, so DST is
 * handled for both EST and EDT.
 */
export function zonedTimeToUtc(
  dateKey: string,
  hour: number,
  minute: number
): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  const targetWallUtc = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  let guess = targetWallUtc;

  for (let i = 0; i < 4; i += 1) {
    const p = getNyParts(new Date(guess));
    const wallAtGuessUtc = Date.UTC(
      p.year,
      p.month - 1,
      p.day,
      p.hour,
      p.minute,
      p.second,
      0
    );
    const offset = wallAtGuessUtc - guess;
    const next = targetWallUtc - offset;
    if (next === guess) break;
    guess = next;
  }

  return new Date(guess);
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [year, month, day] = dateKey.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days, 12, 0, 0, 0));
  return next.toISOString().slice(0, 10);
}

export function weekdayFromDateKey(dateKey: string): number {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0)).getUTCDay();
}

export function isValidDateKey(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, 12, 0, 0, 0));
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export function isWeekday(dateKey: string): boolean {
  const day = weekdayFromDateKey(dateKey);
  return day >= 1 && day <= 5;
}

export function isStaleReport(reportDate: string, now: Date): boolean {
  return reportDate !== nyDateKey(now);
}

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}
