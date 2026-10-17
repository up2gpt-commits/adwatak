"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

type Gender = "male" | "female";
type Frame = "small" | "medium" | "large";

interface Result {
  formula: string;
  weight: number;
  range: string;
}

function calculateIdealWeight(height: number, gender: Gender, frame: Frame, age: number): Result[] {
  const h = height;
  const base = h - 152.4;

  let devine: number;
  if (gender === "male") devine = 50 + 2.3 * base / 2.54;
  else devine = 45.5 + 2.3 * base / 2.54;

  let robinson: number;
  if (gender === "male") robinson = 52 + 1.9 * base / 2.54;
  else robinson = 49 + 1.7 * base / 2.54;

  let miller: number;
  if (gender === "male") miller = 56.2 + 1.41 * base / 2.54;
  else miller = 53.1 + 1.36 * base / 2.54;

  let hamwi: number;
  if (gender === "male") hamwi = 48 + 2.7 * base / 2.54;
  else hamwi = 45.5 + 2.2 * base / 2.54;

  const frameAdjust: Record<Frame, number> = { small: 0.9, medium: 1.0, large: 1.1 };
  hamwi *= frameAdjust[frame];

  const ageAdjust = age > 50 ? 1.02 : age > 30 ? 1.0 : 0.98;
  devine *= ageAdjust; robinson *= ageAdjust; miller *= ageAdjust; hamwi *= ageAdjust;

  return [
    { formula: "Devine (1974)", weight: Math.round(devine * 10) / 10, range: `${Math.round(devine * 0.9 * 10) / 10} - ${Math.round(devine * 1.1 * 10) / 10}` },
    { formula: "Robinson (1983)", weight: Math.round(robinson * 10) / 10, range: `${Math.round(robinson * 0.9 * 10) / 10} - ${Math.round(robinson * 1.1 * 10) / 10}` },
    { formula: "Miller (1983)", weight: Math.round(miller * 10) / 10, range: `${Math.round(miller * 0.9 * 10) / 10} - ${Math.round(miller * 1.1 * 10) / 10}` },
    { formula: "Hamwi (1964)", weight: Math.round(hamwi * 10) / 10, range: `${Math.round(hamwi * 0.9 * 10) / 10} - ${Math.round(hamwi * 1.1 * 10) / 10}` },
  ];
}

const seoContent = [
  "تستخدم حاسبة الوزن المثالي أربع معادلات طبية موثوقة — ديفين، روبنسون، ميلر، وهامفي — لتقدير نطاق وزنك الصحي بناءً على الجنس، الطول، العمر، وحجم الإطار.",
  "أدخل بياناتك: اختر ذكر أو أنثى، أدخل الطول بالسنتيمتر، العمر، واختر حجم الإطار (صغير، متوسط، كبير). احصل على نتائج فورية من المعادلات الأربع جنباً إلى جنب.",
  "معادلة ديفين (1974) شائعة في المجال الطبي لتحديد جرعات الأدوية. روبنسون (1983) وميلر (1983) تقدمان حسابات محسّنة، بينما هامفي (1964) تراعي حجم الإطار لتقدير شخصي.",
  "معرفة وزنك المثالي تساعدك على تحديد أهداف لياقة واقعية، مراقبة المخاطر الصحية، والحفاظ على نمط حياة متوازن. إنه دليل إرشادي — ليس هدفاً مطلقاً — لعافية أفضل.",
  "استخدم حاسبتنا المجانية لمقارنة النتائج عبر المعادلات المعتمدة. الوزن المثالي يختلف بين الأفراد؛ استشر مختصاً صحياً لتقييم شامل."
];

const faqs = [
  { question: "ما هو الوزن المثالي للجسم؟", answer: "الوزن المثالي هو نطاق وزن تقديري يُعتبر الأمثل للصحة بناءً على الطول والجنس وحجم الإطار. إنه دليل إرشادي عام وليس هدفاً دقيقاً، ويساعد في تقييم نطاقات الوزن الصحي." },
  { question: "أي معادلة أكثر دقة؟", answer: "لا توجد معادلة واحدة أدق من الأخرى. ديفين شائعة في المجال السريري. هامفي تراعي حجم الإطار. حاسبتنا تعرض الأربع معاً لترى النطاق وتفهم منطقة وزنك الصحي." },
  { question: "كيف يؤثر حجم الإطار على الوزن المثالي؟", answer: "حجم الإطار يعكس بنية العظام — الأجسام الصغيرة عادةً تزن أقل، والكبيرة تزن أكثر. معادلة هامفي تعدل الوزن المثالي بنسبة ±10% حسب حجم الإطار لنتيجة أكثر تخصيصاً." },
  { question: "هل يمكن استخدام الحاسبة للأطفال أو الرياضيين؟", answer: "هذه الأداة مصممة للبالغين فوق 18 سنة. الرياضيون ذوو الكتلة العضلية العالية قد يحصلون على نتائج تبدو زائدة في الوزن. الأطفال يحتاجون مخططات نمو مئوية." },
  { question: "لماذا تختلف النتائج بين المعادلات؟", answer: "كل معادلة مشتقة من دراسات سكانية مختلفة وفي أزمنة مختلفة. الاختلافات طبيعية — النطاق عبر المعادلات الأربع يعطي منظوراً أوسع للوزن الصحي المناسب لك." }
];

const relatedTools = [
  { name: "حاسبة مؤشر كتلة الجسم", slug: "bmi-calculator" },
  { name: "حاسبة السعرات الحرارية", slug: "calorie-calculator" },
  { name: "حاسبة الحمل", slug: "pregnancy-calculator" },
];

export default function Client() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<string>("175");
  const [age, setAge] = useState<string>("30");
  const [frame, setFrame] = useState<Frame>("medium");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleCalc = () => {
    const h = parseFloat(height);
    const a = parseInt(age) || 30;
    if (!h || h < 100 || h > 250) return;
    setResults(calculateIdealWeight(h, gender, frame, a));
    setShow(true);
  };

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("حاسبة الوزن المثالي", "احسب وزنك المثالي باستخدام معادلات ديفين، روبنسون، ميلر، وهامفي — أداة مجانية", "https://adwatak.cloud/tools/ideal-weight", "ar", "Health")} />
      <StructuredData data={breadcrumbSchema([{ name: "الرئيسية", url: "https://adwatak.cloud" }, { name: "أدوات الصحة", url: "https://adwatak.cloud/tools" }, { name: "حاسبة الوزن المثالي", url: "https://adwatak.cloud/tools/ideal-weight" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="ar" category="أدوات الصحة" categorySlug="tools" toolName="حاسبة الوزن المثالي" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">⚖️ حاسبة الوزن المثالي</h1>
        <p className="text-gray-600 mb-6">احسب وزنك المثالي باستخدام 4 معادلات طبية موثوقة</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الجنس</label>
            <div className="flex gap-2">
              <button onClick={() => setGender("male")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "male" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👨 ذكر</button>
              <button onClick={() => setGender("female")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👩 أنثى</button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">حجم الإطار</label>
            <div className="flex gap-2">
              {([["small", "صغير"], ["medium", "متوسط"], ["large", "كبير"]] as [Frame, string][]).map(([f, label]) => (
                <button key={f} onClick={() => setFrame(f)} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${frame === f ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{label}</button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">الطول (سم)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="100" max="250" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">العمر (سنوات)</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" max="120" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <button onClick={handleCalc} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">احسب الوزن المثالي</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 النتائج</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-right py-3 px-2 font-medium text-gray-600">المعادلة</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-600">الوزن المثالي (كجم)</th>
                  <th className="text-left py-3 px-2 font-medium text-gray-600">النطاق الصحي (كجم)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">{r.formula}</td>
                    <td className="py-3 px-2 text-left font-bold text-blue-600">{r.weight}</td>
                    <td className="py-3 px-2 text-left text-gray-600">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">* النتائج تقديرية. استشر مختصاً صحياً للحصول على تقييم طبي دقيق.</p>
        </div>
      )}

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
