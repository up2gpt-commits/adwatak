export interface CompoundInterestInput {
  principal: number;
  monthlyContribution?: number;
  annualRatePercent: number;
  years: number;
  compoundsPerYear?: number;
}

export interface CompoundInterestResult {
  total: number;
  invested: number;
  interest: number;
}

/**
 * Compound interest with optional monthly contributions.
 * Principal compounds at compoundsPerYear; monthly contributions compound monthly.
 */
export function calculateCompoundInterest({
  principal,
  monthlyContribution = 0,
  annualRatePercent,
  years,
  compoundsPerYear = 1,
}: CompoundInterestInput): CompoundInterestResult | null {
  const p = principal || 0;
  const m = monthlyContribution || 0;
  const r = annualRatePercent / 100;
  const t = years;
  const n = compoundsPerYear;

  if (t <= 0 || r <= 0 || n <= 0) return null;

  const principalFuture = p * Math.pow(1 + r / n, n * t);
  const monthlyRate = r / 12;
  const months = t * 12;
  const contributionsFuture =
    m > 0 ? m * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) : 0;

  const total = principalFuture + contributionsFuture;
  const invested = p + m * months;

  return { total, invested, interest: total - invested };
}
