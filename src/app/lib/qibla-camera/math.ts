/**
 * رياضيات القبلة والاتجاهات — خالٍ من React
 * Qibla Math — Pure functions, no React dependency
 */

import { KAABA_LAT, KAABA_LNG } from "./constants";

/* ── General Math ── */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

export const angleDiff = (a: number, b: number): number => {
  let d = ((a - b + 540) % 360) - 180;
  return d;
};

export const lerpAngle = (a: number, b: number, t: number): number => {
  const d = angleDiff(b, a);
  return (a + d * t + 360) % 360;
};

export const toRad = (deg: number) => (deg * Math.PI) / 180;

/* ── Qibla ── */
export function calcQiblaBearing(lat: number, lng: number): number {
  const latR = toRad(lat),
    lngR = toRad(lng);
  const kLatR = toRad(KAABA_LAT),
    kLngR = toRad(KAABA_LNG);
  const dLng = kLngR - lngR;
  const y = Math.sin(dLng) * Math.cos(kLatR);
  const x =
    Math.cos(latR) * Math.sin(kLatR) -
    Math.sin(latR) * Math.cos(kLatR) * Math.cos(dLng);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}

export function calcDistanceKm(lat: number, lng: number): number {
  const R = 6371;
  const dLat = toRad(KAABA_LAT - lat);
  const dLng = toRad(KAABA_LNG - lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat)) *
      Math.cos(toRad(KAABA_LAT)) *
      Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/* ── Magnetic Declination (WMM simplified ±3°) ── */
export function estimateMagneticDeclination(
  lat: number,
  lng: number,
  date = new Date()
): number {
  const phi = toRad(lat);
  const lam = toRad(lng);
  const base =
    0.3 * Math.sin(lam) * Math.cos(phi) -
    4.2 * Math.sin(phi) +
    6.6 * Math.sin(lam) * Math.sin(phi) -
    1.2 * Math.sin(2 * lam) * Math.cos(phi) +
    0.9 * Math.cos(lam) * Math.sin(2 * phi);
  const yearFrac =
    date.getUTCFullYear() - 2025 + date.getUTCMonth() / 12;
  const sv = 0.08 * Math.sin(lam) + 0.05 * Math.cos(phi);
  return clamp(base + sv * yearFrac, -30, 30);
}

/* ── Confidence ── */
export function computeConfidence(
  readings: number[],
  accuracy?: number
): number {
  if (readings.length < 8) return 0.3;
  let sumDiff = 0;
  for (let i = 1; i < readings.length; i++) {
    sumDiff += Math.abs(angleDiff(readings[i], readings[i - 1]));
  }
  const avgJitter = sumDiff / (readings.length - 1);

  let base =
    avgJitter > 15
      ? 0.25
      : avgJitter < 1.5
        ? 0.95
        : avgJitter < 4
          ? 0.8
          : avgJitter < 8
            ? 0.6
            : 0.45;

  if (accuracy != null && accuracy >= 0) {
    const accQ = clamp(1 - accuracy / 50, 0.1, 1);
    base = base * 0.5 + accQ * 0.5;
  }
  return Math.round(base * 100) / 100;
}
