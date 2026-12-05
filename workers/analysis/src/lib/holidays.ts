import { PRIMARY_HOUR_NY, PRIMARY_MINUTE_NY } from "../config";
import {
  addDaysToDateKey,
  getNyParts,
  isWeekday,
  nyDateKey,
  zonedTimeToUtc,
} from "./time";

/**
 * Full-day NYSE closures for 2026–2027.
 * Early-close days are intentionally not included: the report runs at 10:30
 * New York, which is before every early close.
 */
export const NYSE_HOLIDAYS = new Set<string>([
  "2026-01-01",
  "2026-01-19",
  "2026-02-16",
  "2026-04-03",
  "2026-05-25",
  "2026-06-19",
  "2026-07-03",
  "2026-09-07",
  "2026-11-26",
  "2026-12-25",
  "2027-01-01",
  "2027-01-18",
  "2027-02-15",
  "2027-03-26",
  "2027-05-31",
  "2027-06-18",
  "2027-07-05",
  "2027-09-06",
  "2027-11-25",
  "2027-12-24",
  "2027-12-31",
]);

/**
 * COMEX metals full-day closures mirror the NYSE calendar for the dates that
 * matter to this daily report. Keeping a separate set makes the market
 * explicit and allows a COMEX-specific date to be added without touching NYSE.
 */
export const COMEX_HOLIDAYS = new Set<string>([...NYSE_HOLIDAYS]);

export function isNyseHoliday(dateKey: string): boolean {
  return NYSE_HOLIDAYS.has(dateKey);
}

export function isComexHoliday(dateKey: string): boolean {
  return COMEX_HOLIDAYS.has(dateKey);
}

export function isNyseTradingDay(dateKey: string): boolean {
  return isWeekday(dateKey) && !isNyseHoliday(dateKey);
}

export function isComexTradingDay(dateKey: string): boolean {
  return isWeekday(dateKey) && !isComexHoliday(dateKey);
}

export function nextComexTradingDayKey(dateKey: string): string {
  let cursor = dateKey;
  for (let i = 0; i < 14; i += 1) {
    cursor = addDaysToDateKey(cursor, 1);
    if (isComexTradingDay(cursor)) return cursor;
  }
  throw new Error(`Could not find the next COMEX trading day after ${dateKey}`);
}

/**
 * The next expected publication after a report date.
 * Always 10:30 America/New_York, converted to UTC with DST awareness.
 */
export function nextExpectedAt(reportDate: string): string {
  const next = nextComexTradingDayKey(reportDate);
  return zonedTimeToUtc(next, PRIMARY_HOUR_NY, PRIMARY_MINUTE_NY).toISOString();
}

/**
 * Used by the admin status endpoint: today at 10:30 NY if it is still ahead,
 * otherwise the next COMEX trading day.
 */
export function nextReportAt(now: Date): string {
  const today = nyDateKey(now);
  const p = getNyParts(now);
  const beforeCutoff =
    p.hour < PRIMARY_HOUR_NY ||
    (p.hour === PRIMARY_HOUR_NY && p.minute < PRIMARY_MINUTE_NY);

  if (beforeCutoff && isComexTradingDay(today)) {
    return zonedTimeToUtc(
      today,
      PRIMARY_HOUR_NY,
      PRIMARY_MINUTE_NY
    ).toISOString();
  }

  return nextExpectedAt(today);
}
