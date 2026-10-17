"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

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
      ? { name: "يوم الإباضة", description: "Peak fertility — egg released today!", color: "green" }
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
  "حاسبة الإباضة هي أداة قوية لأي شخص يحاول الحمل، حيث تساعدك على تحديد أكثر أيامك خصوبة في كل دورة. بمجرد إدخال اليوم الأول من آخر دورة شهرية ومتوسط طول دورتك، تقوم الحاسبة بتقدير موعد حدوث الإباضة. هذه المعرفة ضرورية لأن توقيت الجماع خلال نافذة الخصوبة يزيد بشكل كبير من فرص الحمل. على عكس التخمين، توفر حاسبة الإباضة توقعات شخصية بناءً على أنماط دورتك الفريدة، مما يجعل تنظيم الأسرة أكثر دقة وأقل إجهادًا.",
  "تُعرف نافذة الخصوبة بأنها الأيام الخمسة التي تسبق الإباضة بالإضافة إلى يوم الإباضة نفسه. يمكن للحيوانات المنوية البقاء على قيد الحياة في الجهاز التناسلي الأنثوي لمدة تصل إلى خمسة أيام، بينما تظل البويضة قابلة للحياة لمدة 12-24 ساعة فقط بعد إطلاقها. لذلك، فإن ممارسة الجماع خلال هذه الأيام الستة يزيد من فرصة الإخصاب. تعمل حاسبة الإباضة عن طريق طرح 14 يومًا من إجمالي طول دورتك (المرحلة الأصفرية) لتقدير يوم الإباضة، ثم تسليط الضوء على نافذة الخصوبة وفقًا لذلك. على سبيل المثال، مع دورة مدتها 28 يومًا، تحدث الإباضة عادةً حوالي اليوم 14، مما يجعل الأيام 10-14 فترة ذروة الخصوبة.",
  "بينما تعد حاسبة الإباضة نقطة انطلاق رائعة، فإن دمجها مع طرق تتبع أخرى يعزز الدقة. يمكن أن يؤكد مراقبة درجة حرارة الجسم الأساسية (BBT) باستخدام مقياس حرارة خاص حدوث الإباضة بعد حدوثها، حيث ترتفع درجات الحرارة قليلاً بعد الإباضة. تشير مراقبة تغيرات مخاط عنق الرحم - البحث عن قوام شفاف ومطاطي يشبه بياض البيض - إلى اقتراب الخصوبة. تكتشف مجموعات توقع الإباضة (OPKs) زيادة هرمون اللوتين (LH) التي تحدث قبل الإباضة بـ 24-36 ساعة. يمنحك دمج هذه الطرق مع الحاسبة رؤية شاملة لدورتك، مما يتيح لك تحديد الأنماط وتأكيد أيام الخصوبة بثقة أكبر.",
  "يوفر استخدام حاسبة الإباضة فوائد عديدة للأزواج الذين يحاولون الحمل. فهي تقلل من القلق بشأن الفرص الضائعة من خلال تحديد أفضل الأيام للمحاولة بوضوح. كما تساعدك على فهم دورتك الشهرية بشكل أفضل، مما يمكنك من التعرف على الاضطرابات وطلب المشورة الطبية إذا لزم الأمر. بالنسبة لأولئك اللواتي لديهن دورات منتظمة، تكون التوقعات موثوقة للغاية، بينما يمكن حتى للنساء ذوات الدورات غير المنتظمة قليلاً استخدام الأداة لمراقبة الاتجاهات. في النهاية، حاسبة الإباضة هي خطوة أولى مجانية وسهلة الوصول وغير جراحية نحو تحقيق الحمل، وتدعم رحلتك برؤى قائمة على البيانات.",
];

const faqs = [
  {
    question: "ما هي حاسبة الإباضة وكيف تعمل؟",
    answer: "حاسبة الإباضة هي أداة عبر الإنترنت تقدر أكثر أيامك خصوبة بناءً على معلومات دورتك الشهرية. تقوم بإدخال اليوم الأول من آخر دورة شهرية ومتوسط طول دورتك. ثم تستخدم طول المرحلة الأصفرية النموذجي (حوالي 14 يومًا) للتنبؤ بموعد حدوث الإباضة وتسلط الضوء على نافذة الخصوبة، والتي تشمل الأيام الخمسة التي تسبق الإباضة ويوم الإباضة نفسه.",
  },
  {
    question: "ما هي نافذة الخصوبة ولماذا هي مهمة؟",
    answer: "نافذة الخصوبة هي فترة الستة أيام التي يكون فيها الجماع أكثر عرضة لإحداث الحمل: الأيام الخمسة التي تسبق الإباضة ويوم الإباضة. يمكن للحيوانات المنوية أن تعيش حتى خمسة أيام في الجهاز التناسلي، وتعيش البويضة حوالي 12-24 ساعة. توقيت الجماع خلال هذه النافذة يزيد من فرص التقاء الحيوان المنوي بالبويضة.",
  },
  {
    question: "هل يمكنني استخدام حاسبة الإباضة إذا كانت دورتي غير منتظمة؟",
    answer: "نعم، ولكن قد تكون التوقعات أقل دقة. بالنسبة للدورات غير المنتظمة، لا تزال الحاسبة تقدم تقديرًا بناءً على متوسط طول الدورة، ولكن من الأفضل دمجها مع طرق تتبع أخرى مثل رسم بياني لدرجة حرارة الجسم الأساسية، أو مراقبة مخاط عنق الرحم، أو مجموعات توقع الإباضة لتحديد الإباضة بشكل أكثر موثوقية.",
  },
  {
    question: "كيف أتتبع الإباضة باستخدام درجة حرارة الجسم الأساسية (BBT)؟",
    answer: "قومي بقياس درجة حرارتك باستخدام مقياس حرارة أساسي كل صباح قبل النهوض من السرير. سجلي القراءات يوميًا. يشير الارتفاع المستمر في درجة الحرارة بحوالي 0.5 درجة فهرنهايت (0.3 درجة مئوية) لمدة ثلاثة أيام إلى حدوث الإباضة. تؤكد درجة حرارة الجسم الأساسية الإباضة بعد حدوثها، لذا فهي مفيدة لتحديد الأنماط بمرور الوقت.",
  },
  {
    question: "ما هي تغيرات مخاط عنق الرحم وماذا تشير؟",
    answer: "يتغير مخاط عنق الرحم طوال دورتك. حوالي وقت الإباضة، يصبح شفافًا وزلقًا ومطاطيًا، يشبه بياض البيض النيء. يساعد هذا المخاط عالي الخصوبة الحيوانات المنوية على البقاء والانتقال. يمكن أن تساعدك ملاحظة هذه التغييرات في تحديد أكثر أيامك خصوبة إلى جانب حاسبة الإباضة.",
  },
  {
    question: "كيف تعمل مجموعات توقع الإباضة (OPKs)؟",
    answer: "تكتشف مجموعات توقع الإباضة زيادة هرمون اللوتين (LH) في البول، والتي تحدث عادة قبل الإباضة بـ 24-36 ساعة. يشير الاختبار الإيجابي إلى أن الإباضة وشيكة، مما يجعلها أداة تكميلية ممتازة لحاسبة الإباضة لتوقيت الجماع خلال نافذة الخصوبة.",
  },
];

const relatedTools = [
  { title: "حاسبة الحمل", icon: "🤰", href: "/tools/pregnancy-calculator" },
  { title: "حاسبة BMI", icon: "⚖️", href: "/tools/bmi-calculator" },
  { title: "حاسبة السعرات", icon: "🔥", href: "/tools/calorie-calculator" },
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
  { title: "حاسبة المدة", icon: "📆", href: "/tools/date-duration" },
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
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"أدوات أخرى","url":"https://adwatak.cloud/category/daily"},{"name":"حاسبة الإباضة","url":"https://adwatak.cloud/tools/ovulation-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="أخرى" categorySlug="daily" toolName="حاسبة الإباضة" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💡 حاسبة الإباضة</h1>
                <p className="text-sm text-gray-500 mb-6">تتبعي أيام الخصوبة لديك – اعرفي أكثر أيامك خصوبة</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            اليوم الأول من آخر دورة شهرية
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
            متوسط طول الدورة: <span className="text-rose-600 font-bold">{cycle} days</span>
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
          احسبي أيام الخصوبة
        </button>
      </div>

      {result && (
        <>
          {/* Current Status Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-200 p-6 text-center">
              <p className="text-xs text-rose-600 font-semibold mb-2 uppercase tracking-wide">
                مرحلة الدورة الحالية
              </p>
              <p className="text-lg font-extrabold text-rose-900 mb-1">{result.phase.name}</p>
              <p className="text-xs text-rose-500">{result.phase.description}</p>
              <p className="text-xs text-gray-400 mt-2">Day {result.cycleDay} of {result.cycleLength}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <p className="text-xs text-emerald-600 font-semibold mb-2 uppercase tracking-wide">
                يوم الإباضة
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
              5 أيام قبل الإباضة + يوم الإباضة (أعلى فرصة للحمل)
            </p>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">الدورة القادمة</p>
              <p className="text-sm font-bold text-gray-900">{formatDateShort(result.nextPeriod)}</p>
              <p className="text-xs text-gray-400">
                {result.daysToPeriod > 0
                  ? `${result.daysToPeriod} days`
                  : "Expected soon"}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">يوم الدورة</p>
              <p className="text-lg font-bold text-gray-900">Day {result.cycleDay}</p>
              <p className="text-xs text-gray-400">of {result.cycleLength}-day cycle</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">الأيام المتبقية للإباضة</p>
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
          <li>أدخلي تاريخ LMP — اليوم الأول من آخر دورة شهرية</li>
          <li><strong>Set your cycle length</strong> — use the slider (21\u201345 days, default 28)</li>
          <li>اضغطي على احسب — شاهدي نافذة الخصوبة ويوم الإباضة والمرحلة</li>
          <li>اخططي وفقًا لذلك — مارسي العلاقة خلال نافذة الخصوبة لأفضل فرصة</li>
          <li>تتبعي كل دورة — أعيدي الحساب بعد كل دورة</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
