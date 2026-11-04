"use client";
import { useState, useEffect, useRef } from "react";
import StructuredData, { howToSchema, speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const faqs = [
  { question: "هل يعمل في الخلفية إذا انتقلت لتبويب آخر؟", answer: "نعم، ساعة الإيقاف تستخدم setInterval وتستمر في العمل حتى لو انتقلت لتبويب آخر. بعض المتصفحات تبطئ المؤقتات في التبويبات الخلفية لتوفير الطاقة." },
  { question: "كيف أسجل لفة؟", answer: "أثناء التشغيل اضغط زر 'لفة' لتسجيل الوقت الحالي. تظهر اللفات في قائمة أسفل الساعة، ويمكنك تسجيل أي عدد منها." },
  { question: "ما دقة ساعة الإيقاف؟", answer: "دقة 10 مللي ثانية (0.01 ثانية). العرض يظهر بالصيغة: دقائق:ثواني.جزء من الثانية (مثال: 05:23.45)." },
  { question: "هل يمكن حفظ اللفات بعد إغلاق الصفحة؟", answer: "لا يوجد حفظ تلقائي. اللفات تختفي عند الضغط على إعادة أو إغلاق الصفحة، فدوّن الأوقات المهمة قبل ذلك." },
  { question: "ما استخدامات ساعة الإيقاف؟", answer: "الرياضة (توقيت الجري والسباحة)، الطبخ، الدراسة (تقنية Pomodoro)، الاجتماعات، والألعاب." },
  { question: "هل تعمل على الجوال؟", answer: "نعم، تعمل على جميع المتصفحات الحديثة في الجوال والكمبيوتر، والواجهة متجاوبة مع أحجام الشاشات." },
];

const relatedTools = [
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
  { title: "حاسبة BMI", icon: "⚖️", href: "/tools/bmi-calculator" },
  { title: "مولد أرقام عشوائية", icon: "🎲", href: "/tools/random-number" },
  { title: "مواقيت الصلاة", icon: "🕐", href: "/tools/prayer-times" },
  { title: "حاسبة السعرات", icon: "🔥", href: "/tools/calorie-calculator" },
  { title: "حاسبة الفائدة المركبة", icon: "📈", href: "/tools/compound-interest" },
];

const seoContent = [
  "ساعة إيقاف رقمية تعمل في المتصفح بدقة 10 مللي ثانية. ابدأ وأوقف وأعد الضبط، وسجّل لفات متعددة أثناء التشغيل — مناسبة للرياضة والطبخ والدراسة والاجتماعات.",
  "ميزات ساعة الإيقاف: تشغيل/إيقاف، إعادة ضبط، تسجيل لفات، عرض بالدقائق والثواني وأجزاء الثانية، وواجهة متجاوبة تعمل على الجوال والكمبيوتر.",
  "كل شيء يعمل محليًا في المتصفح بعد تحميل الصفحة، ولا تُجمع أي بيانات. اللفات مؤقتة وتختفي عند إعادة الضبط أو إغلاق الصفحة.",
];

export default function Client() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<string[]>([]);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (running) intervalRef.current = setInterval(() => setTime(t => t + 10), 10);
    else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const schemaName = "ساعة إيقاف مع لفات";
const schemaDesc = `ساعة إيقاف أونلاين مع تسجيل لفات — free tool`;
const schemaCategory = "Utility";
const schemaUrl = "https://adwatak.cloud/tools/stopwatch";
const breadcrumbItems = [
  { name: "الرئيسية", url: "https://adwatak.cloud" },
  { name: "أدوات أخرى", url: "https://adwatak.cloud/category/calculators" },
  { name: "ساعة إيقاف مع لفات", url: "https://adwatak.cloud/tools/stopwatch" },
];

  const fmt = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}.${Math.floor((ms % 1000) / 10)}`;
  };

  const lap = () => {
    if (!running) return;
    setLaps((prev) => [fmt(time), ...prev]);
  };

  return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'ar', schemaCategory)} />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])}
      />
      <Breadcrumb lang="ar" category="أدوات أخرى" categorySlug="daily" toolName="ساعة إيقاف مع لفات" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">⏱️ ساعة إيقاف مع لفات</h1>
        <p className="text-sm text-gray-500 mb-6">ساعة إيقاف دقيقة مع تسجيل لفات</p>
        <div className="text-center py-10">
          <p className="text-5xl font-black font-mono text-gray-900">{fmt(time)}</p>
          <div className="flex gap-3 justify-center mt-6">
            <button onClick={() => setRunning(!running)}
              className={`${running ? "bg-red-600" : "bg-blue-600"} text-white font-bold px-8 py-3 rounded-xl border-none cursor-pointer font-inherit text-lg`}>
              {running ? "إيقاف" : "تشغيل"}
            </button>
            <button onClick={lap} disabled={!running}
              className="bg-blue-500 text-white font-bold px-8 py-3 rounded-xl border-none cursor-pointer font-inherit text-lg disabled:opacity-30">
              لفة
            </button>
            <button onClick={() => { setRunning(false); setTime(0); setLaps([]); }}
              className="bg-gray-50 text-gray-700 font-bold px-8 py-3 rounded-xl border-2 border-gray-200 cursor-pointer font-inherit text-lg">
              إعادة
            </button>
          </div>
        </div>
      </div>
      {laps.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">
          <h2 className="font-bold mb-2">أوقات اللفات</h2>
          {laps.map((l, i) => (
            <div key={i} className="flex justify-between py-1.5 border-b border-gray-100 last:border-0 text-sm">
              <span className="text-gray-500">لفة {laps.length - i}</span>
              <span className="font-mono">{l}</span>
            </div>
          ))}
        </div>
      )}
      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
    <ShareButtons lang="ar" />
    </div>
  );
}
