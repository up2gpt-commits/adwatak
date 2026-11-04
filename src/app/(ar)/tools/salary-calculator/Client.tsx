"use client";
import { useState } from "react";
import StructuredData, { howToSchema, speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const faqs = [
  { question: "ما الفرق بين الراتب الإجمالي والصافي؟", answer: "الراتب الإجمالي هو الأساسي + جميع البدلات (سكن، نقل، غلاء معيشة). الراتب الصافي هو المبلغ الفعلي الذي يُودع في حسابك بعد خصم التأمينات الاجتماعية والاستقطاعات الأخرى. تختلف التفاصيل بحسب بلد العمل: السعودية تطبق GOSI، ومصر تطبق التأمينات والضريبة التصاعدية، والإمارات تعتمد قواعد العمل ونهاية الخدمة." },
];

const relatedTools = [
  { title: "حاسبة القرض الشخصي", icon: "💰", href: "/tools/loan-calculator" },
  { title: "حاسبة الضريبة المضافة", icon: "🏛️", href: "/tools/vat-calculator" },
  { title: "حاسبة هامش الربح", icon: "📈", href: "/tools/profit-margin" },
  { title: "حاسبة التقسيط", icon: "📊", href: "/tools/installment-calculator" },
  { title: "محول العملات", icon: "💱", href: "/tools/currency-converter" },
  { title: "حاسبة القرض العقاري", icon: "🏠", href: "/tools/mortgage-calculator" },
];

const seoContent = [
  "صافي الراتب = إجمالي الدخل − التأمينات الاجتماعية − ضريبة الدخل إن وُجدت − أي اشتراكات أو حسميات. الترتيب واحد في كل بلد: حدّد الإجمالي (الأساسي + البدلات الخاضعة)، اخصم التأمينات، طبّق شرائح الضريبة إن وُجدت، ثم اطرح باقي الحسميات.",
  "مصر: حصة الموظف في التأمينات نحو 11% من الأجر التأميني، وضريبة الدخل تصاعدية من 0% إلى 27.5% مع إعفاء سنوي للشريحة الأولى، وتُخصم أيضًا رسوم التأمين الصحي وضريبة كسب العمل على المعاش. قارن الصافي الفعلي لا الرقم المعلن.",
  "السعودية: لا تُفرض ضريبة دخل على الرواتب الشخصية. التأمينات الاجتماعية (GOSI) هي الخصم الرئيسي: 9.75% على الموظف السعودي و11.75% على صاحب العمل. التفاصيل الكاملة — أساس الاشتراك، حد 1,500/45,000، ساند، ونهاية الخدمة — في حاسبة الراتب السعودي.",
  "الإمارات: لا تُفرض ضريبة دخل على الرواتب الشخصية. يبقى الأجر الأساسي هو الأساس لحساب نهاية الخدمة، والبدلات تُعالج حسب عقد العمل. صافي الراتب قريب من الإجمالي، وقد توجد رسوم عمل أو مخالفات.",
  "البدلات: الأساسي هو ما تُحسب عليه التأمينات والمعاش ونهاية الخدمة في كثير من الأنظمة، والإجمالي = الأساسي + البدلات الثابتة + الحوافز. لا تتفاوض على الإجمالي فقط؛ اسأل عن الأساسي وعن البدلات الخاضعة.",
  "الراتب التقاعدي: يُحسب على مدة الاشتراك ومتوسط الأجر الخاضع، لا على آخر راتب. لذلك قد يكون راتبك الأخير مرتفعًا ومعاشك أقل إذا كانت سنوات الاشتراك بأجر منخفض. راجع مؤسسة التقاعد أو GOSI للحساب النهائي.",
];

export default function Client() {
  const [gross, setGross] = useState("");
  const [housing, setHousing] = useState("");
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const g = parseFloat(gross);
    const h = parseFloat(housing) || 0;
    if (g <= 0) return;
    const insuranceBase = Math.min(Math.max(Math.min(g + h, g + 3000), 1500), 45000);
    const insurance = insuranceBase * 0.0975;
    setResult({ gross: g + h, insurance, net: g + h - insurance });
  };

  const schemaName = "حاسبة الراتب الصافي";
const schemaDesc = `Online حاسبة الراتب الصافي - free tool`;
const schemaCategory = "Utility";
const schemaUrl = "https://adwatak.cloud/tools/salary-calculator";
const breadcrumbItems = [
  { name: "الرئيسية", url: "https://adwatak.cloud" },
  { name: "الحاسبات المالية", url: "https://adwatak.cloud/category/calculators" },
  { name: "حاسبة الراتب الصافي", url: "https://adwatak.cloud/tools/salary-calculator" },
];
return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'ar', schemaCategory)} />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])}
      />
      <Breadcrumb lang="ar" category="الحاسبات المالية" categorySlug="calculators" toolName="حاسبة الراتب الصافي" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💵 حاسبة الراتب الصافي</h1>
        <p className="text-sm text-gray-500 mb-6">احسب راتبك بعد التأمينات والاستقطاعات</p>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">الراتب الأساسي (ريال)</label>
          <input type="number" value={gross} onChange={(e) => setGross(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10,000" />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">بدل السكن (ريال) — اختياري</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="2,500" />
        </div>
        <button onClick={calculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">
          احسب الراتب الصافي
        </button>
      </div>
      {result && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">
            <p className="text-xs text-blue-600 mb-1">التأمينات (9.75%)</p>
            <p className="text-xl font-extrabold text-blue-900">{result.insurance.toLocaleString("ar-SA")} <span className="text-xs">ر.س</span></p>
          </div>
          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">
            <p className="text-xs text-green-600 mb-1">الراتب الصافي</p>
            <p className="text-xl font-extrabold text-green-900">{result.net.toLocaleString("ar-SA")} <span className="text-xs">ر.س</span></p>
          </div>
          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">
            <p className="text-xs text-red-600 mb-1">إجمالي الخصومات</p>
            <p className="text-xl font-extrabold text-red-900">{result.insurance.toLocaleString("ar-SA")} <span className="text-xs">ر.س</span></p>
          </div>
        </div>
      )}
      <p className="mt-6 text-sm text-gray-600">للتفاصيل السعودية الكاملة — GOSI وساند وحدود الأجر ونهاية الخدمة — استخدم <a className="text-blue-600 underline" href="/tools/saudi-salary-calculator">حاسبة الراتب السعودي</a>.</p>
      <SEOContent content={seoContent} lang="ar" />
      <p className="mt-6 text-sm text-gray-600">أسئلة التأمينات السعودية التفصيلية — GOSI وساند وحدود الأجر ونهاية الخدمة — تجدها في <a className="text-blue-600 underline" href="/tools/saudi-salary-calculator">حاسبة الراتب السعودي</a>.</p>
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
    <ShareButtons lang="ar" />
    </div>
  );
}
