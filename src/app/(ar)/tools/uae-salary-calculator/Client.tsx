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

const PENSION_RATE = 0.05;
const UI_LOW_CAP = 16000;
const UI_LOW_FEE = 5;
const UI_HIGH_FEE = 10;

const faqs = [
  { question: "ما هي الخصومات المطبقة على الرواتب في الإمارات؟", answer: "للمواطنين الإماراتيين: 5% من الراتب الأساسي كمساهمة في التقاعد (GPSSA). لغير المواطنين: لا توجد خصومات تقاعد إلزامية من الراتب. تأمين البطالة (ILOE) منذ 2023: 5 دراهم شهرياً للرواتب تحت 16,000 درهم، أو 10 دراهم للرواتب 16,000 درهم فأكثر. لا توجد ضريبة دخل شخصي في الإمارات — الرواتب معفاة تماماً من الضرائب." },
  { question: "كيف يتم حساب الراتب الصافي في الإمارات؟", answer: "الراتب الصافي = الراتب الإجمالي (الأساسي + السكن + المواصلات) - مساهمة التقاعد (للمواطنين فقط) - رسوم تأمين البطالة. مثال: مواطن إماراتي براتب أساسي 20,000 + سكن 10,000 + مواصلات 2,000 = 32,000 إجمالي. التقاعد = 20,000 × 5% = 1,000. التأمين = 10 دراهم. الصافي = 32,000 - 1,000 - 10 = 30,990 درهماً." },
  { question: "ما هو نظام التقاعد في الإمارات للمواطنين؟", answer: "نظام التقاعد الإماراتي (GPSSA) يتطلب من الموظف المواطن دفع 5% من راتبه الأساسي، بينما يدفع صاحب العمل 12.5% (بالإضافة إلى 2.5% كمكافأة نهاية خدمة). يوفر النظام معاشاً تقاعدياً بعد سن 49 مع 20+ سنة خدمة، وتعويضات العجز، واستحقاقات الوفاة للمُعالين. العاملون من دول الخليج قد يخضعون لترتيبات مماثلة." },
  { question: "هل تأمين البطالة إلزامي في الإمارات؟", answer: "نعم، نظام التأمين ضد البطالة (ILOE) إلزامي منذ يناير 2023 لجميع الموظفين — مواطنين ومقيمين. الاشتراك الشهري: 5 دراهم للرواتب تحت 16,000 درهم، و10 دراهم للرواتب 16,000 درهم فأكثر. يوفر تعويضاً يصل إلى 60% من متوسط الراتب الشهري لمدة تصل إلى 3 أشهر لكل مطالبة. الغرامة على عدم الاشتراك تصل إلى 400 درهم." },
  { question: "هل بدل السكن والمواصلات خاضع للضريبة في الإمارات؟", answer: "لا توجد ضرائب على أي مكون من مكونات الراتب في الإمارات — الراتب الأساسي، بدل السكن، بدل المواصلات، وجميع المزايا الأخرى معفاة تماماً من الضرائب. الإمارات تعمل بنظام صفر ضريبة دخل. يتراوح بدل السكن عادة بين 20-40% من الراتب الأساسي حسب الشركة والوظيفة." },
  { question: "ما هو الحد الأدنى للأجور في الإمارات؟", answer: "لا يوجد حد أدنى فيدرالي للأجور في الإمارات يغطي جميع القطاعات. وزارة الموارد البشرية والتوطين (MOHRE) تحدد حدوداً دنيا لفئات معينة. في القطاع الخاص، تُحدد الرواتب حسب عقد العمل. لأغراض تأشيرة العمل، الحد الأدنى يتراوح عادة بين 4,000-8,000 درهم حسب الوظيفة." },
  { question: "كيف تقارن الرواتب في الإمارات مع دول الخليج الأخرى؟", answer: "الرواتب في الإمارات تنافسية مع دول الخليج الأخرى. بينما في السعودية خصومات GOSI (9.75%) وساند (1%) للمواطنين، الإمارات لديها نسبة تقاعد أقل (5%) للمواطنين ورسوم تأمين بطالة ثابتة بسيطة. كلتا الدولتين ليس لديهما ضريبة دخل. تكلفة المعيشة في دبي وأبوظبي أعلى، لكن الرواتب غالباً ما تشمل بدلات سكن." },
];

const relatedTools = [
  { title: "حاسبة الراتب السعودي", icon: "🇸🇦", href: "/tools/saudi-salary-calculator" },
  { title: "حاسبة الراتب الصافي", icon: "💵", href: "/tools/salary-calculator" },
  { title: "حاسبة الضريبة المضافة", icon: "🏛️", href: "/tools/vat-calculator" },
  { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator" },
  { title: "محوّل العملات", icon: "💱", href: "/tools/currency-converter" },
];

const seoContent = [
  "حاسبة الراتب الإماراتي هي أداة مجانية تساعدك في حساب راتبك الصافي بدقة في دولة الإمارات العربية المتحدة. أدخل راتبك الأساسي، بدل السكن، وبدل المواصلات لتحصل فوراً على راتبك الصافي بعد الخصومات الإلزامية — مساهمة التقاعد للمواطنين ورسوم التأمين ضد البطالة. تدعم الحاسبة كل من المواطنين الإماراتيين والوافدين مع تطبيق قواعد خصم مختلفة تلقائياً.",
  "تتميز الإمارات بأحد أفضل أنظمة الرواتب المعفاة من الضرائب في العالم. الخصومات الرئيسية: مساهمة تقاعد إلزامية بنسبة 5% من الراتب الأساسي للمواطنين الإماراتيين (عبر GPSSA)، وتأمين البطالة (ILOE) بمبلغ 5-10 دراهم شهرياً لجميع الموظفين. غير المواطنين لا يدفعون مساهمات تقاعد. لا توجد ضريبة دخل شخصي في أي من الإمارات السبع — دبي، أبوظبي، الشارقة، عجمان، رأس الخيمة، الفجيرة، وأم القيوين.",
  "طريقة الاستخدام: أدخل راتبك الأساسي (شهرياً) بالدرهم الإماراتي، ثم أضف بدل السكن وبدل المواصلات. اختر جنسيتك — مواطن أو غير مواطن — ثم اضغط احسب. ستعرض لك الأداة فوراً: الراتب الإجمالي، خصم التقاعد، رسوم التأمين، وصافي الراتب النهائي. جميع الحسابات تتم بالكامل في متصفحك ولا يتم رفع أي بيانات إلى أي خادم.",
  "مثال حسابي لمواطن إماراتي براتب أساسي 25,000 + سكن 8,000 + مواصلات 1,500 درهم: الإجمالي = 34,500 درهم. التقاعد = 25,000 × 5% = 1,250 درهم. رسوم التأمين = 10 دراهم (لأن 34,500 ≥ 16,000). الصافي = 34,500 - 1,250 - 10 = 33,240 درهماً. لغير المواطن بنفس الراتب: الصافي = 34,500 - 10 = 34,490 درهماً (بدون خصم تقاعد).",
  "لماذا تستخدم حاسبة الراتب الإماراتي من أدواتك؟ إنها مجانية بالكامل ولا تتطلب تسجيلاً. الأداة تعمل 100% في متصفحك — بيانات راتبك لا تغادر جهازك أبداً. مثالية عند التفاوض على عرض عمل في دبي أو أبوظبي، تخطيط الميزانية الشهرية، مقارنة حزم التعويضات الإجمالية، أو تقدير تأثير الزيادات الراتبية. متاحة بـ 5 لغات: العربية، الإنجليزية، التركية، الإندونيسية، والفرنسية.",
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

  const schemaName = "حاسبة الراتب الإماراتي";
  const schemaDesc = "حاسبة الراتب الإماراتي المجانية — احسب راتبك الصافي مع خصومات التقاعد وتأمين البطالة";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/tools/uae-salary-calculator";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "ar", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "الرئيسية", url: "https://adwatak.cloud" }, { name: "الحاسبات المالية", url: "https://adwatak.cloud/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("كيفية استخدام حاسبة الراتب الإماراتي", "أداة مجانية تعمل في متصفحك بالكامل. لا تحتاج تسجيل.", [
      { name: "أدخل بيانات راتبك", text: "أدخل راتبك الأساسي، بدل السكن، وبدل المواصلات بالدرهم الإماراتي" },
      { name: "اختر جنسيتك", text: "اختر مواطن أو غير مواطن لتطبيق قواعد الخصم الصحيحة" },
      { name: "احسب", text: "اضغط احسب لترى راتبك الإجمالي والخصومات والراتب الصافي" },
      { name: "راجع النتائج", text: "اطلع على تفصيل كامل لخصم التقاعد والتأمين مقابل صافي الراتب" },
    ], "أقل من دقيقة", "ar")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="الحاسبات المالية" categorySlug="calculators" toolName="حاسبة الراتب الإماراتي" lang="ar" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6" dir="rtl">
      <h1 className="text-2xl font-extrabold mb-1">🇦🇪 حاسبة الراتب الإماراتي</h1>
      <p className="text-sm text-gray-500 mb-6">احسب راتبك الصافي بعد خصم التقاعد وتأمين البطالة — الإمارات العربية المتحدة</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">الراتب الأساسي (درهم)</label>
          <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="20000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل السكن (درهم)</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="8000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل المواصلات (درهم)</label>
          <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="1500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">الجنسية</label>
          <div className="flex gap-2">
            <button onClick={() => setIsEmirati(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇦🇪 مواطن</button>
            <button onClick={() => setIsEmirati(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 غير مواطن</button>
          </div>
        </div>
      </div>
      <button onClick={calculate} className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 احسب الراتب الصافي</button>
      {result && (
        <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
          <h2 className="text-lg font-bold mb-4">📊 تفصيل الراتب</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <p className="text-xs text-green-600 mb-1">الراتب الإجمالي</p>
              <p className="text-xl font-extrabold text-green-900" dir="ltr">AED {fmtCurrency(result.gross)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <p className="text-xs text-blue-600 mb-1">الراتب الصافي</p>
              <p className="text-xl font-extrabold text-blue-900" dir="ltr">AED {fmtCurrency(result.net)}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">مساهمة التقاعد (5%):</span>
              <span className={`font-semibold ${result.isEmirati ? "text-red-600" : "text-green-600"}`} dir="ltr">
                {result.isEmirati ? `- AED ${fmtCurrency(result.pension)}` : "AED 0 (معفى)"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">تأمين البطالة:</span>
              <span className="font-semibold text-red-600" dir="ltr">- AED {fmtCurrency(result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
              <span>إجمالي الخصومات:</span>
              <span className="text-red-600" dir="ltr">AED {fmtCurrency(result.pension + result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>نسبة الصافي:</span>
              <span>{result.gross > 0 ? ((result.net / result.gross) * 100).toFixed(1) : "0.0"}%</span>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">جميع الحسابات تقريبية. تقاعد المواطنين: 5% من الراتب الأساسي (GPSSA). رسوم التأمين: 5 درهم/شهر (راتب تحت 16,000) أو 10 درهم/شهر (16,000+). لا توجد ضريبة دخل في الإمارات.</p>
    </div>
    <SEOContent content={seoContent} lang="ar" />
    <FAQSection faqs={faqs} lang="ar" />
    <RelatedTools tools={relatedTools} lang="ar" />
    <ShareButtons url="https://adwatak.cloud/tools/uae-salary-calculator" title="حاسبة الراتب الإماراتي" />
  </>);
}
