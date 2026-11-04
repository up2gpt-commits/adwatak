"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

function fmtCurrency(n: number) {
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

const PENSION_RATE = 0.09;
const SANED_RATE = 0.0075;
const HAZARDS_RATE = 0.02;
const GOSI_FLOOR = 1500;
const HAZARDS_FLOOR = 400;
const GOSI_CAP = 45000;
const HOUSING_CAP = 3000;

const faqs = [
  { question: "What is the GOSI employee deduction in Saudi Arabia?", answer: "9.75% of the contributory wage: 9% for the pension branch and 0.75% for SANED. The employer pays 11.75% (9% pension + 2% occupational hazards + 0.75% SANED). SANED is already inside the 9.75%, so it is not added again." },
  { question: "What is the employer GOSI contribution for a Saudi employee?", answer: "11.75% of the contributory wage: 9% pension, 2% occupational hazards, and 0.75% SANED. It is not deducted from the employee's salary; it is an employer cost on top of the wage." },
  { question: "What is the contributory wage for GOSI?", answer: "Basic salary + housing allowance. Transport, phone, bonuses and non-monthly commissions are outside the base. The calculator applies a SAR 3,000 housing cap; your GOSI contributory-wage certificate is the final reference." },
  { question: "What are the minimum and maximum contributory wages?", answer: "The pension branch has a SAR 1,500 minimum and a SAR 45,000 maximum. The occupational-hazards branch has a SAR 400 minimum for workers not covered by the pension branch. The calculator raises the base to 1,500 and caps it at 45,000." },
  { question: "Do non-Saudis pay social insurance in Saudi Arabia?", answer: "No social-insurance amount is deducted from a non-Saudi salary; they are not covered by the pension branch or SANED. The employer pays 2% occupational hazards for the non-Saudi worker, and it is not deducted from the salary. Health insurance and residency fees follow the contract and are not GOSI." },
  { question: "What is SANED and who pays it?", answer: "SANED is unemployment insurance for Saudis only. Its rate is 1.5% of the contributory wage: 0.75% from the employee and 0.75% from the employer. It provides a monthly income under the scheme's eligibility and compensation conditions; non-Saudis are not covered." },
  { question: "How is net salary calculated in Saudi Arabia?", answer: "Net = gross − the employee share of 9.75% of the contributory wage. Example: basic 10,000 + housing 2,500 + transport 800 = 13,300; contributory wage 12,500; deduction 1,218.75; net 12,081.25." },
  { question: "Does housing allowance count toward GOSI?", answer: "Yes, housing is part of the contributory wage, and the calculator counts it up to SAR 3,000 per month. Any amount above that cap does not increase the contribution base." },
  { question: "Does transport allowance count toward GOSI?", answer: "No. Transport allowance is outside the contributory wage. The base is basic salary + housing only, with housing capped at SAR 3,000." },
  { question: "What happens when the salary exceeds SAR 45,000?", answer: "Contributions are calculated on a maximum of SAR 45,000; the excess is not subject to contribution. Example: basic 45,000 + housing 10,000 = gross 55,000; contributory wage 45,000; employee deduction 4,387.50; net 50,612.50." },
  { question: "What happens when the wage is below SAR 1,500?", answer: "The pension-branch minimum is SAR 1,500, so the calculator raises the base to 1,500. Check GOSI because the treatment can vary by case, but the calculator shows the contribution on the minimum." },
  { question: "How is end-of-service pay calculated?", answer: "It is not GOSI; it is calculated under the Saudi Labor Law: half a month's wage for each of the first five years and a full month's wage for each later year, based on the last wage. Resignation may reduce the entitlement by length of service. Example: wage 10,000 and seven years = 45,000 before resignation rules." },
  { question: "Is there income tax on salaries in Saudi Arabia?", answer: "No personal income tax is imposed on salaries in Saudi Arabia, for citizens or residents. Taxes apply to certain business activities and profits, but they are not a payroll deduction; check ZATCA for business cases." },
  { question: "Does a promotion or raise affect GOSI?", answer: "Yes. Any increase in basic salary or housing allowance raises the contributory wage, so both the employee and employer shares rise. Your net pay may not increase by the full percentage of the raise because the deduction rises with it." },
  { question: "When does an employee's GOSI coverage start?", answer: "It starts from the first day of work for a Saudi employee, and the employer must register the employee with GOSI. Check your contributory-wage certificate and registration status if the contribution does not appear." },
  { question: "What benefits does GOSI provide?", answer: "The pension branch provides the retirement pension and disability and death benefits; the occupational-hazards branch compensates work injuries; SANED provides income during unemployment. The official schemes set out the conditions and durations." },
  { question: "Can I calculate net salary manually?", answer: "Yes: add basic + housing (capped at 3,000), apply 9.75% for the employee, then subtract from gross. Example: 10,000 + 2,500 = 12,500; 12,500 × 9.75% = 1,218.75; net = 13,300 − 1,218.75 = 12,081.25." },
  { question: "What is the maximum allowed salary deduction?", answer: "Under Saudi Central Bank rules as stated on the Arabic salary page: 33% for government employees for credit obligations, 45% for private-sector employees, and 60% for a real-estate fund loan; total installments should not exceed 40%. These are credit rules, not GOSI." },
];

const relatedTools = [
  { title: "Net Salary Calculator", icon: "💵", href: "/en/tools/salary-calculator" },
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },
];

const seoContent = [
  "The Saudi Salary Calculator works out net pay after the employee's GOSI and SANED share. It uses a contributory wage of basic salary + housing up to SAR 3,000, applies a SAR 1,500 floor and a SAR 45,000 ceiling, and shows the employer share separately. Results are estimates; your GOSI contributory-wage certificate is the final reference.",
];

type Result = {
  gross: number;
  gosiBase: number;
  pension: number;
  saned: number;
  employeeTotal: number;
  employerPension: number;
  employerHazards: number;
  employerSaned: number;
  employerTotal: number;
  net: number;
  isSaudi: boolean;
};

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isSaudi, setIsSaudi] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;

    const gross = b + h + t;
    const housingInBase = Math.min(h, HOUSING_CAP);
    const saudiBase = Math.min(Math.max(b + housingInBase, GOSI_FLOOR), GOSI_CAP);
    const hazardsBase = Math.min(Math.max(b + housingInBase, HAZARDS_FLOOR), GOSI_CAP);
    const pension = isSaudi ? saudiBase * PENSION_RATE : 0;
    const saned = isSaudi ? saudiBase * SANED_RATE : 0;
    const employeeTotal = pension + saned;
    const employerPension = isSaudi ? saudiBase * PENSION_RATE : 0;
    const employerHazards = (isSaudi ? saudiBase : hazardsBase) * HAZARDS_RATE;
    const employerSaned = isSaudi ? saudiBase * SANED_RATE : 0;
    const employerTotal = employerPension + employerHazards + employerSaned;
    const net = gross - employeeTotal;

    setResult({
      gross,
      gosiBase: isSaudi ? saudiBase : hazardsBase,
      pension,
      saned,
      employeeTotal,
      employerPension,
      employerHazards,
      employerSaned,
      employerTotal,
      net,
      isSaudi,
    });
  };

  const schemaName = "Saudi Salary Calculator";
  const schemaDesc = "Saudi net salary calculator with GOSI and SANED";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/en/tools/saudi-salary-calculator";

  return (
    <>
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", schemaCategory)} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Financial Calculators", url: "https://adwatak.cloud/en/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
      <StructuredData data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />
      <StructuredData data={howToSchema("How to use the Saudi Salary Calculator", "Free online tool. Works entirely in your browser. No registration needed.", [{ name: "Enter your salary data", text: "Fill in basic salary, housing allowance, and transport allowance in SAR" }, { name: "Select nationality", text: "Choose Saudi or Non-Saudi to apply the correct deduction rules" }, { name: "Calculate", text: "Click Calculate to see gross pay, deductions, and net salary" }, { name: "Review results", text: "See the employee and employer GOSI/SANED breakdown" }], "less than a minute", "en")} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="Saudi Salary Calculator" />

      <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🇸🇦 Saudi Salary Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Calculate net salary after GOSI and SANED deductions — Saudi Arabia</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Basic Salary (SAR)</label>
            <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="10000" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance (SAR)</label>
            <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="2500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Transport Allowance (SAR)</label>
            <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nationality</label>
            <div className="flex gap-2">
              <button onClick={() => setIsSaudi(true)} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]")}>🇸🇦 Saudi</button>
              <button onClick={() => setIsSaudi(false)} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (!isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]")}>🌍 Non-Saudi</button>
            </div>
          </div>
        </div>

        <button onClick={calculate} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 Calculate Net Salary</button>

        {result && (
          <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
            <h2 className="text-lg font-bold mb-4">📊 Salary Breakdown</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
                <p className="text-xs text-green-600 mb-1">Gross Salary</p>
                <p className="text-xl font-extrabold text-green-900" dir="ltr">SAR {fmtCurrency(result.gross)}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
                <p className="text-xs text-blue-600 mb-1">Net Salary (Take-Home)</p>
                <p className="text-xl font-extrabold text-blue-900" dir="ltr">SAR {fmtCurrency(result.net)}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-600">Contributory wage:</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.gosiBase)}</span></div>
              {result.isSaudi ? (
                <>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employee — pension (9%):</span><span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.pension)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employee — SANED (0.75%):</span><span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.saned)}</span></div>
                  <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2"><span>Total employee deduction (9.75%):</span><span className="text-red-600" dir="ltr">SAR {fmtCurrency(result.employeeTotal)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employer — pension (9%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerPension)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employer — occupational hazards (2%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerHazards)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employer — SANED (0.75%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerSaned)}</span></div>
                  <div className="flex justify-between text-sm font-bold"><span>Total employer share (11.75%):</span><span dir="ltr">SAR {fmtCurrency(result.employerTotal)}</span></div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employee — GOSI:</span><span className="font-semibold text-green-600" dir="ltr">SAR 0.00</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employer — occupational hazards (2%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerHazards)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Employer — pension / SANED:</span><span className="font-semibold" dir="ltr">SAR 0.00</span></div>
                </>
              )}
              <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2"><span>Employee deduction rate:</span><span>{result.gross > 0 ? ((result.employeeTotal / result.gross) * 100).toFixed(1) : "0.0"}%</span></div>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4 text-center">All calculations are estimates. Employee share: 9.75% (9% pension + 0.75% SANED). Employer share: 11.75% (9% pension + 2% occupational hazards + 0.75% SANED). Contributory wage: basic + housing up to SAR 3,000, floor 1,500, cap 45,000. No personal income tax on salaries.</p>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <p className="mt-6 text-sm text-gray-600">Official sources: <a className="text-blue-600 underline" href="https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ10" target="_blank" rel="noopener noreferrer">GOSI FAQ10</a> · <a className="text-blue-600 underline" href="https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ11" target="_blank" rel="noopener noreferrer">GOSI FAQ11</a></p>
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons url="https://adwatak.cloud/en/tools/saudi-salary-calculator" title="Saudi Salary Calculator" />
    </>
  );
}
