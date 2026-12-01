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
      ? { name: "Yumurtlama Günü", description: "Peak fertility — egg released today!", color: "green" }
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
  "Yumurtlama hesaplayıcı, hamile kalmaya çalışan herkes için güçlü bir araçtır ve her döngüde en doğurgan günlerinizi belirlemenize yardımcı olur. Son adet döneminizin ilk gününü ve ortalama döngü uzunluğunuzu girerek, hesaplayıcı yumurtlamanın ne zaman gerçekleşeceğini tahmin eder. Bu bilgi çok önemlidir çünkü doğurganlık penceresi sırasında ilişki zamanlaması hamilelik şansını önemli ölçüde artırır. Tahmin yürütmenin aksine, yumurtlama hesaplayıcı benzersiz döngü modellerinize dayalı kişiselleştirilmiş bir öngörü sunarak aile planlamasını daha kesin ve daha az stresli hale getirir.",
  "Doğurganlık penceresi, yumurtlamadan önceki beş gün artı yumurtlama gününün kendisi olarak tanımlanır. Sperm, kadın üreme sisteminde beş güne kadar hayatta kalabilirken, yumurta serbest bırakıldıktan sonra yalnızca yaklaşık 12-24 saat canlı kalır. Bu nedenle, bu altı gün boyunca ilişkiye girmek döllenme fırsatını en üst düzeye çıkarır. Yumurtlama hesaplayıcı, yumurtlama gününü tahmin etmek için döngünüzün toplam uzunluğundan (luteal faz) 14 gün çıkararak çalışır ve ardından doğurganlık penceresini buna göre vurgular. Örneğin, 28 günlük bir döngüde yumurtlama genellikle 14. gün civarında gerçekleşir ve 10-14. günler en yoğun doğurganlık dönemi olur.",
  "Yumurtlama hesaplayıcı harika bir başlangıç noktası olsa da, diğer takip yöntemleriyle birleştirmek doğruluğu artırır. Özel bir termometre ile bazal vücut sıcaklığını (BBT) izlemek, yumurtlamadan sonra sıcaklıklar hafifçe yükseldiği için yumurtlamayı gerçekleştikten sonra doğrulayabilir. Servikal mukus değişikliklerini gözlemlemek - berrak, esnek, yumurta akı benzeri kıvam aramak - yaklaşan doğurganlığı işaret eder. Yumurtlama tahmin kitleri (OPK'ler), yumurtlamadan 24-36 saat önce meydana gelen luteinize edici hormon (LH) artışını tespit eder. Bu yöntemleri bir hesaplayıcı ile entegre etmek, döngünüzün kapsamlı bir görünümünü sağlayarak modelleri belirlemenize ve doğurgan günleri daha büyük bir güvenle onaylamanıza olanak tanır.",
  "Yumurtlama hesaplayıcı kullanmak, hamile kalmaya çalışan çiftler için sayısız fayda sunar. Denenecek en iyi günleri net bir şekilde haritalayarak kaçırılan fırsatların kaygısını azaltır. Ayrıca adet döngünüzü daha iyi anlamanıza yardımcı olarak düzensizlikleri tanımanızı ve gerekirse tıbbi yardım almanızı sağlar. Düzenli döngüleri olanlar için tahminler oldukça güvenilirdir, hafif düzensiz döngüleri olan kadınlar bile eğilimleri gözlemlemek için aracı kullanabilir. Sonuç olarak, yumurtlama hesaplayıcı, hamileliğe ulaşma yolunda ücretsiz, erişilebilir ve invaziv olmayan bir ilk adımdır ve yolculuğunuzu veri odaklı içgörülerle destekler.",
];

const faqs = [
  {
    question: "Yumurtlama hesaplayıcı nedir ve nasıl çalışır?",
    answer: "Yumurtlama hesaplayıcı, adet döngüsü bilgilerinize dayanarak en doğurgan günlerinizi tahmin eden çevrimiçi bir araçtır. Son adetinizin ilk gününü ve ortalama döngü uzunluğunuzu girersiniz. Daha sonra, yumurtlamanın ne zaman gerçekleşeceğini tahmin etmek için tipik luteal faz uzunluğunu (yaklaşık 14 gün) kullanır ve yumurtlamadan önceki beş gün ile yumurtlama gününü içeren doğurganlık penceresini vurgular.",
  },
  {
    question: "Doğurganlık penceresi nedir ve neden önemlidir?",
    answer: "Doğurganlık penceresi, ilişkinin hamilelikle sonuçlanma olasılığının en yüksek olduğu altı günlük dönemdir: yumurtlamadan önceki beş gün ve yumurtlama günü. Sperm üreme sisteminde beş güne kadar yaşayabilir ve yumurta yaklaşık 12-24 saat hayatta kalır. Bu pencere sırasında ilişki zamanlaması, spermin yumurtayla buluşma şansını en üst düzeye çıkarır.",
  },
  {
    question: "Döngülerim düzensizse yumurtlama hesaplayıcı kullanabilir miyim?",
    answer: "Evet, ancak tahminler daha az doğru olabilir. Düzensiz döngüler için hesaplayıcı yine de ortalama döngü uzunluğuna dayalı bir tahmin sağlar, ancak yumurtlamayı daha güvenilir bir şekilde belirlemek için BBT grafiği, servikal mukus gözlemi veya OPK'ler gibi diğer takip yöntemleriyle birleştirmek en iyisidir.",
  },
  {
    question: "Bazal vücut sıcaklığı (BBT) ile yumurtlamayı nasıl takip ederim?",
    answer: "Her sabah yataktan çıkmadan önce bazal bir termometre ile ateşinizi ölçün. Okumaları günlük olarak kaydedin. Üç gün boyunca yaklaşık 0,5°F (0,3°C) sürekli bir sıcaklık artışı, yumurtlamanın gerçekleştiğini gösterir. BBT, yumurtlamayı gerçekleştikten sonra onaylar, bu nedenle zaman içindeki modelleri belirlemek için yararlıdır.",
  },
  {
    question: "Servikal mukus değişiklikleri nelerdir ve neyi gösterir?",
    answer: "Servikal mukus döngünüz boyunca değişir. Yumurtlama zamanı civarında berrak, kaygan ve esnek hale gelir, çiğ yumurta akına benzer. Bu doğurgan kaliteli mukus, spermin hayatta kalmasına ve hareket etmesine yardımcı olur. Bu değişiklikleri not etmek, bir yumurtlama hesaplayıcı ile birlikte en doğurgan günlerinizi belirlemenize yardımcı olabilir.",
  },
  {
    question: "Yumurtlama tahmin kitleri (OPK'ler) nasıl çalışır?",
    answer: "OPK'ler, genellikle yumurtlamadan 24-36 saat önce meydana gelen idrardaki luteinize edici hormon (LH) artışını tespit eder. Pozitif bir test, yumurtlamanın yakın olduğunu gösterir ve bu da onu doğurganlık penceresi sırasında ilişki zamanlaması için bir yumurtlama hesaplayıcıya mükemmel bir tamamlayıcı araç haline getirir.",
  },
];

const relatedTools = [
  { title: "Gebelik Hesaplama", icon: "🤰", href: "/tr/tools/pregnancy-calculator" },
  { title: "VKİ Hesaplama", icon: "⚖️", href: "/tr/tools/bmi-calculator" },
  { title: "Kalori Hesaplama", icon: "🔥", href: "/tr/tools/calorie-calculator" },
  { title: "Yaş Hesaplama", icon: "🎂", href: "/tr/tools/age-calculator" },
  { title: "Tarih Hesaplama", icon: "📆", href: "/tr/tools/date-duration" },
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
      <StructuredData data={breadcrumbSchema([{"name":"Ana Sayfa","url":"https://adwatak.cloud/tr"},{"name":"Diğer Araçlar","url":"https://adwatak.cloud/tr/category/daily"},{"name":"Yumurtlama Hesaplayıcı","url":"https://adwatak.cloud/tr/tools/ovulation-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Diğer Araçlar" categorySlug="daily" toolName="Yumurtlama Hesaplama" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💡 Yumurtlama Hesaplama</h1>
                <p className="text-sm text-gray-500 mb-6">Doğurganlık pencerenizi takip edin – en verimli günlerinizi öğrenin</p>

        {/* LMP Date */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Son adet döneminizin ilk günü (SAT)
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
            Ortalama döngü uzunluğu: <span className="text-rose-600 font-bold">{cycle} days</span>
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
          Doğurgan Günlerimi Hesapla
        </button>
      </div>

      {result && (
        <>
          {/* Current Status Card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl border border-rose-200 p-6 text-center">
              <p className="text-xs text-rose-600 font-semibold mb-2 uppercase tracking-wide">
                Mevcut Döngü Evresi
              </p>
              <p className="text-lg font-extrabold text-rose-900 mb-1">{result.phase.name}</p>
              <p className="text-xs text-rose-500">{result.phase.description}</p>
              <p className="text-xs text-gray-400 mt-2">Day {result.cycleDay} of {result.cycleLength}</p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <p className="text-xs text-emerald-600 font-semibold mb-2 uppercase tracking-wide">
                Yumurtlama Günü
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
              Yumurtlamadan 5 gün önce + yumurtlama günü (en yüksek gebelik aralığı)
            </p>
          </div>

          {/* More Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Sonraki Adet</p>
              <p className="text-sm font-bold text-gray-900">{formatDateShort(result.nextPeriod)}</p>
              <p className="text-xs text-gray-400">
                {result.daysToPeriod > 0
                  ? `${result.daysToPeriod} days`
                  : "Expected soon"}
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Döngü Günü</p>
              <p className="text-lg font-bold text-gray-900">Day {result.cycleDay}</p>
              <p className="text-xs text-gray-400">of {result.cycleLength}-day cycle</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Yumurtlamaya Kalan Gün</p>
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
          <li>SAT tarihinizi girin — son adet döneminizin ilk günü</li>
          <li><strong>Set your cycle length</strong> — use the slider (21\u201345 days, default 28)</li>
          <li>Hesapla'ya tıklayın — doğurganlık pencerenizi ve yumurtlama gününü görün</li>
          <li>Buna göre plan yapın — en iyi şans için doğurganlık penceresinde ilişkiye girin</li>
          <li>Her döngüyü takip edin — her adetten sonra yeniden hesaplayın</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
