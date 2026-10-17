"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

/* ── Pregnancy Calculation Logic (same as EN) ── */

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function calcDueDate(lmp: Date, cycleDays: number): Date {
  const adjustment = cycleDays - 28;
  return addDays(lmp, 280 + adjustment);
}

function calcWeeksPregnant(lmp: Date, today: Date): { weeks: number; days: number } {
  const diff = daysBetween(lmp, today);
  const weeks = Math.floor(diff / 7);
  const days = diff % 7;
  return { weeks: Math.max(0, weeks), days: Math.max(0, days) };
}

function getTrimester(weeks: number): { label: string; num: number; range: string } {
  if (weeks < 0) return { label: "غير حامل", num: 0, range: "" };
  if (weeks <= 13) return { label: "الثلث الأول", num: 1, range: "الأسبوع 1–13" };
  if (weeks <= 26) return { label: "الثلث الثاني", num: 2, range: "الأسبوع 14–26" };
  return { label: "الثلث الثالث", num: 3, range: "الأسبوع 27+" };
}

function calcConceptionDate(lmp: Date, cycleDays: number): Date {
  const ovulationDay = cycleDays - 14;
  return addDays(lmp, ovulationDay);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("ar-SA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const seoContent = [
  "ما هي حاسبة الحمل؟ حاسبة الحمل (وتسمى أيضاً حاسبة موعد الولادة) تقدّر موعد ولادة طفلك وأسبوع الحمل الحالي بناءً على أول يوم من آخر دورة شهرية (LMP). تستخدم قاعدة Naegele — إضافة 280 يوماً (40 أسبوعاً) من LMP — مع تعديل حسب طول دورتك الشهرية. معرفة موعد الولادة وعمر الحمل يساعدك في تخطيط زيارات ما قبل الولادة ومتابعة نمو الجنين والاستعداد للولادة.",
  "كيف تستخدمين حاسبة الحمل؟ استخدام حاسبة الحمل مجانية وسهل: أدخلي أول يوم من آخر دورة شهرية (LMP) وطول دورتك المعتاد (الافتراضي 28 يوماً). اضغطي احسب لترى فوراً موعد الولادة المتوقع، عدد أسابيع الحمل الحالي، الثلث الذي أنتِ فيه، تاريخ الإخصاب التقريبي، والأيام المتبقية حتى موعد الولادة. الحاسبة تحدث النتائج تلقائياً.",
  "لماذا تستخدمين حاسبة الحمل من أدواتك؟ حاسبة الحمل من أدواتك مجانية 100%، تعمل بالكامل في متصفحك (لا يتم رفع أي بيانات)، وتدعم أطوال دورات من 21 إلى 35 يوماً. بينما تفترض معظم الحاسبات دورة 28 يوماً، أداتنا تضبط للدورات الأطول أو الأقصر باستخدام قاعدة Naegele المعدلة لنتائج أكثر دقة. سواء كنت في السعودية أو الإمارات أو أي مكان في العالم، هذه الأداة تناسب الجميع.",
  "فهم مراحل الحمل (الثلوثات) ينقسم الحمل إلى ثلاثة أثلاث (ثلوثات)، كل منها حوالي 13 أسبوعاً. الثلث الأول (الأسابيع 1-13) تتكون فيه أعضاء الطفل الرئيسية. الثلث الثاني (الأسابيع 14-26) تشعرين بحركة الجنين وينمو بسرعة. الثلث الثالث (الأسبوع 27+) يكتسب الطفل الوزن ويستعد للولادة. معرفة الثلث الذي أنتِ فيه يساعدك على فهم ما تتوقعينه في كل مرحلة ومتى تجري الفحوصات المناسبة.",
];

const faqs = [
  {
    question: "ما مدى دقة حاسبة موعد الولادة؟",
    answer: "تستخدم حاسبتنا قاعدة Naegele، التي تقدر الولادة في 40 أسبوعاً (280 يوماً) من LMP. هذا دقيق في حدود 1-2 أسبوع لمعظم حالات الحمل. حوالي 5% فقط من الأطفال يولدون في تاريخهم المحدد بالضبط. قد يعدل مقدم الرعاية الصحية الموعد بناءً على قياسات الموجات فوق الصوتية المبكرة (الأكثر دقة بين الأسبوع 8-12).",
  },
  {
    question: "ما هو أسبوع حملي الحالي؟",
    answer: "يُحسب الحمل من أول يوم من آخر دورة شهرية، وليس من الإخصاب. هذا يعني أن الأسبوع 1 يبدأ قبل الإخصاب. يُظهر عمر الحمل الحالي بالأسابيع + الأيام (مثل '16 أسبوعاً، 3 أيام'). تعتبر الولادة في الوقت الطبيعي بين 37 أسبوعاً و 41 أسبوعاً و 6 أيام.",
  },
  {
    question: "كيف يؤثر طول الدورة على موعد الولادة؟",
    answer: "النساء ذوات الدورات الأطول (مثل 35 يوماً) يحدث التبويض عندهن متأخراً، لذا يتأخر الإخصاب وموعد الولادة. النساء ذوات الدورات الأقصر (21 يوماً) يحدث التبويض مبكراً. تعدل حاسبتنا لذلك بإضافة أو طرح الفرق من 28 يوماً إلى أساس 280 يوماً.",
  },
  {
    question: "متى يمكنني معرفة جنس الطفل؟",
    answer: "أقرب وقت لمعرفة جنس الطفل هو من خلال فحص الدم NIPT حوالي الأسبوع 10. الفحص بالموجات فوق الصوتية (الأسابيع 18-22) هو الوقت الذي يكون فيه الجنس واضحاً إذا كان وضع الطفل مناسباً. كلتا الطريقتين دقيقتان.",
  },
  {
    question: "هل حاسبة الحمل مجانية؟",
    answer: "نعم! حاسبة الحمل من أدواتك مجانية تماماً بدون تسجيل ولا رفع بيانات. جميع الحسابات تتم في متصفحك — معلوماتك لا تترك جهازك أبداً. يمكنك استخدامها عدة مرات كما تريدين.",
  },
];

const relatedTools = [
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
  { title: "حاسبة BMI", icon: "⚖️", href: "/tools/bmi-calculator" },
  { title: "حاسبة السعرات", icon: "🔥", href: "/tools/calorie-calculator" },
  { title: "حاسبة المدة", icon: "📆", href: "/tools/date-duration" },
  { title: "حاسبة الوزن المثالي", icon: "⚖️", href: "/tools/ideal-weight" },
];

export default function PregnancyCalculator() {
  const today = new Date();
  const defaultLmp = new Date(today);
  defaultLmp.setDate(today.getDate() - 84);

  const [lmp, setLmp] = useState(defaultLmp.toISOString().split("T")[0]);
  const [cycle, setCycle] = useState(28);
  const [calculated, setCalculated] = useState(true);

  const result = useMemo(() => {
    if (!lmp) return null;
    const lmpDate = new Date(lmp + "T12:00:00");
    const now = new Date();
    const due = calcDueDate(lmpDate, cycle);
    const weeksP = calcWeeksPregnant(lmpDate, now);
    const tri = getTrimester(weeksP.weeks);
    const conception = calcConceptionDate(lmpDate, cycle);
    const daysUntil = daysBetween(now, due);
    return { dueDate: due, weeks: weeksP.weeks, days: weeksP.days, trimester: tri, conception, daysUntil };
  }, [lmp, cycle, calculated]);

  const handleCalculate = () => setCalculated((p) => !p);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6" dir="rtl">
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"أدوات أخرى","url":"https://adwatak.cloud/category/daily"},{"name":"حاسبة الحمل","url":"https://adwatak.cloud/tools/pregnancy-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="أدوات أخرى" categorySlug="daily" toolName="حاسبة الحمل" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🤰 حاسبة الحمل</h1>
        <p className="text-sm text-gray-500 mb-6">احسبي موعد الولادة وأسبوع الحمل الحالي والثلث</p>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            أول يوم من آخر دورة شهرية (LMP)
          </label>
          <input
            type="date"
            value={lmp}
            onChange={(e) => { setLmp(e.target.value); setCalculated(true); }}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-blue-400"
          />
        </div>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            متوسط طول الدورة: <span className="text-blue-600 font-bold">{cycle} يوم</span>
          </label>
          <input
            type="range"
            min={21}
            max={35}
            value={cycle}
            onChange={(e) => { setCycle(Number(e.target.value)); setCalculated(true); }}
            className="w-full accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>21 يوم</span>
            <span>28 يوم</span>
            <span>35 يوم</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          احسبي موعد الولادة
        </button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200 p-6 text-center">
              <p className="text-xs text-pink-600 font-semibold mb-2 uppercase tracking-wide">موعد الولادة المتوقع</p>
              <p className="text-xl font-extrabold text-pink-900">{formatDate(result.dueDate)}</p>
              <p className="text-xs text-pink-500 mt-1" dir="ltr">
                {result.daysUntil > 0
                  ? `${result.daysUntil} يوماً متبقياً`
                  : result.daysUntil === 0
                  ? "موعد ولادتك اليوم!"
                  : `تجاوزت الموعد ب ${Math.abs(result.daysUntil)} يوماً`}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 text-center">
              <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">عمر الحمل</p>
              <p className="text-xl font-extrabold text-blue-900">
                {result.weeks} أسبوعاً، {result.days} يوماً
              </p>
              <p className="text-xs text-blue-500 mt-1">عمر الحمل من LMP</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">الثلث</p>
              <p className="text-lg font-bold text-gray-900">{result.trimester.num > 0 ? `${result.trimester.num}` : "—"}</p>
              <p className="text-xs text-gray-400">{result.trimester.range}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">تاريخ الإخصاب (تقريباً)</p>
              <p className="text-lg font-bold text-gray-900">
                {result.conception.toLocaleDateString("ar-SA", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-400">بناءً على يوم التبويض</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">الأسابيع المتبقية</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysUntil > 0 ? Math.ceil(result.daysUntil / 7) : 0}
              </p>
              <p className="text-xs text-gray-400">أسبوعاً متبقياً</p>
            </div>
          </div>
        </>
      )}

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 كيف تستخدمين هذه الحاسبة</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pr-5 space-y-1">
          <li>أدخلي تاريخ LMP — أول يوم من آخر دورة شهرية</li>
          <li>اضبطي طول الدورة — استخدمي الشريط إذا كانت دورتك مختلفة عن 28 يوماً</li>
          <li>اضغطي احسب — شاهد فوراً موعد الولادة والأسبوع الحالي والثلث</li>
          <li>شاركي النتائج مع طبيبك — استخدمي النتائج لتخطيط رعاية ما قبل الولادة</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
