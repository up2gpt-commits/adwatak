"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";import Breadcrumb from "../../../components/Breadcrumb";import ShareButtons from "../../../components/ShareButtons";import FAQSection from "../../../components/FAQSection";import RelatedTools from "../../../components/RelatedTools";import SEOContent from "../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  { question: "What is gross vs net salary?", answer: "Gross salary is total pay before deductions: basic salary plus allowances. Net salary is what reaches your bank account after social insurance and other lawful deductions. The country rules differ: Saudi Arabia applies GOSI, Egypt applies social insurance plus progressive income tax, and the UAE follows labor and end-of-service rules." },
  { question: "How do I calculate net salary from gross salary?", answer: "Net salary = gross income − social insurance − income tax (where it applies) − other lawful deductions. In Saudi Arabia, GOSI is the main deduction; in Egypt, social insurance and progressive tax apply; in the UAE, labor and end-of-service rules apply. Use the country's rules, not a generic rate." },
  { question: "Is income tax on salary a single rate?", answer: "No. Where income tax applies, it is progressive: each bracket has its own rate, and the effective rate is lower than the top bracket. Saudi salaries are not subject to personal income tax, so this step does not apply there." },
  { question: "What is the difference between basic salary and gross salary?", answer: "Basic salary is the figure used for insurance, pension and end-of-service pay in many systems. Gross salary = basic salary + fixed allowances + incentives. In Saudi Arabia, the basic salary and housing allowance determine the GOSI contributory wage." },
  { question: "Are housing and transport allowances subject to tax?", answer: "In Saudi Arabia and the UAE, personal salaries are not subject to income tax, so allowances are normally paid without income-tax deduction. In Egypt, treatment depends on the allowance and the law. In Saudi Arabia, housing affects the GOSI base; transport does not." },
  { question: "Does the calculator compute monthly or annual net pay?", answer: "The calculator computes the monthly GOSI deduction and monthly net pay from basic salary and housing. Multiply by 12 for a rough annual figure; bonuses and variable pay are not included." },
  { question: "How do I calculate salary with allowances accurately?", answer: "Add basic salary and the allowances that count, then deduct the employee social-insurance share and any applicable tax. Do not start from net pay and add allowances; that reverses the order and creates cumulative errors." },
  { question: "Is retirement salary calculated on all allowances?", answer: "Not necessarily. It depends on how each country's system defines the subject wage. Some allowances are included and some are not, and the effect accumulates over the contribution years. Give the pension institution the details of your salary components for an accurate estimate." },
  { question: "Why does the insurance deduction increase in some months and then stop?", answer: "Because there is a maximum contributory wage, or seasonal limits in some systems. Once the ceiling is reached, the deduction stops or stays fixed, so it does not keep rising with higher salaries." },
];const relatedTools = [  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },  { title: "Compound Interest", icon: "📈", href: "/en/tools/compound-interest" },  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },  { title: "Profit Margin", icon: "📐", href: "/en/tools/profit-margin" },  { title: "EMI Calculator", icon: "🧮", href: "/en/tools/emi-calculator" },  { title: "Mortgage Calculator", icon: "🏠", href: "/en/tools/mortgage-calculator" },];const seoContent = [
  "Net salary = gross income − social insurance − income tax where it applies − any other deductions. The order is the same in every country: establish gross pay (basic salary plus subject allowances), deduct social insurance, apply the income-tax brackets where they exist, then subtract the remaining deductions.",
  "Egypt: the employee social-insurance share is about 11% of the insured wage, and income tax is progressive from 0% to 27.5% with an annual exemption for the first bracket. Health-insurance fees and labor tax on the pension are also deducted. Compare actual net pay, not the advertised figure.",
  "Saudi Arabia: personal salaries are not subject to income tax. GOSI is the main payroll deduction: 9.75% for the Saudi employee and 11.75% for the employer. Full details — contributory wage, the 1,500/45,000 limits, SANED, and end-of-service — are on the Saudi Salary Calculator.",
  "UAE: personal salaries are not subject to income tax. Basic salary remains the basis for end-of-service pay, and allowances are treated according to the employment contract. Net pay is close to gross, though labor fees or fines may apply.",
  "Allowances: basic salary is what insurance, pension and end-of-service pay are calculated on in many systems; gross = basic + fixed allowances + incentives. Do not negotiate only on gross; ask about the basic and the allowances that count.",
  "Retirement salary: it is based on the contribution period and the average subject wage, not the last salary. A high final salary can still produce a lower pension if the contribution years were on a low wage. Check with the pension institution or GOSI for the final figure.",
];

export default function Client() {
  const [gross, setGross] = useState("");
  const [housing, setHousing] = useState("");
  const [result, setResult] = useState<{ gross: number; insurance: number; net: number } | null>(null);

  const calculate = () => {
    const g = parseFloat(gross);
    const h = parseFloat(housing) || 0;
    if (g <= 0) return;
    const insuranceBase = Math.min(Math.max(Math.min(g + h, g + 3000), 1500), 45000);
    const insurance = insuranceBase * 0.0975;
    setResult({ gross: g + h, insurance, net: g + h - insurance });
  };

  const schemaName = "Net Salary Calculator";
  const schemaDesc = `Online Net Salary Calculator - free tool`;
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/en/tools/salary-calculator";
  const breadcrumbItems = [
    { name: "Home", url: "https://adwatak.cloud/en" },
    { name: "Financial Calculators", url: "https://adwatak.cloud/en/category/calculators" },
    { name: "Net Salary Calculator", url: "https://adwatak.cloud/en/tools/salary-calculator" },
  ];
  return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'en', schemaCategory)} />
        <StructuredData data={faqSchema(faqs, faqs.length)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      
      
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
      <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="Net Salary Calculator" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💵 Net Salary Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Calculate your salary after GOSI and deductions</p>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Basic Salary (SAR)</label>
          <input type="number" value={gross} onChange={(e) => setGross(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10,000" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance (SAR) — optional</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="2,500" />
        </div>
        <button onClick={calculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">
          Calculate Net Salary
        </button>
      </div>
      {result && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">GOSI (9.75%)</p>
            <p className="text-xl font-extrabold text-blue-900">{fmt(result.insurance)} <span className="text-xs">SAR</span></p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">
            <p className="text-xs text-green-600 mb-1">Net Salary</p>
            <p className="text-xl font-extrabold text-green-900">{fmt(result.net)} <span className="text-xs">SAR</span></p>
          </div>
          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">
            <p className="text-xs text-red-600 mb-1">Total Deductions</p>
            <p className="text-xl font-extrabold text-red-900">{fmt(result.insurance)} <span className="text-xs">SAR</span></p>
          </div>
        </div>
      )}
      <p className="mt-6 text-sm text-gray-600">For the full Saudi detail — GOSI, SANED, the contributory-wage limits and end-of-service — use the <a className="text-blue-600 underline" href="/en/tools/saudi-salary-calculator">Saudi Salary Calculator</a>.</p>
      <SEOContent content={seoContent} lang="en" />
      <p className="mt-6 text-sm text-gray-600">The detailed Saudi payroll questions — GOSI, SANED, the contributory-wage limits and end-of-service — now live on the <a className="text-blue-600 underline" href="/en/tools/saudi-salary-calculator">Saudi Salary Calculator</a>.</p>
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
    <ShareButtons lang="en" />
    </div>
  );
}
