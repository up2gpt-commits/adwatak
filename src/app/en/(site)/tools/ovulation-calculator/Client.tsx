"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Ovulation Calculation Logic ── */

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function daysBetween(a: Date, b: Date): number {
  const ms = b.getTime() - a.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

/**
 * Standard ovulation estimation:
 * Ovulation occurs ~14 days BEFORE the next period.
 * For a cycle of N days: ovulation day ≈ cycle_length - 14 (from LMP start)
 * Fertile window = 5 days before ovulation + ovulation day
 */
function calcOvulationDay(lmp: Date, cycleDays: number): Date {
  // Ovulation typically 14 days before next period, so day = cycle_length - 14
  const ovulationOffset = cycleDays - 14;
  return addDays(lmp, ovulationOffset);
}

function calcNextPeriod(lmp: Date, cycleDays: number): Date {
  return addDays(lmp, cycleDays);
}

function getFertileWindow(ovulationDay: Date): { start: Date; end: Date } {
  return {
    start: addDays(ovulationDay, -5),
    end: ovulationDay,
  };
}

function getCurrentCycleDay(lmp: Date, today: Date): number {
  const diff = daysBetween(lmp, today);
  return Math.max(0, diff) + 1; // day 1 = LMP day
}

interface CyclePhase {
  name: string;
  description: string;
  color: string;
}

function getCyclePhase(lmp: Date, ovulationDay: Date, today: Date, cycleDays: number): CyclePhase {
  const daysSinceLmp = daysBetween(lmp, today);
  const daysToOvulation = daysBetween(today, ovulationDay);
  const nextPeriod = calcNextPeriod(lmp, cycleDays);
  const daysToPeriod = daysBetween(today, nextPeriod);

  if (daysSinceLmp < 0) return { name: "Pre-cycle", description: "Before cycle start", color: "gray" };
  if (daysToPeriod <= 0) return { name: "Period", description: "Menstruation phase", color: "red" };

  // Check if in fertile window
  const fertileStart = addDays(ovulationDay, -5);
  const fertileEnd = ovulationDay;
  if (daysSinceLmp >= daysBetween(lmp, fertileStart) && daysSinceLmp <= daysBetween(lmp, fertileEnd)) {
    return daysSinceLmp === daysBetween(lmp, ovulationDay)
      ? { name: "Ovulation Day", description: "Peak fertility — egg released today!", color: "green" }
      : { name: "Fertile Window", description: "High fertility — best time for conception", color: "emerald" };
  }

  if (daysToOvulation > 0) return { name: "Follicular Phase", description: "Preparing for ovulation", color: "blue" };
  if (daysToOvulation < 0) return { name: "Luteal Phase", description: "Post-ovulation — waiting for next period", color: "purple" };

  return { name: "Unknown", description: "", color: "gray" };
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatDateShort(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const seoContent = [
  "An ovulation calculator is a powerful tool for anyone trying to conceive (TTC), helping you pinpoint your most fertile days each cycle. By simply entering the first day of your last menstrual period (LMP) and your average cycle length, the calculator estimates when ovulation is likely to occur. This knowledge is crucial because timing intercourse during the fertile window dramatically increases the chances of pregnancy. Unlike guesswork, an ovulation calculator provides a personalized prediction based on your unique cycle patterns, making family planning more precise and less stressful.",
  "The fertile window is defined as the five days leading up to ovulation plus the day of ovulation itself. Sperm can survive in the female reproductive tract for up to five days, while the egg remains viable for only about 12\u201324 hours after release. Therefore, having intercourse during these six days maximizes the opportunity for fertilization. The ovulation calculator works by subtracting 14 days from the total length of your cycle (the luteal phase) to estimate ovulation day, then highlights the fertile window accordingly. For example, with a 28-day cycle, ovulation typically occurs around day 14, making days 10\u201314 the peak fertility period.",
  "While an ovulation calculator is a great starting point, combining it with other tracking methods boosts accuracy. Monitoring basal body temperature (BBT) with a special thermometer can confirm ovulation after it happens, as temperatures rise slightly post-ovulation. Observing cervical mucus changes\u2014looking for clear, stretchy, egg-white-like consistency\u2014signals approaching fertility. Ovulation predictor kits (OPKs) detect the luteinizing hormone (LH) surge that occurs 24\u201336 hours before ovulation. Integrating these methods with a calculator gives you a comprehensive view of your cycle, allowing you to identify patterns and confirm fertile days with greater confidence.",
  "Using an ovulation calculator offers numerous benefits for TTC couples. It reduces the anxiety of missed opportunities by clearly mapping out the best days to try. It also helps you understand your menstrual cycle better, empowering you to recognize irregularities and seek medical advice if needed. For those with regular cycles, the predictions are highly reliable, while even women with slightly irregular cycles can use the tool to observe trends. Ultimately, an ovulation calculator is a free, accessible, and non-invasive first step toward achieving pregnancy, supporting your journey with data-driven insights.",
];

const faqs = [
  {
    question: "What is an ovulation calculator and how does it work?",
    answer: "An ovulation calculator is an online tool that estimates your most fertile days based on your menstrual cycle information. You input the first day of your last period and your average cycle length. It then uses the typical luteal phase length (about 14 days) to predict when ovulation will occur and highlights the fertile window, which includes the five days before ovulation and the day of ovulation itself.",
  },
  {
    question: "What is the fertile window and why is it important?",
    answer: "The fertile window is the six-day period when intercourse is most likely to result in pregnancy: the five days before ovulation and the day of ovulation. Sperm can live up to five days in the reproductive tract, and the egg survives about 12\u201324 hours. Timing sex during this window maximizes the chances of sperm meeting the egg.",
  },
  {
    question: "Can I use an ovulation calculator if my cycles are irregular?",
    answer: "Yes, but predictions may be less accurate. For irregular cycles, the calculator still provides an estimate based on average cycle length, but it's best to combine it with other tracking methods like BBT charting, cervical mucus observation, or OPKs to pinpoint ovulation more reliably.",
  },
  {
    question: "How do I track ovulation with basal body temperature (BBT)?",
    answer: "Take your temperature with a basal thermometer every morning before getting out of bed. Record the readings daily. A sustained temperature rise of about 0.5\u00b0F (0.3\u00b0C) for three days indicates that ovulation has occurred. BBT confirms ovulation after the fact, so it's useful for identifying patterns over time.",
  },
  {
    question: "What are cervical mucus changes and what do they indicate?",
    answer: "Cervical mucus changes throughout your cycle. Around ovulation, it becomes clear, slippery, and stretchy, resembling raw egg whites. This fertile-quality mucus helps sperm survive and travel. Noting these changes can help you identify your most fertile days alongside an ovulation calculator.",
  },
  {
    question: "How do ovulation predictor kits (OPKs) work?",
    answer: "OPKs detect the surge in luteinizing hormone (LH) in your urine, which typically occurs 24\u201336 hours before ovulation. A positive test indicates that ovulation is imminent, making it an excellent complementary tool to an ovulation calculator for timing intercourse during the fertile window.",
  },
];

const relatedTools = [
  { title: "Pregnancy Calculator", icon: "\uD83E\uDD30", href: "/en/tools/pregnancy-calculator" },
  { title: "BMI Calculator", icon: "\u2696\uFE0F", href: "/en/tools/bmi-calculator" },
  { title: "Calorie Calculator", icon: "🔥", href: "/en/tools/calorie-calculator" },
  { title: "Age Calculator", icon: "\uD83C\uDF82", href: "/en/tools/age-calculator" },
  { title: "Date Duration Calculator", icon: "📆", href: "/en/tools/date-duration" },
];

export default function OvulationCalculator() {
  const today = new Date();
  const defaultLmp = new Date(today);
  defaultLmp.setDate(today.getDate() - 14); // ~14 days ago = day 14 of a 28-day cycle

  const [lmp, setLmp] = useState(defaultLmp.toISOString().split("T")[0]);
  const [cycle, setCycle] = useState(28);
  const [calculated, setCalculated] = useState(true);

  const result = useMemo(() => {
    if (!lmp) return null;
    const lmpDate = new Date(lmp + "T12:00:00");
    const now = new Date();
    const ovulationDay = calcOvulationDay(lmpDate, cycle);
    const fertileWindow = getFertileWindow(ovulationDay);
    const nextPeriod = calcNextPeriod(lmpDate, cycle);
    const cycleDay = getCurrentCycleDay(lmpDate, now);
    const phase = getCyclePhase(lmpDate, ovulationDay, now, cycle);
    const daysToOvulation = daysBetween(now, ovulationDay);
    const daysToPeriod = daysBetween(now, nextPeriod);

    return {
      ovulationDay,
      fertileStart: fertileWindow.start,
      fertileEnd: fertileWindow.end,
      nextPeriod,
      cycleDay,
      phase,
      daysToOvulation,
      daysToPeriod,
      cycleLength: cycle,
    };
  }, [lmp, cycle, calculated]);

  const handleCalculate = () => setCalculated((p) => !p);

  const isDateValid = (dateString: string) => {
    if (!dateString) return false;
    const d = new Date(dateString + "T12:00:00");
    return !isNaN(d.getTime());
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"Other Tools","url":"https://adwatak.cloud/en/category/daily"},{"name":"Ovulation Calculator","url":"https://adwatak.cloud/en/tools/ovulation-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Other Tools" categorySlug="daily" toolName="Ovulation Calculator" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💡 Ovulation Calculator</h1>
        <p className="text-sm text-gray-500 mb-6">Track your fertile window — find your most fertile days</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            First day of your Last Menstrual Period (LMP)
          </label>
          <input
            type="date"
            value={lmp}
            onChange={(e) => { setLmp(e.target.value); setCalculated(true); }}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none focus:border-rose-400"
          />
        </div>

        {/* Cycle Length */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Average cycle length: <span className="text-rose-600 font-bold">{cycle} days</span>
          </label>
          <input
            type="range"
            min={21}
            max={45}
            value={cycle}
            onChange={(e) => { setCycle(Number(e.target.value)); setCalculated(true); }}
            className="w-full accent-rose-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>21 days</span>
            <span>28 days</span>
            <span>35 days</span>
            <span>45 days</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-rose-500 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-rose-600 transition-colors"
        >
          Calculate My Fertile Days
        </button>
      </div>

      {result && (
        <>
          {/* Current Status Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-200 p-6 text-center">
              <p className="text-xs text-rose-600 font-semibold mb-2 uppercase tracking-wide">
                Current Cycle Phase
              </p>
              <p className="text-lg font-extrabold text-rose-900 mb-1">{result.phase.name}</p>
              <p className="text-xs text-rose-500">{result.phase.description}</p>
              <p className="text-xs text-gray-400 mt-2">Day {result.cycleDay} of {result.cycleLength}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <p className="text-xs text-emerald-600 font-semibold mb-2 uppercase tracking-wide">
                Ovulation Day
              </p>
              <p className="text-lg font-extrabold text-emerald-900">{formatDateShort(result.ovulationDay)}</p>
              <p className="text-xs text-emerald-500 mt-1">
                {result.daysToOvulation > 0
                  ? `${result.daysToOvulation} days away`
                  : result.daysToOvulation === 0
                  ? "Today!"
                  : `${Math.abs(result.daysToOvulation)} days ago`}
              </p>
            </div>
          </div>

          {/* Fertile Window */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-4 text-center">
            <p className="text-xs text-amber-600 font-semibold mb-2 uppercase tracking-wide">
              \uD83C\uDF3B Fertile Window
            </p>
            <p className="text-lg font-extrabold text-amber-900">
              {formatDateShort(result.fertileStart)} \u2013 {formatDateShort(result.fertileEnd)}
            </p>
            <p className="text-xs text-amber-600 mt-1">
              5 days before ovulation + ovulation day (peak conception window)
            </p>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Next Period</p>
              <p className="text-sm font-bold text-gray-900">{formatDateShort(result.nextPeriod)}</p>
              <p className="text-xs text-gray-400">
                {result.daysToPeriod > 0
                  ? `${result.daysToPeriod} days`
                  : "Expected soon"}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Cycle Day</p>
              <p className="text-lg font-bold text-gray-900">Day {result.cycleDay}</p>
              <p className="text-xs text-gray-400">of {result.cycleLength}-day cycle</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Days Until Ovulation</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysToOvulation > 0 ? result.daysToOvulation : result.daysToOvulation === 0 ? "Today!" : "Passed"}
              </p>
              <p className="text-xs text-gray-400">
                {result.daysToOvulation > 0 ? "days remaining" : ""}
              </p>
            </div>
          </div>
        </>
      )}

      {/* How to use section */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 How to Use This Calculator</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li><strong>Enter your LMP date</strong> — the first day of your last menstrual period</li>
          <li><strong>Set your cycle length</strong> — use the slider (21\u201345 days, default 28)</li>
          <li><strong>Click Calculate</strong> — instantly see your fertile window, ovulation day, and cycle phase</li>
          <li><strong>Plan accordingly</strong> — time intercourse during the fertile window for best chances</li>
          <li><strong>Track each cycle</strong> — re-calculate after each period to stay on top of your fertility</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
