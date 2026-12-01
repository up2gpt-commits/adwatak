"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Pregnancy Calculation Logic ── */

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/*
  Naegele's Rule:
  Due Date = LMP + 280 days (40 weeks)
  Adjusts for cycle length: if cycle is longer/shorter than 28 days
  */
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
  if (weeks < 0) return { label: "Not pregnant", num: 0, range: "" };
  if (weeks <= 13) return { label: "First Trimester", num: 1, range: "Weeks 1–13" };
  if (weeks <= 26) return { label: "Second Trimester", num: 2, range: "Weeks 14–26" };
  return { label: "Third Trimester", num: 3, range: "Week 27+" };
}

function calcConceptionDate(lmp: Date, cycleDays: number): Date {
  // Ovulation typically occurs ~14 days before next period
  const ovulationDay = cycleDays - 14;
  return addDays(lmp, ovulationDay);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const seoContent = [
  "What is a Pregnancy Calculator? A pregnancy calculator (also called a due date calculator or gestation calculator) estimates your baby's due date and current week of pregnancy based on the first day of your Last Menstrual Period (LMP). It uses Naegele's Rule — adding 280 days (40 weeks) from LMP — and adjusts for your specific cycle length. Understanding your due date and current gestational age helps you plan prenatal visits, track fetal development, and prepare for delivery.",
  "How to Use the Pregnancy Due Date Calculator Using our free pregnancy calculator is simple: enter the first day of your last menstrual period (LMP) and your average cycle length (default 28 days). Click Calculate and instantly see your estimated due date, how many weeks pregnant you are, your current trimester, conception date, and days remaining until your due date. The tool updates results in real-time so you can track your pregnancy week by week.",
  "Why Use Adwatak's Pregnancy Calculator? Adwatak's pregnancy calculator is 100% free, works entirely in your browser (no data uploaded), and supports custom cycle lengths from 21 to 35 days. While most calculators assume a standard 28-day cycle, our tool adjusts for longer or shorter cycles using the modified Naegele's Rule for more accurate results. Whether you're in Saudi Arabia, UAE, Turkey, Indonesia, or anywhere in the world, this tool works for everyone.",
  "Understanding Pregnancy Trimesters Pregnancy is divided into three trimesters, each approximately 13 weeks long. The First Trimester (weeks 1-13) is when the baby's major organs form. The Second Trimester (weeks 14-26) is when fetal movement is felt and the baby grows rapidly. The Third Trimester (week 27+ ) is when the baby gains weight and prepares for birth. Knowing your trimester helps you understand what to expect at each stage and when to schedule specific prenatal tests.",
];

const faqs = [
  {
    question: "How accurate is the pregnancy due date calculator?",
    answer:
      "Our calculator uses Naegele's Rule, which estimates delivery at 40 weeks (280 days) from LMP. This is accurate within 1-2 weeks for most pregnancies. Only about 5% of babies arrive exactly on their due date — the estimate gives a target window. Your healthcare provider may adjust based on early ultrasound measurements, which are most accurate between weeks 8-12.",
  },
  {
    question: "What is my current week of pregnancy?",
    answer:
      "Pregnancy is calculated from the first day of your LMP, not from conception. This means week 1 starts before you even conceive. Your current gestational age is shown in weeks + days (e.g., '16 weeks, 3 days'). Full-term delivery is considered between 37 weeks 0 days and 41 weeks 6 days, with 40 weeks being the standard due date.",
  },
  {
    question: "How does cycle length affect my due date?",
    answer:
      "Women with longer cycles (e.g., 35 days) ovulate later, so conception occurs later, pushing the due date forward. Women with shorter cycles (e.g., 21 days) ovulate earlier. Our calculator adjusts for this by adding or subtracting the difference from 28 days to the 280-day baseline. If you're unsure of your cycle length, 28 days is a safe default.",
  },
  {
    question: "When will I know my baby's sex?",
    answer:
      "The earliest you can find out baby's sex is through a non-invasive prenatal test (NIPT) blood test around week 10. An anatomy scan (ultrasound) at weeks 18-22 is when sex is typically visible if the baby is positioned well. Both methods are highly accurate when performed by qualified healthcare providers.",
  },
  {
    question: "What pregnancy symptoms should I expect each week?",
    answer:
      "Every pregnancy is unique, but common symptoms include: First Trimester — fatigue, nausea (morning sickness), breast tenderness, food aversions. Second Trimester — increased energy, baby movements (quickening), round ligament pain. Third Trimester — back pain, Braxton Hicks contractions, frequent urination, swelling. Always consult your healthcare provider about any concerning symptoms.",
  },
  {
    question: "Is the pregnancy calculator free?",
    answer:
      "Yes! Adwatak's pregnancy calculator is completely free to use with no registration, no signup, and no data uploads. All calculations happen in your browser — your information never leaves your device. You can use it as many times as you need for yourself or to help others.",
  },
];

const relatedTools = [
  { title: "Date Duration Calculator", icon: "📆", href: "/en/tools/date-duration" },
  { title: "Age Calculator", icon: "🎂", href: "/en/tools/age-calculator" },
  { title: "BMI Calculator", icon: "⚖️", href: "/en/tools/bmi-calculator" },
  { title: "Calorie Calculator", icon: "🔥", href: "/en/tools/calorie-calculator" },
  { title: "Date Duration Calculator", icon: "📆", href: "/en/tools/date-duration" },
  { title: "Ideal Weight Calculator", icon: "⚖️", href: "/en/tools/ideal-weight" },
];

export default function PregnancyCalculator() {
  const today = new Date();
  const defaultLmp = new Date(today);
  defaultLmp.setDate(today.getDate() - 84); // ~12 weeks ago as default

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

    return {
      dueDate: due,
      weeks: weeksP.weeks,
      days: weeksP.days,
      trimester: tri,
      conception,
      daysUntil,
    };
  }, [lmp, cycle, calculated]);

  const handleCalculate = () => setCalculated((p) => !p);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"Other Tools","url":"https://adwatak.cloud/en/category/daily"},{"name":"Pregnancy Calculator","url":"https://adwatak.cloud/en/tools/pregnancy-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Other Tools" categorySlug="daily" toolName="Pregnancy Calculator" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🤰 Pregnancy Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Calculate your due date, current week, and trimester</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            First day of your Last Menstrual Period (LMP)
          </label>
          <input
            type="date"
            value={lmp}
            onChange={(e) => { setLmp(e.target.value); setCalculated(true); }}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-blue-400"
          />
        </div>

        {/* Cycle Length */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Average cycle length: <span className="text-blue-600 font-bold">{cycle} days</span>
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
            <span>21 days</span>
            <span>28 days</span>
            <span>35 days</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Calculate My Due Date
        </button>
      </div>

      {result && (
        <>
          {/* Due Date Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200 p-6 text-center">
              <p className="text-xs text-pink-600 font-semibold mb-2 uppercase tracking-wide">Estimated Due Date</p>
              <p className="text-xl font-extrabold text-pink-900">{formatDate(result.dueDate)}</p>
              <p className="text-xs text-pink-500 mt-1">
                {result.daysUntil > 0
                  ? `${result.daysUntil} days remaining`
                  : result.daysUntil === 0
                  ? "Your due date is today!"
                  : `${Math.abs(result.daysUntil)} days past due date`}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 text-center">
              <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">You Are</p>
              <p className="text-xl font-extrabold text-blue-900">
                {result.weeks} weeks, {result.days} days pregnant
              </p>
              {result.weeks < 0 ? (
                <p className="text-xs text-blue-500 mt-1">LMP date is in the future</p>
              ) : (
                <p className="text-xs text-blue-500 mt-1">Gestational age from LMP</p>
              )}
            </div>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Trimester</p>
              <p className="text-lg font-bold text-gray-900">
                {result.trimester.num > 0 ? `${result.trimester.num}${result.trimester.num === 1 ? "st" : result.trimester.num === 2 ? "nd" : "rd"}` : "—"}
              </p>
              <p className="text-xs text-gray-400">{result.trimester.range}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Conception Date (est.)</p>
              <p className="text-lg font-bold text-gray-900">
                {result.conception.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-400">Based on ovulation day</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Weeks Until Due</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysUntil > 0 ? Math.ceil(result.daysUntil / 7) : 0}
              </p>
              <p className="text-xs text-gray-400">weeks remaining</p>
            </div>
          </div>
        </>
      )}

      {/* How to use section */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 How to Use This Calculator</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Enter your LMP date — the first day of your last menstrual period</li>
          <li>Adjust cycle length — use the slider if your cycle differs from 28 days</li>
          <li>Click Calculate — instantly see your due date, current week, trimester, and more</li>
          <li>Share with your doctor — use the results to plan your prenatal care schedule</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
