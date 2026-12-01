"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useMemo } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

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
  if (weeks < 0) return { label: "Hamile değil", num: 0, range: "" };
  if (weeks <= 13) return { label: "Birinci Trimester", num: 1, range: "1–13. Hafta" };
  if (weeks <= 26) return { label: "İkinci Trimester", num: 2, range: "14–26. Hafta" };
  return { label: "Üçüncü Trimester", num: 3, range: "27. Hafta+" };
}

function calcConceptionDate(lmp: Date, cycleDays: number): Date {
  const ovulationDay = cycleDays - 14;
  return addDays(lmp, ovulationDay);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("tr-TR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const seoContent = [
  "Gebelik Hesaplama Nedir? Gebelik hesaplama aracı (doğum tarihi hesaplayıcı olarak da bilinir), son adet tarihinizin (SAT) ilk gününe dayanarak bebeğinizin tahmini doğum tarihini ve mevcut gebelik haftanızı hesaplar. Naegele Kuralı'nı kullanır — SAT'tan itibaren 280 gün (40 hafta) ekler ve döngü uzunluğunuza göre ayarlama yapar. Doğum tarihinizi ve gebelik yaşınızı bilmek, doğum öncesi ziyaretlerinizi planlamanıza, fetal gelişimi takip etmenize ve doğuma hazırlanmanıza yardımcı olur.",
  "Gebelik Hesaplama Aracı Nasıl Kullanılır? Ücretsiz gebelik hesaplama aracımızı kullanmak çok kolay: son adet tarihinizin (SAT) ilk gününü ve ortalama adet döngüsü uzunluğunuzu (varsayılan 28 gün) girin. Hesapla butonuna tıklayın ve tahmini doğum tarihinizi, kaç haftalık hamile olduğunuzu, trimesterinizi, tahmini gebelik tarihinizi ve doğumunuza kalan günleri anında görün. Araç, sonuçları hafta hafta gebeliğinizi takip edebilmeniz için anlık olarak günceller.",
  "Neden Adwatak'ın Gebelik Hesaplama Aracını Kullanmalısınız? Adwatak'ın gebelik hesaplama aracı %100 ücretsizdir, tamamen tarayıcınızda çalışır (hiçbir veri yüklenmez) ve 21 ila 35 gün arasındaki özel döngü uzunluklarını destekler. Çoğu hesaplayıcı standart 28 günlük bir döngü varsayarken, aracımız daha doğru sonuçlar için değiştirilmiş Naegele Kuralı'nı kullanarak daha uzun veya daha kısa döngüler için ayarlama yapar. İster Suudi Arabistan'da, ister Türkiye'de veya dünyanın herhangi bir yerinde olun, bu araç herkes için çalışır.",
  "Gebelik Trimestrlerini Anlamak Gebelik, her biri yaklaşık 13 hafta olan üç trimestere ayrılır. Birinci Trimester (1-13. haftalar) bebeğin ana organlarının oluştuğu dönemdir. İkinci Trimester (14-26. haftalar) fetal hareketlerin hissedildiği ve bebeğin hızla büyüdüğü dönemdir. Üçüncü Trimester (27. hafta+) bebeğin kilo aldığı ve doğuma hazırlandığı dönemdir. Hangi trimesterde olduğunuzu bilmek, her aşamada ne beklemeniz gerektiğini ve belirli doğum öncesi testlerin ne zaman yapılacağını anlamanıza yardımcı olur.",
];

const faqs = [
  {
    question: "Gebelik hesaplama aracı ne kadar doğrudur?",
    answer: "Aracımız Naegele Kuralı'nı kullanır ve doğumu SAT'tan itibaren 40 hafta (280 gün) olarak tahmin eder. Bu, çoğu gebelik için 1-2 hafta içinde doğrudur. Bebeklerin yalnızca yaklaşık %5'i tam olarak tahmini doğum tarihlerinde doğar. Sağlık uzmanınız, gebeliğin 8-12. haftaları arasında en doğru olan erken ultrason ölçümlerine göre ayarlama yapabilir.",
  },
  {
    question: "Şu anki gebelik haftam nedir?",
    answer: "Gebelik, gebe kalmadan değil, SAT'ın ilk gününden itibaren hesaplanır. Bu, 1. haftanın gebe kalmadan önce başladığı anlamına gelir. Mevcut gebelik yaşınız hafta + gün olarak gösterilir (ör. '16 hafta, 3 gün'). Tam dönem doğum 37 hafta 0 gün ile 41 hafta 6 gün arasında kabul edilir.",
  },
  {
    question: "Adet döngüsü uzunluğu doğum tarihimi nasıl etkiler?",
    answer: "Daha uzun döngüleri olan kadınlar (ör. 35 gün) daha geç yumurtlar, bu nedenle gebelik daha geç oluşur ve doğum tarihi ileriye kayar. Daha kısa döngüleri olan kadınlar (21 gün) daha erken yumurtlar. Aracımız, 280 günlük tabana 28 günden farkı ekleyerek veya çıkararak bunu ayarlar.",
  },
  {
    question: "Bebeğimin cinsiyetini ne zaman öğrenebilirim?",
    answer: "Bebeğin cinsiyetini öğrenmenin en erken yolu, 10. hafta civarında yapılan NIPT kan testidir. Detaylı ultrason (18-22. haftalar) bebeğin pozisyonu uygunsa cinsiyetin genellikle görülebildiği zamandır. Her iki yöntem de kalifiye sağlık uzmanları tarafından yapıldığında oldukça doğrudur.",
  },
  {
    question: "Gebelik hesaplama aracı ücretsiz mi?",
    answer: "Evet! Adwatak'ın gebelik hesaplama aracı tamamen ücretsizdir, kayıt gerektirmez ve hiçbir veri yüklenmez. Tüm hesaplamalar tarayıcınızda gerçekleşir — bilgileriniz cihazınızdan asla ayrılmaz. İhtiyacınız kadar kullanabilirsiniz.",
  },
];

const relatedTools = [
  { title: "Yaş Hesaplama", icon: "🎂", href: "/tr/tools/age-calculator" },
  { title: "Yaş Hesaplama", icon: "🎂", href: "/tr/tools/age-calculator" },
  { title: "BMI Hesaplama", icon: "⚖️", href: "/tr/tools/bmi-calculator" },
  { title: "Kalori Hesaplama", icon: "🔥", href: "/tr/tools/calorie-calculator" },
  { title: "Tarih Farkı Hesaplama", icon: "📆", href: "/tr/tools/date-duration" },
  { title: "İdeal Kilo Hesaplama", icon: "⚖️", href: "/tr/tools/ideal-weight" },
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
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Ana Sayfa","url":"https://adwatak.cloud/tr"},{"name":"Diğer Araçlar","url":"https://adwatak.cloud/tr/category/daily"},{"name":"Gebelik Hesaplama","url":"https://adwatak.cloud/tr/tools/pregnancy-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Diğer Araçlar" categorySlug="daily" toolName="Gebelik Hesaplama" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🤰 Gebelik Hesaplama</h1>
        <p className="text-sm text-gray-500 mb-6">Doğum tarihinizi, gebelik haftanızı ve trimesterinizi hesaplayın</p>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Son Adet Tarihinizin (SAT) ilk günü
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
            Ortalama adet döngüsü: <span className="text-blue-600 font-bold">{cycle} gün</span>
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
            <span>21 gün</span>
            <span>28 gün</span>
            <span>35 gün</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Doğum Tarihimi Hesapla
        </button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200 p-6 text-center">
              <p className="text-xs text-pink-600 font-semibold mb-2 uppercase tracking-wide">Tahmini Doğum Tarihi</p>
              <p className="text-xl font-extrabold text-pink-900">{formatDate(result.dueDate)}</p>
              <p className="text-xs text-pink-500 mt-1">
                {result.daysUntil > 0
                  ? `${result.daysUntil} gün kaldı`
                  : result.daysUntil === 0
                  ? "Doğum tarihiniz bugün!"
                  : `Doğum tarihinizi ${Math.abs(result.daysUntil)} gün geçtiniz`}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 text-center">
              <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">Gebelik Süreniz</p>
              <p className="text-xl font-extrabold text-blue-900">
                {result.weeks} hafta, {result.days} gün
              </p>
              <p className="text-xs text-blue-500 mt-1">SAT'tan itibaren gebelik yaşı</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Trimester</p>
              <p className="text-lg font-bold text-gray-900">{result.trimester.num > 0 ? `${result.trimester.num}. Trimester` : "—"}</p>
              <p className="text-xs text-gray-400">{result.trimester.range}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Tahmini Gebe Kalma Tarihi</p>
              <p className="text-lg font-bold text-gray-900">
                {result.conception.toLocaleDateString("tr-TR", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-400">Yumurtlama gününe göre</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Kalan Hafta</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysUntil > 0 ? Math.ceil(result.daysUntil / 7) : 0}
              </p>
              <p className="text-xs text-gray-400">hafta kaldı</p>
            </div>
          </div>
        </>
      )}

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Bu Hesaplayıcı Nasıl Kullanılır</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>SAT tarihinizi girin — son adet tarihinizin ilk günü</li>
          <li>Döngü uzunluğunu ayarlayın — döngünüz 28 günden farklıysa kaydırıcıyı kullanın</li>
          <li>Hesapla'ya tıklayın — doğum tarihinizi, haftanızı ve trimesterinizi anında görün</li>
          <li>Sonuçları doktorunuzla paylaşın — doğum öncesi bakımınızı planlamak için kullanın</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
