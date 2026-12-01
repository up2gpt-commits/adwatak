"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";
import { calculateSaudiSalary, calculateUaeSalary } from "@/lib/salary";

function fmt(n: number) {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

type Country = "sa" | "ae";
type Nationality = "saudi" | "non-saudi" | "emirati" | "non-emirati";

const faqs = [
  { question: "What is gross vs net salary?", answer: "Gross salary is total pay before deductions: basic salary plus allowances. Net salary is what reaches your bank account after deductions. This calculator computes Saudi Arabia and the UAE only: GOSI and SANED for Saudi Arabia, and pension plus unemployment insurance for the UAE. Egypt is not part of the calculator." },
  { question: "Which countries does this calculator compute?", answer: "Saudi Arabia and the UAE only. Choose the country above; Egypt is shown in the explanation as background only and its rules are not applied. For full depth, use the Saudi Salary Calculator or the UAE Salary Calculator." },
  { question: "How does the Saudi option calculate net pay?", answer: "Enter basic salary, housing and transport, then choose Saudi or Non-Saudi. For a Saudi employee: 9.75% of the contributory wage (basic + housing up to SAR 3,000), and net = gross − 9.75%. For a non-Saudi: no social-insurance deduction from salary." },
  { question: "How does the UAE option calculate net pay?", answer: "Enter basic salary, housing and transport, then choose Emirati or Non-Emirati. For an Emirati: 5% of basic salary as pension. For a non-Emirati: no pension. Unemployment insurance is AED 5/month when gross is below AED 16,000, and AED 10/month at AED 16,000 or above. There is no income tax." },
  { question: "What is the difference between basic salary and gross salary?", answer: "Basic salary is the figure used for insurance or pension in the systems above, and gross salary = basic salary + fixed allowances + incentives. Do not negotiate only on gross; ask about the basic salary and the allowances that count." },
  { question: "Are housing and transport allowances included?", answer: "Saudi Arabia: housing is inside the contributory wage up to SAR 3,000, and transport is outside. UAE: both are inside gross pay, while pension is calculated on basic salary only." },
  { question: "Does the calculator compute monthly or annual net pay?", answer: "It computes monthly net pay. Multiply by 12 for a rough annual figure; bonuses and variable pay are not included." },
  { question: "Is retirement salary calculated on all allowances?", answer: "Not necessarily. It depends on how each country defines the subject wage. Some allowances are included and some are not, and the effect accumulates over the contribution years." },
  { question: "Why does the deduction differ by country?", answer: "Because the rules differ: Saudi Arabia applies GOSI and SANED to a defined contributory wage, while the UAE applies a 5% pension to basic salary plus a fixed unemployment-insurance fee. Choose the right country; do not mix the rates." },
];

const relatedTools = [
  { title: "Saudi Salary Calculator", icon: "🇸🇦", href: "/en/tools/saudi-salary-calculator" },
  { title: "UAE Salary Calculator", icon: "🇦🇪", href: "/en/tools/uae-salary-calculator" },
  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },
  { title: "Mortgage Calculator", icon: "🏠", href: "/en/tools/mortgage-calculator" },
];

const seoContent = [
  "This calculator applies the rules of two countries only: Saudi Arabia and the UAE. Choose the country and nationality, then enter basic salary, housing and transport. Egypt is not part of the calculator; it appears in the explanation as background only.",
  "Saudi Arabia: a Saudi employee pays 9.75% of the contributory wage (9% pension + 0.75% SANED). The contributory wage is basic salary + housing up to SAR 3,000, with a SAR 1,500 floor and a SAR 45,000 ceiling. A non-Saudi pays no social-insurance deduction from salary. Full detail is on the Saudi Salary Calculator.",
  "UAE: an Emirati pays 5% of basic salary as pension, and the employer pays 12.5%. All employees pay unemployment insurance of AED 5/month when gross is below AED 16,000, and AED 10/month at AED 16,000 or above. There is no income tax. Full detail is on the UAE Salary Calculator.",
  "Egypt: background only — social insurance is about 11% and income tax is progressive from 0% to 27.5%, but this calculator does not apply Egyptian rules, and there is no Egypt salary tool on the site.",
  "Allowances: basic salary is what insurance or pension is calculated on in the systems above; gross = basic + housing + transport. Do not negotiate only on gross; ask about the basic salary and the allowances that count.",
  "Retirement salary: it is based on the contribution period and average subject wage, not the last salary. Check the official authority for the final figure.",
];

type Result = {
  country: Country;
  currency: "SAR" | "AED";
  gross: number;
  pension: number;
  unemployment: number;
  total: number;
  net: number;
};

export default function Client() {
  const [country, setCountry] = useState<Country>("sa");
  const [nationality, setNationality] = useState<Nationality>("saudi");
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const currencyLabel = country === "sa" ? "SAR" : "AED";

  const chooseCountry = (next: Country) => {
    setCountry(next);
    setNationality(next === "sa" ? "saudi" : "emirati");
    setResult(null);
  };

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;

    const r = country === "sa"
      ? calculateSaudiSalary({ basic: b, housing: h, transport: t, nationality: nationality === "saudi" ? "saudi" : "non-saudi" })
      : calculateUaeSalary({ basic: b, housing: h, transport: t, nationality: nationality === "emirati" ? "emirati" : "non-emirati" });

    setResult({
      country,
      currency: r.currency,
      gross: r.gross,
      pension: r.employeePension,
      unemployment: r.employeeUnemployment,
      total: r.employeeTotal,
      net: r.net,
    });
  };

  const schemaName = "Net Salary Calculator";
  const schemaDesc = "Net salary calculator for Saudi Arabia and the UAE — GOSI/SANED or pension/unemployment insurance";
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/en/tools/salary-calculator";
  const breadcrumbItems = [
    { name: "Home", url: "https://adwatak.cloud/en" },
    { name: "Financial Calculators", url: "https://adwatak.cloud/en/category/calculators" },
    { name: "Net Salary Calculator", url: "https://adwatak.cloud/en/tools/salary-calculator" },
  ];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", schemaCategory)} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="Net Salary Calculator" />

      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💵 Net Salary Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Saudi Arabia and the UAE — GOSI/SANED or pension/unemployment insurance</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Country</label>
            <div className="flex gap-2">
              <button onClick={() => chooseCountry("sa")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (country === "sa" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>🇸🇦 Saudi Arabia</button>
              <button onClick={() => chooseCountry("ae")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (country === "ae" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>🇦🇪 UAE</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nationality</label>
            <div className="flex gap-2">
              {country === "sa" ? (
                <>
                  <button onClick={() => setNationality("saudi")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "saudi" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>Saudi</button>
                  <button onClick={() => setNationality("non-saudi")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "non-saudi" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>Non-Saudi</button>
                </>
              ) : (
                <>
                  <button onClick={() => setNationality("emirati")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "emirati" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>Emirati</button>
                  <button onClick={() => setNationality("non-emirati")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "non-emirati" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>Non-Emirati</button>
                </>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Basic Salary ({currencyLabel})</label>
            <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder={country === "sa" ? "10000" : "20000"} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance ({currencyLabel})</label>
            <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder={country === "sa" ? "2500" : "8000"} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Transport Allowance ({currencyLabel}) — optional</label>
            <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="0" />
          </div>
        </div>

        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Calculate Net Salary</button>
      </div>

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">{result.country === "sa" ? "Pension (9%)" : "Pension (5%)"}</p>
            <p className="text-xl font-extrabold text-blue-900">{fmt(result.pension)} <span className="text-xs">{result.currency}</span></p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">
            <p className="text-xs text-green-600 mb-1">Net Salary</p>
            <p className="text-xl font-extrabold text-green-900">{fmt(result.net)} <span className="text-xs">{result.currency}</span></p>
          </div>
          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">
            <p className="text-xs text-red-600 mb-1">{result.country === "sa" ? "SANED (0.75%)" : "Unemployment insurance"}</p>
            <p className="text-xl font-extrabold text-red-900">{fmt(result.unemployment)} <span className="text-xs">{result.currency}</span></p>
          </div>
        </div>
      )}

      {result && (
        <p className="text-sm text-gray-600 mb-6">
          Gross: <strong>{fmt(result.gross)} {result.currency}</strong> · Total employee deduction: <strong>{fmt(result.total)} {result.currency}</strong> · Deduction rate: <strong>{result.gross > 0 ? ((result.total / result.gross) * 100).toFixed(1) : "0.0"}%</strong>
        </p>
      )}

      <p className="mt-2 text-sm text-gray-600">Full detail: <a className="text-blue-600 underline" href="/en/tools/saudi-salary-calculator">Saudi Salary Calculator</a> or <a className="text-blue-600 underline" href="/en/tools/uae-salary-calculator">UAE Salary Calculator</a>.</p>

      <SEOContent content={seoContent} lang="en" />
      <p className="mt-6 text-sm text-gray-600">The detailed country questions live on the <a className="text-blue-600 underline" href="/en/tools/saudi-salary-calculator">Saudi Salary Calculator</a> and the <a className="text-blue-600 underline" href="/en/tools/uae-salary-calculator">UAE Salary Calculator</a>.</p>
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
