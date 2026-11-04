export interface AmortizationRow {
  year: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
}

export interface AmortizationResult {
  monthly: number;
  total: number;
  totalInterest: number;
  schedule: AmortizationRow[];
}

/**
 * Fixed-rate, equal-payment amortization. Annual rows are produced for display.
 * The monthly payment formula is the standard annuity formula used by the
 * mortgage and EMI calculators.
 */
export function calculateAmortization(
  principal: number,
  annualRatePercent: number,
  years: number
): AmortizationResult | null {
  if (!(principal > 0) || !(annualRatePercent > 0) || !(years > 0)) return null;

  const monthlyRate = annualRatePercent / 100 / 12;
  const months = Math.round(years * 12);
  if (months <= 0) return null;

  const monthly =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  const total = monthly * months;
  const totalInterest = total - principal;

  const schedule: AmortizationRow[] = [];
  let balance = principal;
  let yearlyPrincipal = 0;
  let yearlyInterest = 0;
  let yearlyPayment = 0;

  for (let i = 1; i <= months; i++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = monthly - interestPayment;
    balance -= principalPayment;
    yearlyPrincipal += principalPayment;
    yearlyInterest += interestPayment;
    yearlyPayment += monthly;

    if (i % 12 === 0 || i === months) {
      schedule.push({
        year: Math.ceil(i / 12),
        payment: yearlyPayment,
        principal: yearlyPrincipal,
        interest: yearlyInterest,
        balance: Math.max(0, balance),
      });
      yearlyPrincipal = 0;
      yearlyInterest = 0;
      yearlyPayment = 0;
    }
  }

  return { monthly, total, totalInterest, schedule };
}
