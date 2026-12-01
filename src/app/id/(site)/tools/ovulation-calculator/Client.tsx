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
      ? { name: "Hari Ovulasi", description: "Peak fertility — egg released today!", color: "green" }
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
  "Kalkulator ovulasi adalah alat yang ampuh bagi siapa pun yang sedang mencoba untuk hamil (TTC), membantu Anda menentukan hari-hari paling subur dalam setiap siklus. Dengan cukup memasukkan hari pertama haid terakhir (LMP) dan panjang siklus rata-rata Anda, kalkulator akan memperkirakan kapan ovulasi kemungkinan terjadi. Pengetahuan ini sangat penting karena mengatur waktu hubungan intim selama jendela subur secara dramatis meningkatkan peluang kehamilan. Tidak seperti perkiraan, kalkulator ovulasi memberikan prediksi yang dipersonalisasi berdasarkan pola siklus unik Anda, membuat perencanaan keluarga lebih tepat dan tidak terlalu stres.",
  "Jendela subur didefinisikan sebagai lima hari sebelum ovulasi ditambah hari ovulasi itu sendiri. Sperma dapat bertahan hidup di saluran reproduksi wanita hingga lima hari, sementara sel telur tetap hidup hanya sekitar 12-24 jam setelah dilepaskan. Oleh karena itu, melakukan hubungan intim selama enam hari ini memaksimalkan peluang pembuahan. Kalkulator ovulasi bekerja dengan mengurangi 14 hari dari total panjang siklus Anda (fase luteal) untuk memperkirakan hari ovulasi, kemudian menyoroti jendela subur sesuai dengan itu. Misalnya, dengan siklus 28 hari, ovulasi biasanya terjadi sekitar hari ke-14, menjadikan hari ke-10-14 sebagai periode puncak kesuburan.",
  "Meskipun kalkulator ovulasi adalah titik awal yang bagus, menggabungkannya dengan metode pelacakan lainnya meningkatkan akurasi. Memantau suhu tubuh basal (BBT) dengan termometer khusus dapat mengonfirmasi ovulasi setelah terjadi, karena suhu sedikit meningkat pasca-ovulasi. Mengamati perubahan lendir serviks—mencari konsistensi yang jernih, elastis, seperti putih telur—menandakan kesuburan yang mendekat. Kit prediktor ovulasi (OPK) mendeteksi lonjakan hormon luteinizing (LH) yang terjadi 24-36 jam sebelum ovulasi. Mengintegrasikan metode ini dengan kalkulator memberi Anda pandangan komprehensif tentang siklus Anda, memungkinkan Anda mengidentifikasi pola dan mengonfirmasi hari subur dengan keyakinan lebih besar.",
  "Menggunakan kalkulator ovulasi menawarkan banyak manfaat bagi pasangan yang sedang TTC. Ini mengurangi kecemasan akan peluang yang terlewatkan dengan memetakan hari-hari terbaik untuk mencoba dengan jelas. Ini juga membantu Anda memahami siklus menstruasi Anda dengan lebih baik, memberdayakan Anda untuk mengenali ketidakteraturan dan mencari nasihat medis jika diperlukan. Bagi mereka dengan siklus teratur, prediksinya sangat andal, sementara bahkan wanita dengan siklus yang sedikit tidak teratur dapat menggunakan alat ini untuk mengamati tren. Pada akhirnya, kalkulator ovulasi adalah langkah pertama yang gratis, mudah diakses, dan non-invasif menuju pencapaian kehamilan, mendukung perjalanan Anda dengan wawasan berbasis data.",
];

const faqs = [
  {
    question: "Apa itu kalkulator ovulasi dan bagaimana cara kerjanya?",
    answer: "Kalkulator ovulasi adalah alat online yang memperkirakan hari-hari paling subur Anda berdasarkan informasi siklus menstruasi Anda. Anda memasukkan hari pertama haid terakhir dan panjang siklus rata-rata Anda. Kemudian menggunakan panjang fase luteal tipikal (sekitar 14 hari) untuk memprediksi kapan ovulasi akan terjadi dan menyoroti jendela subur, yang mencakup lima hari sebelum ovulasi dan hari ovulasi itu sendiri.",
  },
  {
    question: "Apa itu jendela subur dan mengapa penting?",
    answer: "Jendela subur adalah periode enam hari ketika hubungan intim paling mungkin menghasilkan kehamilan: lima hari sebelum ovulasi dan hari ovulasi. Sperma dapat hidup hingga lima hari di saluran reproduksi, dan sel telur bertahan sekitar 12-24 jam. Mengatur waktu berhubungan seks selama jendela ini memaksimalkan peluang sperma bertemu sel telur.",
  },
  {
    question: "Bisakah saya menggunakan kalkulator ovulasi jika siklus saya tidak teratur?",
    answer: "Ya, tetapi prediksinya mungkin kurang akurat. Untuk siklus tidak teratur, kalkulator masih memberikan perkiraan berdasarkan panjang siklus rata-rata, tetapi sebaiknya dikombinasikan dengan metode pelacakan lain seperti grafik BBT, observasi lendir serviks, atau OPK untuk menentukan ovulasi dengan lebih andal.",
  },
  {
    question: "Bagaimana cara melacak ovulasi dengan suhu tubuh basal (BBT)?",
    answer: "Ukur suhu Anda dengan termometer basal setiap pagi sebelum bangun dari tempat tidur. Catat pembacaan setiap hari. Kenaikan suhu berkelanjutan sekitar 0,5°F (0,3°C) selama tiga hari menunjukkan bahwa ovulasi telah terjadi. BBT mengonfirmasi ovulasi setelah fakta, jadi berguna untuk mengidentifikasi pola dari waktu ke waktu.",
  },
  {
    question: "Apa itu perubahan lendir serviks dan apa indikasinya?",
    answer: "Lendir serviks berubah sepanjang siklus Anda. Sekitar waktu ovulasi, menjadi jernih, licin, dan elastis, menyerupai putih telur mentah. Lendir berkualitas subur ini membantu sperma bertahan hidup dan bergerak. Mencatat perubahan ini dapat membantu Anda mengidentifikasi hari-hari paling subur bersama dengan kalkulator ovulasi.",
  },
  {
    question: "Bagaimana cara kerja kit prediktor ovulasi (OPK)?",
    answer: "OPK mendeteksi lonjakan hormon luteinizing (LH) dalam urin Anda, yang biasanya terjadi 24-36 jam sebelum ovulasi. Tes positif menunjukkan bahwa ovulasi sudah dekat, menjadikannya alat pelengkap yang sangat baik untuk kalkulator ovulasi untuk mengatur waktu hubungan intim selama jendela subur.",
  },
];

const relatedTools = [
  { title: "Kalkulator Kehamilan", icon: "🤰", href: "/id/tools/pregnancy-calculator" },
  { title: "Kalkulator BMI", icon: "⚖️", href: "/id/tools/bmi-calculator" },
  { title: "Kalkulator Kalori", icon: "🔥", href: "/id/tools/calorie-calculator" },
  { title: "Kalkulator Usia", icon: "🎂", href: "/id/tools/age-calculator" },
  { title: "Kalkulator Tanggal", icon: "📆", href: "/id/tools/date-duration" },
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
      <StructuredData data={breadcrumbSchema([{"name":"Beranda","url":"https://adwatak.cloud/id"},{"name":"Alat Lainnya","url":"https://adwatak.cloud/id/category/daily"},{"name":"Kalkulator Ovulasi","url":"https://adwatak.cloud/id/tools/ovulation-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Alat Lainnya" categorySlug="daily" toolName="Kalkulator Ovulasi" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💡 Kalkulator Ovulasi</h1>
                <p className="text-sm text-gray-500 mb-6">Lacak masa subur Anda – ketahui hari paling subur Anda</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Hari pertama Haid Terakhir (LMP)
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
            Rata-rata panjang siklus: <span className="text-rose-600 font-bold">{cycle} days</span>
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
          Hitung Hari Subur Saya
        </button>
      </div>

      {result && (
        <>
          {/* Current Status Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-200 p-6 text-center">
              <p className="text-xs text-rose-600 font-semibold mb-2 uppercase tracking-wide">
                Fase Siklus Saat Ini
              </p>
              <p className="text-lg font-extrabold text-rose-900 mb-1">{result.phase.name}</p>
              <p className="text-xs text-rose-500">{result.phase.description}</p>
              <p className="text-xs text-gray-400 mt-2">Day {result.cycleDay} of {result.cycleLength}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <p className="text-xs text-emerald-600 font-semibold mb-2 uppercase tracking-wide">
                Hari Ovulasi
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
              5 hari sebelum ovulasi + hari ovulasi (jendela konsepsi puncak)
            </p>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Haid Berikutnya</p>
              <p className="text-sm font-bold text-gray-900">{formatDateShort(result.nextPeriod)}</p>
              <p className="text-xs text-gray-400">
                {result.daysToPeriod > 0
                  ? `${result.daysToPeriod} days`
                  : "Expected soon"}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Hari Siklus</p>
              <p className="text-lg font-bold text-gray-900">Day {result.cycleDay}</p>
              <p className="text-xs text-gray-400">of {result.cycleLength}-day cycle</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Hari Menuju Ovulasi</p>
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
          <li>Masukkan tanggal LMP — hari pertama haid terakhir Anda</li>
          <li><strong>Set your cycle length</strong> — use the slider (21\u201345 days, default 28)</li>
          <li>Klik Hitung — lihat masa subur, hari ovulasi, dan fase siklus</li>
          <li>Rencanakan — lakukan hubungan intim selama masa subur untuk peluang terbaik</li>
          <li>Lacak setiap siklus — hitung ulang setelah setiap haid</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
