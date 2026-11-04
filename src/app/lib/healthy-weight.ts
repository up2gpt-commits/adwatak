/** Healthy weight band for a height, using the same 18.5–24.9 BMI range documented by the ideal-weight tool. */
export function healthyWeightRange(heightCm: number): { min: number; max: number } | null {
  if (!Number.isFinite(heightCm) || heightCm <= 0) return null;
  const m = heightCm / 100;
  return { min: 18.5 * m * m, max: 24.9 * m * m };
}

export const KG_TO_LB = 2.2046226218;
