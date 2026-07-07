"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../components/StructuredData";import Breadcrumb from "../../../components/Breadcrumb";import ShareButtons from "../../../components/ShareButtons";import FAQSection from "../../../components/FAQSection";import RelatedTools from "../../../components/RelatedTools";import SEOContent from "../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
function fmtCurrency(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

const GOSI_RATE = 0.0975;
const GOSI_CAP = 45000;
const SANED_RATE = 0.01;
const SANED_CAP = 15000;

const faqs = [
  { question: "What deductions apply to Saudi salaries?", answer: "For Saudi nationals: GOSI (social insurance) at 9.75% of gross salary capped at SAR 45,000/month, plus Saned (unemployment insurance) at 1% capped at SAR 15,000/month. For non-Saudi expats: 2% GOSI for occupational hazards only. There is no personal income tax in Saudi Arabia for salaried employees." },
  { question: "How is net salary calculated in Saudi Arabia?", answer: "Net salary = Gross salary - GOSI contribution - Saned contribution. Example: SAR 15,000 gross for a Saudi national = 15,000 - (15,000 × 9.75% = 1,462.50) - (15,000 × 1% = 150) = SAR 13,387.50 net. Non-Saudis do not pay GOSI or Saned on their salary." },
  { question: "What is the GOSI cap of SAR 45,000?", answer: "The GOSI contribution is calculated on a maximum of SAR 45,000 per month. If your salary is SAR 60,000, your GOSI is based on SAR 45,000 (45,000 × 9.75% = 4,387.50), not the full 60,000. The excess amount is not subject to social insurance deductions. This cap was established under Saudi labor law." },
  { question: "What are the benefits of GOSI contributions?", answer: "GOSI provides: retirement pension at age 60 (male) or 55 (female), disability benefits for total or partial incapacity, death benefits paid to dependents, occupational hazard compensation, and maternity leave allowance (10 weeks). Registration is mandatory for all Saudi employees from their first working day." },
  { question: "Is Saned mandatory for all employees?", answer: "Saned (unemployment insurance) at 1% employee + 1% employer is mandatory for Saudi nationals only. Non-Saudi expats do not contribute to Saned. It provides compensation of up to 60% of your registered salary for up to 12 months if you involuntarily lose your job, provided you meet eligibility criteria." },
  { question: "How do housing and transportation allowances affect deductions?", answer: "Housing allowance is included in the GOSI calculation base (capped at SAR 3,000 for insurance purposes). Transportation allowance is NOT included in GOSI calculations. So if your basic salary is SAR 10,000 + housing SAR 4,000 + transport SAR 800, your GOSI base is 10,000 + 3,000 (capped) = SAR 13,000, giving GOSI of 13,000 × 9.75% = SAR 1,267.50." },
  { question: "Is there income tax on salaries in Saudi Arabia?", answer: "No. There is zero personal income tax on salaries for both Saudi nationals and expats in Saudi Arabia. Non-Saudis who own a business pay 20% corporate tax on business income only. Salaries are completely tax-free. This makes Saudi Arabia one of the most attractive destinations for tax-free income." },
];

const relatedTools = [
  { title: "Net Salary Calculator", icon: "💵", href: "/en/tools/salary-calculator" },
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Zakat Calculator", icon: "🕌", href: "/en/tools/zakat-calculator" },
  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },
];

const seoContent = [
  "The Saudi Salary Calculator helps you quickly calculate your net take-home pay in Saudi Arabia. Simply enter your gross salary, housing allowance, and transportation allowance to see exactly how much reaches your bank account after all statutory deductions — GOSI social insurance and Saned unemployment insurance. The calculator supports both Saudi nationals and non-Saudi expatriates with different deduction rules.",
  "Saudi Arabia has one of the most attractive salary structures in the Gulf region with zero personal income tax. The main deductions are: GOSI (9.75% for Saudi nationals, capped at SAR 45,000/month) providing pension and insurance coverage, and Saned (1% capped at SAR 15,000/month) providing unemployment insurance. For non-Saudi workers, only a 2% occupational hazard contribution applies through the employer.",
  "How to use: Enter your basic salary, add any housing allowance (up to SAR 3,000 is included in GOSI calculations), and your transportation allowance (not subject to deductions). Select your nationality (Saudi or Non-Saudi) and click Calculate. The tool instantly shows: gross pay, GOSI deduction, Saned deduction, and your final net salary in Saudi Riyals.",
  "Example calculation: A Saudi national earning SAR 18,000 basic + SAR 4,000 housing + SAR 1,000 transportation = SAR 23,000 gross. GOSI base = 18,000 + 3,000 (capped housing) = 21,000 × 9.75% = SAR 2,047.50. Saned = 18,000 × 1% = SAR 180 (using basic salary). Net = 23,000 - 2,047.50 - 180 = SAR 20,772.50.",
  "Why use Adwatak's Saudi Salary Calculator? It runs entirely in your browser — no data uploaded, no registration needed. Completely free with real-time calculations. Use it when negotiating a job offer, planning your monthly budget, or estimating the impact of a salary raise. Available in 5 languages: English, Arabic, Turkish, Indonesian, and French.",
];

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isSaudi, setIsSaudi] = useState(true);
  const [result, setResult] = useState<null | { gross: number; gosiBase: number; gosi: number; saned: number; net: number }>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;
    const gross = b + h + t;
    const gosiBase = Math.min(b + Math.min(h, 3000), isSaudi ? GOSI_CAP : 0);
    const gosi = isSaudi ? gosiBase * GOSI_RATE : 0;
    const saned = isSaudi ? Math.min(b, SANED_CAP) * SANED_RATE : 0;
    const net = gross - gosi - saned;
    setResult({ gross, gosiBase, gosi, saned, net });
  };

  const schemaName = "Saudi Salary Calculator";
const schemaDesc = "Free online Saudi salary calculator — calculate net pay with GOSI & Saned deductions";
const schemaCategory = "Finance";
const schemaUrl = "https://adwatak.cloud/en/tools/saudi-salary-calculator";

return (<>
  <StructuredData data={toolSchema(schemaName,schemaDesc,schemaUrl,"en",schemaCategory)} />
  <StructuredData data={breadcrumbSchema([{name:"Home",url:"https://adwatak.cloud/en"},{name:"Financial Calculators",url:"https://adwatak.cloud/en/category/calculators"},{name:schemaName,url:schemaUrl}])} />
  <StructuredData data={faqSchema(faqs.map(f=>({question:f.question,answer:f.answer})))} />
  <StructuredData data={howToSchema("How to use the Saudi Salary Calculator","Free online tool. Works entirely in your browser. No registration needed.",[{name:"Enter your salary data",text:"Fill in your basic salary, housing allowance, and transportation allowance in SAR"},{name:"Select nationality",text:"Choose Saudi or Non-Saudi to apply the correct deduction rules"},{name:"Calculate",text:"Click Calculate to see your gross pay, deductions, and net salary"},{name:"Review results",text:"See a detailed breakdown of GOSI and Saned deductions versus your take-home pay"}],"less than a minute","en")} />
  <StructuredData data={speakableSchema(["h1","h2","main"])} />
  <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="Saudi Salary Calculator" />
  <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
    <h1 className="text-2xl font-extrabold mb-1">🇸🇦 Saudi Salary Calculator</h1>
    <p className="text-sm text-gray-500 mb-6">Calculate your net salary after GOSI and Saned deductions — Saudi Arabia</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Basic Salary (SAR)</label>
        <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="15000" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Housing Allowance (SAR)</label>
        <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="4000" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Transportation Allowance (SAR)</label>
        <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="800" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nationality</label>
        <div className="flex gap-2">
          <button onClick={() => setIsSaudi(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇸🇦 Saudi</button>
          <button onClick={() => setIsSaudi(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 Non-Saudi</button>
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
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">GOSI Base:</span>
            <span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.gosiBase)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">GOSI Deduction (9.75%):</span>
            <span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.gosi)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Saned Deduction (1%):</span>
            <span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.saned)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
            <span>Total Deductions:</span>
            <span className="text-red-600" dir="ltr">SAR {fmtCurrency(result.gosi + result.saned)}</span>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <span>Deduction Rate:</span>
            <span>{result.gross > 0 ? ((result.gosi + result.saned) / result.gross * 100).toFixed(1) : "0.0"}%</span>
          </div>
        </div>
      </div>
    )}
    <p className="text-xs text-gray-400 mt-4 text-center">All calculations are estimates. GOSI rate: 9.75% (capped at SAR 45,000/month). Saned rate: 1% (capped at SAR 15,000/month). No personal income tax in Saudi Arabia.</p>
  </div>
  <SEOContent content={seoContent} lang="en" />
  <FAQSection faqs={faqs} lang="en" />
  <RelatedTools tools={relatedTools} lang="en" />
  <ShareButtons url="https://adwatak.cloud/en/tools/saudi-salary-calculator" title="Saudi Salary Calculator" />
</>);}
