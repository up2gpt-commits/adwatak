/**
 * Tabular/arithmetic Islamic calendar conversion (Kuwaiti algorithm).
 *
 * This is NOT the official Umm al-Qura calendar. It is a deterministic
 * arithmetic calendar and may differ from Saudi civil dates by a day.
 *
 * All divisions are integer divisions (Math.floor). Both the Arabic and
 * English Hijri converters import these functions so they cannot diverge.
 */

export interface CalendarDate {
  y: number;
  m: number;
  d: number;
}

/** Hijri date -> Julian Day Number. */
function hijriToJdn(y: number, m: number, d: number): number {
  return (
    Math.floor((11 * y + 3) / 30) +
    354 * y +
    30 * m -
    Math.floor((m - 1) / 2) +
    d +
    1948440 -
    385
  );
}

/** Julian Day Number -> Gregorian date. */
function jdnToGregorian(jd: number): CalendarDate {
  const l = jd + 68569;
  const n = Math.floor((4 * l) / 146097);
  const l2 = l - Math.floor((146097 * n + 3) / 4);
  const i = Math.floor((4000 * (l2 + 1)) / 1461001);
  const l3 = l2 - Math.floor((1461 * i) / 4) + 31;
  const j = Math.floor((80 * l3) / 2447);
  const d = l3 - Math.floor((2447 * j) / 80);
  const mm = Math.floor(j / 11);
  return {
    y: 100 * (n - 49) + i + mm,
    m: j + 2 - 12 * mm,
    d,
  };
}

/** Gregorian date -> Julian Day Number. */
function gregorianToJdn(y: number, m: number, d: number): number {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * mm + 2) / 5) +
    365 * yy +
    Math.floor(yy / 4) -
    Math.floor(yy / 100) +
    Math.floor(yy / 400) -
    32045
  );
}

/** Convert a Hijri date to the Gregorian calendar. */
export function toGregorian(y: number, m: number, d: number): CalendarDate {
  return jdnToGregorian(hijriToJdn(y, m, d));
}

/**
 * Convert a Gregorian date to the Hijri calendar.
 *
 * The year is estimated from the mean lunar year and then corrected by
 * comparing against the same Hijri->JDN function used in toGregorian(),
 * which guarantees an exact round trip.
 */
export function toHijri(y: number, m: number, d: number): CalendarDate {
  const jd = gregorianToJdn(y, m, d);
  let hy = Math.floor((jd - 1948440 + 385) / 354.367);
  while (hijriToJdn(hy, 1, 1) > jd) hy -= 1;
  while (hijriToJdn(hy + 1, 1, 1) <= jd) hy += 1;
  let hm = 1;
  while (hm < 12 && hijriToJdn(hy, hm + 1, 1) <= jd) hm += 1;
  const hd = jd - hijriToJdn(hy, hm, 1) + 1;
  return { y: hy, m: hm, d: hd };
}
