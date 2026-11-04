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
  { question: "كم تبلغ نسبة التأمينات الاجتماعية على الموظف السعودي؟", answer: "9.75% من الأجر الخاضع: 9% لفرع المعاشات و0.75% لساند. صاحب العمل يدفع 11.75% (9% معاشات + 2% أخطار مهنية + 0.75% ساند). ساند داخلة في الـ9.75%، فلا تُضاف مرة ثانية." },
  { question: "كم يدفع صاحب العمل في التأمينات عن الموظف السعودي؟", answer: "11.75% من الأجر الخاضع: 9% معاشات، 2% أخطار مهنية، 0.75% ساند. لا تُخصم هذه النسبة من راتب الموظف؛ هي تكلفة على صاحب العمل فوق الراتب." },
  { question: "ما هو الأجر الخاضع للاشتراك في GOSI؟", answer: "الأساسي + بدل السكن. بدل النقل والهاتف والحوافز غير الشهرية لا تدخل. الحاسبة تعتمد سقف 3,000 ريال للسكن، والمرجع النهائي هو الأجر المسجل في شهادة الأجر الخاضع من GOSI." },
  { question: "ما الحد الأدنى والأقصى للأجر الخاضع للاشتراك؟", answer: "الحد الأدنى لفرع المعاشات 1,500 ريال، والحد الأقصى 45,000 ريال. لفرع الأخطار المهنية لغير الخاضعين للمعاشات حد أدنى 400 ريال. الحاسبة ترفع الأساس إلى 1,500 وتقصه عند 45,000." },
  { question: "هل يدفع غير السعوديين تأمينات اجتماعية في السعودية؟", answer: "لا يُخصم من راتب غير السعودي أي تأمينات اجتماعية؛ فهو لا يخضع للمعاشات أو ساند. صاحب العمل يدفع 2% أخطار مهنية عن العامل غير السعودي، ولا تُخصم من الراتب. التأمين الصحي ورسوم الإقامة حسب العقد وليست GOSI." },
  { question: "ما هو نظام ساند ومن يدفعه؟", answer: "ساند هو التأمين ضد التعطل عن العمل للسعوديين فقط. نسبته 1.5% من الأجر الخاضع: 0.75% على الموظف و0.75% على صاحب العمل. يقدم دخلًا شهريًا وفق شروط الأهلية والتعويض في النظام، ولا يشمله غير السعوديين." },
  { question: "كيف أحسب صافي الراتب السعودي؟", answer: "الصافي = الإجمالي − حصة الموظف 9.75% من الأجر الخاضع. مثال: أساسي 10,000 + سكن 2,500 + نقل 800 = 13,300، والأجر الخاضع 12,500، والخصم 1,218.75، والصافي 12,081.25." },
  { question: "هل يدخل بدل السكن في حساب التأمينات؟", answer: "نعم، بدل السكن جزء من الأجر الخاضع، والحاسبة تحتسبه بحد أقصى 3,000 ريال شهريًا. أي مبلغ فوق هذا السقف لا يزيد أساس الاشتراك." },
  { question: "هل يدخل بدل النقل في حساب التأمينات؟", answer: "لا، بدل النقل لا يدخل في الأجر الخاضع. الأساس هو الأساسي + بدل السكن فقط، مع سقف 3,000 للسكن." },
  { question: "ماذا يحدث إذا تجاوز الراتب 45,000 ريال؟", answer: "تُحسب الاشتراكات على 45,000 ريال كحد أقصى، ولا يخضع ما فوقه للاشتراك. مثال: أساسي 45,000 + سكن 10,000 = إجمالي 55,000، والأجر الخاضع 45,000، وخصم الموظف 4,387.50، والصافي 50,612.50." },
  { question: "ماذا يحدث إذا كان الأجر أقل من 1,500 ريال؟", answer: "الحد الأدنى لأجر اشتراك المعاشات 1,500 ريال، فترفعه الحاسبة إلى 1,500. راجع GOSI لأن المعالجة قد تختلف حسب الحالة، لكن الحاسبة تعرض الاشتراك على الحد الأدنى." },
  { question: "كيف تُحسب مكافأة نهاية الخدمة؟", answer: "ليست من GOSI؛ تُحسب وفق نظام العمل السعودي: نصف شهر عن كل سنة من الخمس الأولى وشهر كامل عن كل سنة تالية، على الأجر الأخير. الاستقالة قد تخفض الاستحقاق حسب مدة الخدمة. مثال: أجر 10,000 و7 سنوات = 45,000 ريال قبل أحكام الاستقالة." },
  { question: "هل هناك ضريبة دخل على الرواتب في السعودية؟", answer: "لا تُفرض ضريبة دخل على الرواتب الشخصية في السعودية، سواء للمواطن أو المقيم. توجد ضرائب على أنشطة تجارية وأرباح معينة، لكنها ليست خصمًا من الراتب؛ راجع هيئة الزكاة والضريبة والجمارك للحالات التجارية." },
  { question: "هل تؤثر الترقية أو العلاوة على التأمينات؟", answer: "نعم، أي زيادة في الأساسي أو بدل السكن ترفع الأجر الخاضع، وبالتالي ترتفع حصة الموظف وصاحب العمل. قد لا يزيد صافي راتبك بنفس نسبة الزيادة الإجمالية لأن الخصم يرتفع معها." },
  { question: "متى يبدأ اشتراك الموظف في التأمينات؟", answer: "يبدأ من أول يوم عمل للموظف السعودي، ويلتزم صاحب العمل بتسجيله في GOSI. تحقق من شهادة الأجر الخاضع ومن حالة التسجيل إذا لم يظهر الاشتراك." },
  { question: "ما المزايا التي يوفرها GOSI؟", answer: "فرع المعاشات يوفر معاش التقاعد وتعويضات العجز والوفاة، وفرع الأخطار المهنية يعوض إصابات العمل، وساند يوفر دخلًا عند التعطل. تفاصيل الشروط والمدد في الأنظمة الرسمية." },
  { question: "هل يمكنني حساب الصافي يدويًا؟", answer: "نعم: اجمع الأساسي + السكن (بحد 3,000)، وطبّق 9.75% للموظف، ثم اطرح من الإجمالي. مثال: 10,000 + 2,500 = 12,500؛ 12,500 × 9.75% = 1,218.75؛ الصافي = 13,300 − 1,218.75 = 12,081.25." },
  { question: "ما نسبة الاستقطاع المسموح بها من الراتب؟", answer: "وفق قواعد البنك المركزي السعودي كما وردت في صفحة الراتب العربية: 33% للموظف الحكومي للالتزامات الائتمانية، 45% لموظفي القطاع الخاص، 60% لقرض الصندوق العقاري، وألا تتجاوز الأقساط 40% إجمالًا. هذه قواعد ائتمانية وليست خصم GOSI." },
];

const relatedTools = [
  { title: "حاسبة الراتب الصافي", icon: "💵", href: "/tools/salary-calculator" },
  { title: "حاسبة الضريبة المضافة", icon: "🏛️", href: "/tools/vat-calculator" },
  { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator" },
  { title: "محوّل العملات", icon: "💱", href: "/tools/currency-converter" },
];

const seoContent = [
  "حاسبة الراتب السعودي تحسب صافي الراتب بعد حصة الموظف في التأمينات الاجتماعية وساند. تعتمد الحاسبة الأجر الخاضع = الأساسي + بدل السكن بحد 3,000 ريال، وتطبق حدًا أدنى 1,500 ريال وحدًا أعلى 45,000 ريال. النتائج تقديرية، والمرجع النهائي هو شهادة الأجر الخاضع من GOSI.",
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

  const schemaName = "حاسبة الراتب السعودي";
  const schemaDesc = "حاسبة صافي الراتب السعودي مع GOSI وساند";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/tools/saudi-salary-calculator";

  return (
    <>
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "ar", schemaCategory)} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud" }, { name: "Financial Calculators", url: "https://adwatak.cloud/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
      <StructuredData data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />
      <StructuredData data={howToSchema("How to use Saudi Salary Calculator", "Free tool", [{ name: "Enter salary", text: "Fill in basic, housing, transport" }, { name: "Select nationality", text: "Saudi or Non-Saudi" }, { name: "Calculate", text: "See deductions and net" }], "1 min", "ar")} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb category="Financial Calculators" categorySlug="calculators" toolName="حاسبة الراتب السعودي" />

      <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6" dir="rtl">
        <h1 className="text-2xl font-extrabold mb-1">🇸🇦 حاسبة الراتب السعودي</h1>
        <p className="text-sm text-gray-500 mb-6">احسب راتبك الصافي بعد خصم التأمينات الاجتماعية (GOSI) وساند — السعودية</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">الراتب الأساسي (ريال)</label>
            <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="10000" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل السكن (ريال)</label>
            <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="2500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل النقل (ريال)</label>
            <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="800" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">الجنسية</label>
            <div className="flex gap-2">
              <button onClick={() => setIsSaudi(true)} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]")}>🇸🇦 سعودي</button>
              <button onClick={() => setIsSaudi(false)} className={"flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 " + (!isSaudi ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]")}>🌍 غير سعودي</button>
            </div>
          </div>
        </div>

        <button onClick={calculate} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 احسب الراتب الصافي</button>

        {result && (
          <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
            <h2 className="text-lg font-bold mb-4">📊 تفاصيل الراتب</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
                <p className="text-xs text-green-600 mb-1">إجمالي الراتب</p>
                <p className="text-xl font-extrabold text-green-900" dir="ltr">SAR {fmtCurrency(result.gross)}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
                <p className="text-xs text-blue-600 mb-1">صافي الراتب (المستلم)</p>
                <p className="text-xl font-extrabold text-blue-900" dir="ltr">SAR {fmtCurrency(result.net)}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm"><span className="text-gray-600">الأجر الخاضع للاشتراك:</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.gosiBase)}</span></div>
              {result.isSaudi ? (
                <>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">حصة الموظف — المعاشات (9%):</span><span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.pension)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">حصة الموظف — ساند (0.75%):</span><span className="font-semibold text-red-600" dir="ltr">- SAR {fmtCurrency(result.saned)}</span></div>
                  <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2"><span>إجمالي خصم الموظف (9.75%):</span><span className="text-red-600" dir="ltr">SAR {fmtCurrency(result.employeeTotal)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">صاحب العمل — المعاشات (9%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerPension)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">صاحب العمل — الأخطار المهنية (2%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerHazards)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">صاحب العمل — ساند (0.75%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerSaned)}</span></div>
                  <div className="flex justify-between text-sm font-bold"><span>إجمالي حصة صاحب العمل (11.75%):</span><span dir="ltr">SAR {fmtCurrency(result.employerTotal)}</span></div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">خصم الموظف — التأمينات:</span><span className="font-semibold text-green-600" dir="ltr">SAR 0.00</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">صاحب العمل — الأخطار المهنية (2%):</span><span className="font-semibold" dir="ltr">SAR {fmtCurrency(result.employerHazards)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">صاحب العمل — معاشات/ساند:</span><span className="font-semibold" dir="ltr">SAR 0.00</span></div>
                </>
              )}
              <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2"><span>نسبة خصم الموظف:</span><span>{result.gross > 0 ? ((result.employeeTotal / result.gross) * 100).toFixed(1) : "0.0"}%</span></div>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4 text-center">جميع الحسابات تقديرية. حصة الموظف: 9.75% (9% معاشات + 0.75% ساند). حصة صاحب العمل: 11.75% (9% معاشات + 2% أخطار مهنية + 0.75% ساند). الأجر الخاضع: الأساسي + السكن بحد 3,000 ريال، وحد أدنى 1,500 وحد أقصى 45,000 ريال. لا توجد ضريبة دخل على الرواتب الشخصية.</p>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <p className="mt-6 text-sm text-gray-600">المصادر الرسمية: <a className="text-blue-600 underline" href="https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ10" target="_blank" rel="noopener noreferrer">GOSI FAQ10</a> · <a className="text-blue-600 underline" href="https://www.gosi.gov.sa/ContactUs/Faq/ByUser/FAQ11" target="_blank" rel="noopener noreferrer">GOSI FAQ11</a></p>
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons url="https://adwatak.cloud/tools/saudi-salary-calculator" title="حاسبة الراتب السعودي" />
    </>
  );
}
