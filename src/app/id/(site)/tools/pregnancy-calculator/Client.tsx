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
  if (weeks < 0) return { label: "Tidak hamil", num: 0, range: "" };
  if (weeks <= 13) return { label: "Trimester Pertama", num: 1, range: "Minggu 1–13" };
  if (weeks <= 26) return { label: "Trimester Kedua", num: 2, range: "Minggu 14–26" };
  return { label: "Trimester Ketiga", num: 3, range: "Minggu 27+" };
}

function calcConceptionDate(lmp: Date, cycleDays: number): Date {
  const ovulationDay = cycleDays - 14;
  return addDays(lmp, ovulationDay);
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const seoContent = [
  "Apa itu Kalkulator Kehamilan? Kalkulator kehamilan (juga disebut kalkulator tanggal lahir) memperkirakan tanggal lahir bayi Anda dan minggu kehamilan saat ini berdasarkan Hari Pertama Haid Terakhir (HPHT). Menggunakan Aturan Naegele — menambahkan 280 hari (40 minggu) dari HPHT — dan menyesuaikan dengan panjang siklus Anda. Mengetahui tanggal lahir dan usia kehamilan membantu Anda merencanakan kunjungan prenatal, melacak perkembangan janin, dan mempersiapkan persalinan.",
  "Bagaimana Cara Menggunakan Kalkulator Kehamilan? Menggunakan kalkulator kehamilan gratis kami sangat mudah: masukkan hari pertama haid terakhir (HPHT) Anda dan rata-rata panjang siklus (standar 28 hari). Klik Hitung dan segera lihat perkiraan tanggal lahir, berapa minggu kehamilan Anda, trimester saat ini, perkiraan tanggal pembuahan, dan hari tersisa hingga tanggal lahir. Alat ini memperbarui hasil secara real-time sehingga Anda dapat melacak kehamilan minggu demi minggu.",
  "Mengapa Menggunakan Kalkulator Kehamilan Adwatak? Kalkulator kehamilan Adwatak 100% gratis, bekerja sepenuhnya di browser Anda (tidak ada data yang diunggah), dan mendukung panjang siklus khusus dari 21 hingga 35 hari. Sementara kebanyakan kalkulator mengasumsikan siklus standar 28 hari, alat kami menyesuaikan untuk siklus yang lebih panjang atau lebih pendek menggunakan Aturan Naegele yang dimodifikasi untuk hasil yang lebih akurat. Baik Anda di Arab Saudi, Indonesia, atau di mana pun di dunia, alat ini bekerja untuk semua orang.",
  "Memahami Trimester Kehamilan Kehamilan dibagi menjadi tiga trimester, masing-masing sekitar 13 minggu. Trimester Pertama (minggu 1-13) adalah saat organ-organ utama bayi terbentuk. Trimester Kedua (minggu 14-26) adalah saat gerakan janin terasa dan bayi tumbuh dengan cepat. Trimester Ketiga (minggu 27+) adalah saat bayi menambah berat badan dan bersiap untuk lahir. Mengetahui trimester Anda membantu memahami apa yang diharapkan pada setiap tahap dan kapan harus menjadwalkan tes prenatal tertentu.",
];

const faqs = [
  {
    question: "Seberapa akurat kalkulator tanggal lahir kehamilan?",
    answer: "Kalkulator kami menggunakan Aturan Naegele, yang memperkirakan persalinan pada 40 minggu (280 hari) dari HPHT. Ini akurat dalam 1-2 minggu untuk sebagian besar kehamilan. Hanya sekitar 5% bayi lahir tepat pada tanggal perkiraan lahir. Penyedia layanan kesehatan Anda mungkin menyesuaikan berdasarkan pengukuran USG awal, yang paling akurat antara minggu 8-12.",
  },
  {
    question: "Berapa minggu kehamilan saya saat ini?",
    answer: "Kehamilan dihitung dari hari pertama HPHT, bukan dari pembuahan. Ini berarti minggu 1 dimulai sebelum Anda hamil. Usia kehamilan saat ini ditampilkan dalam minggu + hari (mis. '16 minggu, 3 hari'). Persalinan cukup bulan dianggap antara 37 minggu 0 hari dan 41 minggu 6 hari.",
  },
  {
    question: "Bagaimana panjang siklus mempengaruhi tanggal lahir saya?",
    answer: "Wanita dengan siklus lebih panjang (mis. 35 hari) berovulasi lebih lambat, sehingga pembuahan terjadi lebih lambat, mendorong tanggal lahir ke depan. Wanita dengan siklus lebih pendek (21 hari) berovulasi lebih awal. Kalkulator kami menyesuaikan dengan menambahkan atau mengurangi selisih dari 28 hari ke baseline 280 hari.",
  },
  {
    question: "Kapan saya bisa mengetahui jenis kelamin bayi?",
    answer: "Cara paling awal untuk mengetahui jenis kelamin bayi adalah melalui tes darah NIPT sekitar minggu ke-10. USG anatomi (minggu 18-22) adalah saat jenis kelamin biasanya terlihat jika posisi bayi mendukung. Kedua metode sangat akurat jika dilakukan oleh penyedia layanan kesehatan yang berkualifikasi.",
  },
  {
    question: "Apakah kalkulator kehamilan gratis?",
    answer: "Ya! Kalkulator kehamilan Adwatak sepenuhnya gratis tanpa pendaftaran, tanpa pengunggahan data. Semua perhitungan terjadi di browser Anda — informasi Anda tidak pernah meninggalkan perangkat Anda. Anda dapat menggunakannya sebanyak yang Anda butuhkan.",
  },
];

const relatedTools = [
  { title: "Kalkulator Usia", icon: "🎂", href: "/id/tools/age-calculator" },
  { title: "Kalkulator Usia", icon: "🎂", href: "/id/tools/age-calculator" },
  { title: "Kalkulator BMI", icon: "⚖️", href: "/id/tools/bmi-calculator" },
  { title: "Kalkulator Kalori", icon: "🔥", href: "/id/tools/calorie-calculator" },
  { title: "Kalkulator Durasi Tanggal", icon: "📆", href: "/id/tools/date-duration" },
  { title: "Kalkulator Berat Ideal", icon: "⚖️", href: "/id/tools/ideal-weight" },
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
      <StructuredData data={breadcrumbSchema([{"name":"Beranda","url":"https://adwatak.cloud/id"},{"name":"Alat Lainnya","url":"https://adwatak.cloud/id/category/daily"},{"name":"Kalkulator Kehamilan","url":"https://adwatak.cloud/id/tools/pregnancy-calculator"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Alat Lainnya" categorySlug="daily" toolName="Kalkulator Kehamilan" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🤰 Kalkulator Kehamilan</h1>
        <p className="text-sm text-gray-500 mb-6">Hitung tanggal lahir, minggu kehamilan, dan trimester Anda</p>

        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Hari pertama Haid Terakhir (HPHT)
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
            Rata-rata panjang siklus: <span className="text-blue-600 font-bold">{cycle} hari</span>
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
            <span>21 hari</span>
            <span>28 hari</span>
            <span>35 hari</span>
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Hitung Tanggal Lahir Saya
        </button>
      </div>

      {result && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border border-pink-200 p-6 text-center">
              <p className="text-xs text-pink-600 font-semibold mb-2 uppercase tracking-wide">Perkiraan Tanggal Lahir</p>
              <p className="text-xl font-extrabold text-pink-900">{formatDate(result.dueDate)}</p>
              <p className="text-xs text-pink-500 mt-1">
                {result.daysUntil > 0
                  ? `${result.daysUntil} hari lagi`
                  : result.daysUntil === 0
                  ? "Tanggal lahir Anda hari ini!"
                  : `Terlambat ${Math.abs(result.daysUntil)} hari`}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-6 text-center">
              <p className="text-xs text-blue-600 font-semibold mb-2 uppercase tracking-wide">Usia Kehamilan</p>
              <p className="text-xl font-extrabold text-blue-900">
                {result.weeks} minggu, {result.days} hari
              </p>
              <p className="text-xs text-blue-500 mt-1">Usia kehamilan dari HPHT</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Trimester</p>
              <p className="text-lg font-bold text-gray-900">{result.trimester.num > 0 ? `Trimester ${result.trimester.num}` : "—"}</p>
              <p className="text-xs text-gray-400">{result.trimester.range}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Perkiraan Tanggal Pembuahan</p>
              <p className="text-lg font-bold text-gray-900">
                {result.conception.toLocaleDateString("id-ID", { month: "short", day: "numeric", year: "numeric" })}
              </p>
              <p className="text-xs text-gray-400">Berdasarkan hari ovulasi</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
              <p className="text-xs text-gray-500 mb-1">Minggu Tersisa</p>
              <p className="text-lg font-bold text-gray-900">
                {result.daysUntil > 0 ? Math.ceil(result.daysUntil / 7) : 0}
              </p>
              <p className="text-xs text-gray-400">minggu lagi</p>
            </div>
          </div>
        </>
      )}

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Cara Menggunakan Kalkulator Ini</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Masukkan tanggal HPHT — hari pertama haid terakhir Anda</li>
          <li>Sesuaikan panjang siklus — gunakan penggeser jika siklus Anda berbeda dari 28 hari</li>
          <li>Klik Hitung — segera lihat tanggal lahir, minggu, dan trimester Anda</li>
          <li>Bagikan dengan dokter — gunakan hasilnya untuk merencanakan perawatan prenatal</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
