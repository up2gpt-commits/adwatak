"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
function fmtCurrency(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

// UAE salary deduction rules
const PENSION_RATE = 0.05;     // 5% of basic salary for Emiratis
const UI_LOW_CAP = 16000;      // AED 16,000 threshold for UI tier
const UI_LOW_FEE = 5;          // AED 5/month for salaries < 16,000
const UI_HIGH_FEE = 10;        // AED 10/month for salaries >= 16,000

const faqs = [
  { question: "What deductions apply to UAE salaries?", answer: "For UAE nationals (Emiratis): 5% of basic salary as pension contribution. For non-Emiratis: no mandatory pension deductions from salary. Unemployment Insurance (since 2023): AED 5/month for salaries under AED 16,000, or AED 10/month for salaries of AED 16,000+. There is no personal income tax in the UAE — salaries are completely tax-free for both nationals and expats." },
  { question: "How is net salary calculated in the UAE?", answer: "Net salary = Gross salary (Basic + Housing + Transport) - Pension contribution (Emiratis only) - Unemployment Insurance fee. Example: An Emirati earning AED 20,000 basic + AED 10,000 housing + AED 2,000 transport = AED 32,000 gross. Pension = 20,000 × 5% = AED 1,000. UI = AED 10 (since 32,000 >= 16,000). Net = 32,000 - 1,000 - 10 = AED 30,990." },
  { question: "What is the UAE pension system for Emiratis?", answer: "The UAE pension system (GPSSA) requires Emirati employees to contribute 5% of their basic salary, with employers contributing 12.5% (plus 2.5% for the end-of-service benefit). GCC nationals working in the UAE may also contribute to their respective schemes. The pension provides retirement income after age 49 (with 20+ years of service), disability benefits, and death benefits for dependents." },
  { question: "Is Unemployment Insurance mandatory in the UAE?", answer: "Yes, the UAE Unemployment Insurance scheme (ILOE) has been mandatory since January 2023 for all employees — both Emiratis and expats. The monthly contribution is AED 5 for those earning under AED 16,000/month, and AED 10 for those earning AED 16,000 and above. It provides financial compensation of up to 60% of your average monthly salary for up to 3 months per claim." },
  { question: "Are housing and transportation allowances taxable in the UAE?", answer: "There are zero taxes on all salary components in the UAE — basic salary, housing allowance, transportation allowance, and any other benefits are all completely tax-free. The UAE operates a zero-income-tax system. Housing allowances in the UAE typically range from 20-40% of basic salary depending on the company and role, and they are fully tax-exempt." },
  { question: "How do UAE salaries compare to other Gulf countries?", answer: "UAE salaries are generally competitive with other GCC countries. While Saudi Arabia has GOSI (9.75%) and Saned (1%) deductions for nationals, the UAE has a lower pension contribution rate (5%) for Emiratis and a minimal fixed UI fee. Both countries have zero income tax. The UAE's cost of living is typically higher in Dubai and Abu Dhabi, but salaries often include accommodation allowances to compensate." },
  { question: "What is the minimum wage in the UAE?", answer: "The UAE does not have a federal minimum wage covering all sectors. The Ministry of Human Resources and Emiratisation (MOHRE) sets minimum wage thresholds for certain categories. In the private sector, salaries are determined by the labor contract. However, for employment visa purposes, the minimum salary threshold is typically AED 4,000-8,000 depending on the role. The UAE labor law requires that salaries be paid in AED through the Wages Protection System (WPS)." },
];

const relatedTools = [
  { title: "Saudi Salary Calculator", icon: "🇸🇦", href: "/en/tools/saudi-salary-calculator" },
  { title: "Net Salary Calculator", icon: "💵", href: "/en/tools/salary-calculator" },
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },
];

const seoContent = [
  "The UAE Salary Calculator helps you accurately compute your net take-home pay in the United Arab Emirates. Enter your basic salary, housing allowance, and transportation allowance to instantly calculate your net salary after mandatory deductions — pension contribution for Emiratis and the UAE Unemployment Insurance fee. The calculator supports both UAE nationals (Emiratis) and non-Emirati expatriates with different deduction rules applying automatically.",
  "The UAE has one of the most attractive tax-free salary structures in the world. The main deductions are: mandatory pension contribution of 5% of basic salary for Emirati nationals (under GPSSA), and the Unemployment Insurance (ILOE) scheme at AED 5-10 per month for all employees. Non-Emirati expats do not pay pension contributions. There is zero personal income tax across all seven emirates — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain.",
  "How to use: Enter your basic salary (monthly) in AED, add your housing allowance, and your transportation allowance. Select your nationality — Emirati or Non-Emirati — and click Calculate. The tool instantly shows: gross salary, pension deduction, UI fee, and your final net salary. All calculations are done entirely in your browser with no data uploaded to any server.",
  "Example calculation for an Emirati earning AED 25,000 basic + AED 8,000 housing + AED 1,500 transport: Gross = AED 34,500. Pension = 25,000 × 5% = AED 1,250. UI Fee = AED 10 (since 34,500 >= 16,000). Net = 34,500 - 1,250 - 10 = AED 33,240. For a Non-Emirati earning the same: Net = 34,500 - 10 = AED 34,490 (no pension deduction).",
  "Why use Adwatak's UAE Salary Calculator? It is completely free with no registration required. The tool runs 100% in your browser — your salary data never leaves your device. Perfect for negotiating job offers in Dubai or Abu Dhabi, planning monthly budgets, comparing total compensation packages, or estimating the impact of salary increments. Available in 5 languages: English, Arabic, Turkish, Indonesian, and French.",
];

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isEmirati, setIsEmirati] = useState(true);
  const [result, setResult] = useState<null | { gross: number; pension: number; uiFee: number; net: number; isEmirati: boolean }>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;
    const gross = b + h + t;
    const pension = isEmirati ? b * PENSION_RATE : 0;
    const uiFee = gross >= UI_LOW_CAP ? UI_HIGH_FEE : UI_LOW_FEE;
    const net = gross - pension - uiFee;
    setResult({ gross, pension, uiFee, net, isEmirati });
  };

  const schemaName = "UAE Salary Calculator";
  const schemaDesc = "Free online UAE salary calculator — calculate net pay with pension & unemployment insurance deductions";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/en/tools/uae-salary-calculator";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Financial Calculators", url: "https://adwatak.cloud/en/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("How to use the UAE Salary Calculator", "Free online tool. Works entirely in your browser. No registration needed.", [
      { name: "Enter your salary data", text: "Fill in your basic salary, housing allowance, and transportation allowance in AED" },
      { name: "Select nationality", text: "Choose Emirati or Non-Emirati to apply the correct deduction rules" },
      { name: "Calculate", text: "Click Calculate to see your gross pay, deductions, and net salary" },
      { name: "Review results", text: "See a detailed breakdown of pension and UI deductions versus your take-home pay" },
    ], "less than a minute", "en")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="UAE Salary Calculator" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🇦🇪 UAE Salary Calculator</h1>
      <p className="text-sm text-gray-500 mb-6">Calculate your net salary after pension and unemployment insurance deductions — UAE</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Basic Salary (AED)</label>
          <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="20000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance (AED)</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="8000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Transportation Allowance (AED)</label>
          <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="1500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nationality</label>
          <div className="flex gap-2">
            <button onClick={() => setIsEmirati(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇦🇪 Emirati</button>
            <button onClick={() => setIsEmirati(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 Non-Emirati</button>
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
              <p className="text-xl font-extrabold text-green-900" dir="ltr">AED {fmtCurrency(result.gross)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <p className="text-xs text-blue-600 mb-1">Net Salary (Take-Home)</p>
              <p className="text-xl font-extrabold text-blue-900" dir="ltr">AED {fmtCurrency(result.net)}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Pension Contribution (5%):</span>
              <span className={`font-semibold ${result.isEmirati ? "text-red-600" : "text-green-600"}`} dir="ltr">
                {result.isEmirati ? `- AED ${fmtCurrency(result.pension)}` : "AED 0 (exempt)"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Unemployment Insurance:</span>
              <span className="font-semibold text-red-600" dir="ltr">- AED {fmtCurrency(result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
              <span>Total Deductions:</span>
              <span className="text-red-600" dir="ltr">AED {fmtCurrency(result.pension + result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>Take-Home Rate:</span>
              <span>{result.gross > 0 ? ((result.net / result.gross) * 100).toFixed(1) : "0.0"}%</span>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">All calculations are estimates. Emirati pension: 5% of basic salary (GPSSA). UI fee: AED 5/mo (salary under AED 16,000) or AED 10/mo (AED 16,000+). No personal income tax in the UAE.</p>
    </div>
    <SEOContent content={seoContent} lang="en" />
    <FAQSection faqs={faqs} lang="en" />
    <RelatedTools tools={relatedTools} lang="en" />
    <ShareButtons url="https://adwatak.cloud/en/tools/uae-salary-calculator" title="UAE Salary Calculator" />
  </>);
}
