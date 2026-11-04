"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../components/StructuredData";import Breadcrumb from "../../../components/Breadcrumb";import ShareButtons from "../../../components/ShareButtons";import FAQSection from "../../../components/FAQSection";import RelatedTools from "../../../components/RelatedTools";import SEOContent from "../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  { question: "What is gross vs net salary?", answer: "Gross salary is total pay before deductions: basic salary plus allowances. Net salary is what reaches your bank account after social insurance and other lawful deductions. In Saudi Arabia, a Saudi employee's GOSI share is 9.75% of the insurance base (basic salary plus housing, with housing capped at 3,000 SAR); residents pay no GOSI. In Egypt and the UAE, deductions follow the local insurance, labor, and tax rules." },
  { question: "How is social insurance deducted in Saudi Arabia?", answer: "For Saudi private-sector employees, the employee pays 9.75% of the insurance base, which is basic salary plus housing allowance (housing capped at 3,000 SAR). The employer pays 11.75%. Residents are not subject to social insurance." },
  { question: "Does housing allowance count toward social insurance?", answer: "Yes, housing allowance is included in the insurance base, capped at 3,000 SAR per month. Example: basic salary 7,000 + housing 4,000 = insurance base 10,000 (7,000 + 3,000). The 1,000 above the cap is not included." },
  { question: "What is the maximum allowed salary deduction?", answer: "Under Saudi Central Bank rules: 33% for government employees for credit obligations, 45% for private-sector employees, and 60% for a real-estate fund loan. Total installments should not exceed 40%." },
  { question: "How do I calculate my net salary as a resident in Saudi Arabia?", answer: "Residents do not pay social insurance. Possible deductions: residency fee (800 SAR/year), medical insurance required from the employer, and dependent fees if any. Net salary is approximately gross minus these fees." },
  { question: "Does social insurance include transport allowance?", answer: "No. Transport allowance is not included in the social insurance base in Saudi Arabia. Insurance is calculated on basic salary plus housing allowance only, with housing capped at 3,000 SAR." },
  { question: "When is an employee entitled to social insurance in Saudi Arabia?", answer: "All Saudi employees in the private and public sectors are entitled to social insurance from the first day of work. The employer must register the employee with the General Organization for Social Insurance (GOSI) within 30 days of hiring." },
  { question: "What are the benefits of social insurance for the employee?", answer: "A retirement pension at age 60 for men or 55 for women, compensation for total or partial disability, death compensation paid to beneficiaries, compensation for unfair dismissal (SANED), and maternity leave of 10 weeks. Registration is mandatory for Saudi employees." },
  { question: "Can I calculate net salary manually?", answer: "Yes: net salary = gross − (9.75% of the insurance base). Example: salary 10,000 + housing 2,000 = insurance base 12,000. Insurance = 12,000 × 9.75% = 1,170 SAR. Net = 10,000 + 2,000 − 1,170 = 10,830 SAR. The same method applies if the housing allowance is above 3,000: only 3,000 enters the base." },
  { question: "What is income tax in Saudi Arabia for individuals?", answer: "There is currently no income tax on Saudi individuals. Non-Gulf residents pay 20% income tax only on income from carrying on a commercial activity inside the Kingdom; salaries are not included. Salaries are exempt from income tax for everyone." },
  { question: "What is the minimum and maximum contributory wage?", answer: "GOSI's contributory wage has a minimum of 1,500 SAR for the Annuities branch and a maximum of 45,000 SAR; the Occupational Hazards branch has a 400 SAR minimum. This calculator applies the 1,500 SAR minimum and 45,000 SAR maximum to the employee's GOSI base." },
  { question: "Does a promotion or raise affect social insurance?", answer: "Yes. Any increase in basic salary or housing allowance increases the insurance amount. The contribution is updated automatically after a promotion. Your net salary may not rise by the full percentage of the raise because the insurance deduction also rises." },
  { question: "Are housing and transport allowances subject to tax?", answer: "In Saudi Arabia and the UAE, personal salaries are not subject to income tax, so housing and transport allowances are normally paid without income-tax deduction. In Saudi Arabia, housing allowance is included in the wage used for end-of-service pay. In Egypt, income from work is taxed by brackets; some allowances are exempt under conditions, and others are taxable." },
  { question: "Does the calculator compute monthly or annual net pay?", answer: "The calculator computes the monthly GOSI deduction and monthly net pay from gross salary and housing allowance. Multiply by 12 for a rough annual figure; bonuses and variable pay are not included." },
  { question: "Is retirement salary calculated on all allowances?", answer: "Not necessarily. It depends on how each country's system defines the subject wage. Some allowances are included and some are not, and the effect accumulates over the contribution years. Give the pension institution the details of your salary components for an accurate estimate." },
  { question: "Why does the insurance deduction increase in some months and then stop?", answer: "Because there is a maximum contribution limit, or seasonal limits in some systems. Once the ceiling is reached, the deduction stops or stays fixed, so deductions do not keep rising with higher salaries." },
];const relatedTools = [  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },  { title: "Compound Interest", icon: "📈", href: "/en/tools/compound-interest" },  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },  { title: "Profit Margin", icon: "📐", href: "/en/tools/profit-margin" },  { title: "EMI Calculator", icon: "🧮", href: "/en/tools/emi-calculator" },  { title: "Mortgage Calculator", icon: "🏠", href: "/en/tools/mortgage-calculator" },];const seoContent = [
  "Our net salary calculator estimates the GOSI deduction and net pay from gross salary and housing allowance. It follows the Saudi employee contribution rules explained below and does not calculate Egyptian or UAE payroll taxes.",
  "For Saudi employees, net pay is gross pay minus the GOSI share. The insurance base is basic salary plus housing allowance, with housing capped at 3,000 SAR. The employee share is 9.75%; the employer pays 11.75%.",
  "Example: gross salary 10,000 SAR + housing allowance 4,000 SAR. The housing allowance is capped at 3,000 SAR for GOSI, so the insurance base is 13,000 SAR. GOSI = 13,000 × 9.75% = 1,267.50 SAR. Net = 14,000 − 1,267.50 = 12,732.50 SAR.",
  "Residents in Saudi Arabia do not pay GOSI. Their possible deductions include the residency fee, medical insurance required by the employer, and dependent fees if any.",
  "Egyptian salaries follow a different system: the employee insurance share is about 11% of the insured wage, and income tax is progressive from 0% to 27.5%. UAE salaries are not subject to personal income tax; end-of-service pay and labor fees follow UAE rules.",
  "Use the calculator to estimate monthly GOSI and net pay, then compare offers using the same country's rules. A higher gross offer can produce a lower net if the housing split is different.",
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
      {/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("How to use this tool", "Free online tool. Works directly in your browser. No registration required.", [{name:"Open the tool",text:"Navigate to this tool page on Adwatak"},{name:"Enter your data",text:"Fill in the required fields"},{name:"Get results",text:"Click the calculate or generate button"},{name:"Use or share",text:"Copy, download, or share the results"}],"less than a minute","en")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
      <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="Net Salary Calculator" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💵 Net Salary Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Calculate your salary after GOSI and deductions</p>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gross Salary (SAR)</label>
          <input type="number" value={gross} onChange={(e) => setGross(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10,000" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance (SAR) — optional</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="2,000" />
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
      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
    <ShareButtons lang="en" />
    </div>
  );
}
