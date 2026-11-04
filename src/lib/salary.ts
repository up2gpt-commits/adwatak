/**
 * Shared salary rules for the generic salary calculator and the country pages.
 *
 * Saudi source: GOSI FAQ10 (https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ10)
 *   Q6: annuities 18% (9% employee / 9% employer); occupational hazards 2%
 *       employer-only; SANED 1.5% (0.75% employee / 0.75% employer).
 *   Q9: 1,500 SAR annuities floor; 400 SAR hazards floor; 45,000 SAR ceiling.
 *   Q10: contributory wage = basic + housing + monthly commissions.
 * GOSI FAQ11 (https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ11) repeats the
 * rates, floors and ceiling (Q17-Q21).
 *
 * The 3,000 SAR housing cap is the Arabic salary page's calculator convention,
 * not a GOSI text. The registered GOSI wage remains authoritative.
 *
 * UAE source: GPSSA pension 5% employee / 12.5% employer of basic salary for
 * Emiratis; ILOE unemployment insurance AED 5/month under AED 16,000 gross and
 * AED 10/month at or above; no personal income tax on salaries.
 */

export type SalaryCountry = "sa" | "ae";
export type SaudiNationality = "saudi" | "non-saudi";
export type UaeNationality = "emirati" | "non-emirati";

export const SAUDI_RULES = {
  pensionEmployeeRate: 0.09,
  pensionEmployerRate: 0.09,
  sanedEmployeeRate: 0.0075,
  sanedEmployerRate: 0.0075,
  hazardsEmployerRate: 0.02,
  employeeTotalRate: 0.0975,
  employerTotalRate: 0.1175,
  housingCap: 3000,
  contributoryFloor: 1500,
  hazardsFloor: 400,
  contributoryCeiling: 45000,
} as const;

export const UAE_RULES = {
  pensionEmployeeRate: 0.05,
  pensionEmployerRate: 0.125,
  uiThreshold: 16000,
  uiLowFee: 5,
  uiHighFee: 10,
} as const;

export type SalaryResult = {
  country: SalaryCountry;
  currency: "SAR" | "AED";
  gross: number;
  base: number;
  employeePension: number;
  employeeUnemployment: number;
  employeeTotal: number;
  employerPension: number;
  employerOther: number;
  employerUnemployment: number;
  employerTotal: number;
  net: number;
  national: boolean;
};

export function calculateSaudiSalary(input: {
  basic: number;
  housing: number;
  transport?: number;
  nationality: SaudiNationality;
}): SalaryResult {
  const { basic, housing, transport = 0, nationality } = input;
  const isSaudi = nationality === "saudi";
  const gross = basic + housing + transport;
  const housingInBase = Math.min(Math.max(housing, 0), SAUDI_RULES.housingCap);
  const saudiBase = Math.min(
    Math.max(basic + housingInBase, SAUDI_RULES.contributoryFloor),
    SAUDI_RULES.contributoryCeiling
  );
  const hazardsBase = Math.min(
    Math.max(basic + housingInBase, SAUDI_RULES.hazardsFloor),
    SAUDI_RULES.contributoryCeiling
  );
  const employeePension = isSaudi ? saudiBase * SAUDI_RULES.pensionEmployeeRate : 0;
  const employeeUnemployment = isSaudi ? saudiBase * SAUDI_RULES.sanedEmployeeRate : 0;
  const employeeTotal = employeePension + employeeUnemployment;
  const employerPension = isSaudi ? saudiBase * SAUDI_RULES.pensionEmployerRate : 0;
  const employerOther = (isSaudi ? saudiBase : hazardsBase) * SAUDI_RULES.hazardsEmployerRate;
  const employerUnemployment = isSaudi ? saudiBase * SAUDI_RULES.sanedEmployerRate : 0;
  const employerTotal = employerPension + employerOther + employerUnemployment;

  return {
    country: "sa",
    currency: "SAR",
    gross,
    base: isSaudi ? saudiBase : hazardsBase,
    employeePension,
    employeeUnemployment,
    employeeTotal,
    employerPension,
    employerOther,
    employerUnemployment,
    employerTotal,
    net: gross - employeeTotal,
    national: isSaudi,
  };
}

export function calculateUaeSalary(input: {
  basic: number;
  housing: number;
  transport?: number;
  nationality: UaeNationality;
}): SalaryResult {
  const { basic, housing, transport = 0, nationality } = input;
  const isEmirati = nationality === "emirati";
  const gross = basic + housing + transport;
  const employeePension = isEmirati ? basic * UAE_RULES.pensionEmployeeRate : 0;
  const employeeUnemployment = gross >= UAE_RULES.uiThreshold ? UAE_RULES.uiHighFee : UAE_RULES.uiLowFee;
  const employeeTotal = employeePension + employeeUnemployment;
  const employerPension = isEmirati ? basic * UAE_RULES.pensionEmployerRate : 0;

  return {
    country: "ae",
    currency: "AED",
    gross,
    base: basic,
    employeePension,
    employeeUnemployment,
    employeeTotal,
    employerPension,
    employerOther: 0,
    employerUnemployment: 0,
    employerTotal: employerPension,
    net: gross - employeeTotal,
    national: isEmirati,
  };
}
