"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import { calculateSaudiSalary, calculateUaeSalary } from "@/lib/salary";

function fmt(n: number) {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

type Country = "sa" | "ae";
type Nationality = "saudi" | "non-saudi" | "emirati" | "non-emirati";

const faqs = [
  { question: "ما الفرق بين الراتب الإجمالي والصافي؟", answer: "الراتب الإجمالي هو الأساسي + جميع البدلات (سكن، نقل، غلاء معيشة). الصافي هو المبلغ الذي يصل بعد الخصومات. هذه الحاسبة تحسب السعودية والإمارات فقط: GOSI وساند للسعودية، والتقاعد وتأمين البطالة للإمارات. مصر ليست ضمن الحاسبة." },
  { question: "أي الدول تحسبها الحاسبة؟", answer: "السعودية والإمارات فقط. اختر البلد من الأعلى؛ مصر معروضة في الشرح للسياق فقط ولا تُطبق قواعدها. للتفاصيل الكاملة استخدم حاسبة الراتب السعودي أو الإماراتي." },
  { question: "كيف أحسب صافي الراتب في الخيار السعودي؟", answer: "أدخل الأساسي وبدل السكن وبدل النقل، واختر سعودي أو غير سعودي. للسعودي: 9.75% من الأجر الخاضع (الأساسي + السكن بحد 3,000)، والصافي = الإجمالي − 9.75%. لغير السعودي: لا خصم تأمينات من الراتب." },
  { question: "كيف أحسب صافي الراتب في الخيار الإماراتي؟", answer: "أدخل الأساسي وبدل السكن وبدل النقل، واختر مواطن أو غير مواطن. للمواطن: 5% من الأساسي تقاعد. لغير المواطن: لا تقاعد. تأمين البطالة 5 دراهم شهريًا إذا كان الإجمالي أقل من 16,000، و10 دراهم إذا كان 16,000 فأكثر. لا ضريبة دخل." },
  { question: "ما الفرق بين الراتب الأساسي وإجمالي الراتب؟", answer: "الأساسي هو الرقم الذي تُحسب عليه التأمينات أو التقاعد في الأنظمة أعلاه، والإجمالي = الأساسي + البدلات الثابتة + الحوافز. لا تتفاوض على الإجمالي فقط؛ اسأل عن الأساسي وعن البدلات الخاضعة." },
  { question: "هل بدل السكن والمواصلات داخل الحساب؟", answer: "في السعودية: السكن داخل الأجر الخاضع بحد 3,000، والنقل خارج. في الإمارات: الاثنان داخل الإجمالي، والتقاعد على الأساسي فقط." },
  { question: "هل الحاسبة شهرية أم سنوية؟", answer: "شهرية؛ اضرب الناتج في 12 لتقدير سنوي. المكافآت والبدلات المتغيرة غير مشمولة." },
  { question: "هل يُحسب الراتب التقاعدي على كل البدلات؟", answer: "ليس بالضرورة؛ يعتمد على تعريف الأجر الخاضع في نظام كل بلد. بعض البدلات تدخل وبعضها لا، والأثر يتراكم على مدى سنوات الاشتراك." },
  { question: "لماذا يختلف الخصم من بلد لآخر؟", answer: "لأن القواعد مختلفة: السعودية GOSI وساند على أجر خاضع محدد، والإمارات تقاعد 5% على الأساسي وتأمين بطالة ثابت. اختر البلد الصحيح؛ لا تخلط النسب." },
];

const relatedTools = [
  { title: "حاسبة الراتب السعودي", icon: "🇸🇦", href: "/tools/saudi-salary-calculator" },
  { title: "حاسبة الراتب الإماراتي", icon: "🇦🇪", href: "/tools/uae-salary-calculator" },
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator" },
  { title: "حاسبة الضريبة المضافة", icon: "🏛️", href: "/tools/vat-calculator" },
  { title: "محول العملات", icon: "💱", href: "/tools/currency-converter" },
  { title: "حاسبة القرض العقاري", icon: "🏠", href: "/tools/mortgage-calculator" },
];

const seoContent = [
  "هذه الحاسبة تحسب قواعد بلدين فقط: السعودية والإمارات. اختر البلد والجنسية، وأدخل الأساسي وبدل السكن وبدل النقل. مصر ليست ضمن الحاسبة؛ تظهر في الشرح للسياق فقط.",
  "السعودية: للموظف السعودي 9.75% من الأجر الخاضع (9% معاشات + 0.75% ساند)، والأجر الخاضع = الأساسي + السكن بحد 3,000، وحد أدنى 1,500 وأقصى 45,000. غير السعودي لا يخصم من راتبه. التفاصيل في حاسبة الراتب السعودي.",
  "الإمارات: المواطن يدفع 5% من الراتب الأساسي تقاعدًا، وصاحب العمل 12.5%. جميع الموظفين يدفعون تأمين بطالة 5 دراهم شهريًا إذا كان الإجمالي أقل من 16,000، و10 دراهم إذا كان 16,000 فأكثر. لا ضريبة دخل. التفاصيل في حاسبة الراتب الإماراتي.",
  "مصر: للسياق فقط — التأمينات نحو 11% وضريبة تصاعدية 0–27.5%، لكن الحاسبة لا تطبق هذه القواعد ولا توجد أداة مصرية على الموقع.",
  "البدلات: الأساسي هو ما تُحسب عليه التأمينات أو التقاعد في الأنظمة أعلاه، والإجمالي = الأساسي + السكن + النقل. لا تتفاوض على الإجمالي فقط؛ اسأل عن الأساسي وعن البدلات الخاضعة.",
  "الراتب التقاعدي: يُحسب على مدة الاشتراك ومتوسط الأجر الخاضع، لا على آخر راتب. راجع الجهة الرسمية للحساب النهائي.",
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

  const currencyLabel = country === "sa" ? "ريال" : "درهم";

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

  const schemaName = "حاسبة الراتب الصافي";
  const schemaDesc = "حاسبة صافي الراتب للسعودية والإمارات — GOSI وساند أو تقاعد وتأمين بطالة";
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/tools/salary-calculator";
  const breadcrumbItems = [
    { name: "الرئيسية", url: "https://adwatak.cloud" },
    { name: "الحاسبات المالية", url: "https://adwatak.cloud/category/calculators" },
    { name: "حاسبة الراتب الصافي", url: "https://adwatak.cloud/tools/salary-calculator" },
  ];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "ar", schemaCategory)} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb lang="ar" category="الحاسبات المالية" categorySlug="calculators" toolName="حاسبة الراتب الصافي" />

      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💵 حاسبة الراتب الصافي</h1>
        <p className="text-sm text-gray-500 mb-6">السعودية والإمارات — GOSI/ساند أو تقاعد/تأمين بطالة</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">البلد</label>
            <div className="flex gap-2">
              <button onClick={() => chooseCountry("sa")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (country === "sa" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>🇸🇦 السعودية</button>
              <button onClick={() => chooseCountry("ae")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (country === "ae" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>🇦🇪 الإمارات</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">الجنسية</label>
            <div className="flex gap-2">
              {country === "sa" ? (
                <>
                  <button onClick={() => setNationality("saudi")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "saudi" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>سعودي</button>
                  <button onClick={() => setNationality("non-saudi")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "non-saudi" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>غير سعودي</button>
                </>
              ) : (
                <>
                  <button onClick={() => setNationality("emirati")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "emirati" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>مواطن</button>
                  <button onClick={() => setNationality("non-emirati")} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (nationality === "non-emirati" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-gray-600 border-gray-200")}>غير مواطن</button>
                </>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">الراتب الأساسي ({currencyLabel})</label>
            <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder={country === "sa" ? "10000" : "20000"} />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل السكن ({currencyLabel})</label>
            <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder={country === "sa" ? "2500" : "8000"} />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل النقل ({currencyLabel}) — اختياري</label>
            <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="0" />
          </div>
        </div>

        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">احسب الراتب الصافي</button>
      </div>

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">{result.country === "sa" ? "التقاعد (9%)" : "التقاعد (5%)"}</p>
            <p className="text-xl font-extrabold text-blue-900">{fmt(result.pension)} <span className="text-xs">{result.currency}</span></p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">
            <p className="text-xs text-green-600 mb-1">الراتب الصافي</p>
            <p className="text-xl font-extrabold text-green-900">{fmt(result.net)} <span className="text-xs">{result.currency}</span></p>
          </div>
          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">
            <p className="text-xs text-red-600 mb-1">{result.country === "sa" ? "ساند (0.75%)" : "تأمين البطالة"}</p>
            <p className="text-xl font-extrabold text-red-900">{fmt(result.unemployment)} <span className="text-xs">{result.currency}</span></p>
          </div>
        </div>
      )}

      {result && (
        <p className="text-sm text-gray-600 mb-6">
          إجمالي الراتب: <strong>{fmt(result.gross)} {result.currency}</strong> · إجمالي خصم الموظف: <strong>{fmt(result.total)} {result.currency}</strong> · نسبة الخصم: <strong>{result.gross > 0 ? ((result.total / result.gross) * 100).toFixed(1) : "0.0"}%</strong>
        </p>
      )}

      <p className="mt-2 text-sm text-gray-600">للتفاصيل الكاملة: <a className="text-blue-600 underline" href="/tools/saudi-salary-calculator">حاسبة الراتب السعودي</a> أو <a className="text-blue-600 underline" href="/tools/uae-salary-calculator">حاسبة الراتب الإماراتي</a>.</p>

      <SEOContent content={seoContent} lang="ar" />
      <p className="mt-6 text-sm text-gray-600">أسئلة كل بلد التفصيلية تجدها في <a className="text-blue-600 underline" href="/tools/saudi-salary-calculator">حاسبة الراتب السعودي</a> و<a className="text-blue-600 underline" href="/tools/uae-salary-calculator">حاسبة الراتب الإماراتي</a>.</p>
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
