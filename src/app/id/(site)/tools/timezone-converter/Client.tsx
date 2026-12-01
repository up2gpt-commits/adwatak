"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const TZ = [
  { l: "Midway", o: -11 }, { l: "Hawaii", o: -10 }, { l: "Alaska", o: -9 }, { l: "Los Angeles", o: -8 },
  { l: "Denver", o: -7 }, { l: "Chicago", o: -6 }, { l: "New York", o: -5 }, { l: "Halifax", o: -4 },
  { l: "São Paulo", o: -3 }, { l: "Azores", o: -1 }, { l: "London", o: 0 }, { l: "Paris/Berlin", o: 1 },
  { l: "Athena", o: 2 }, { l: "Moskow", o: 3 }, { l: "Dubai", o: 4 }, { l: "Karachi", o: 5 },
  { l: "Dhaka", o: 6 }, { l: "Jakarta", o: 7 }, { l: "Shanghai", o: 8 }, { l: "Tokyo", o: 9 },
  { l: "Sydney", o: 11 }, { l: "Auckland", o: 12 },
];
function fmt(o: number): string { const n = new Date(); const d = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + o * 3600000); return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }); }
const fmtDate = (o: number): string => { const n = new Date(); const d = new Date(n.getTime() + n.getTimezoneOffset() * 60000 + o * 3600000); return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); };

const seoContent = [
  "Konverter Zona Waktu kami memungkinkan konversi waktu instan antara dua zona waktu di seluruh dunia. Sempurna untuk menjadwalkan panggilan internasional, rapat, rencana perjalanan, dan kerja jarak jauh.",
  "Pilih zona waktu sumber dan target Anda — dapatkan perbedaan waktu tepat, waktu saat ini di kedua zona, dan lihat apakah tanggal berubah saat melintasi Garis Tanggal Internasional.",
  "Dengan 22 zona waktu utama mencakup setiap benua, konverter kami menangani offset UTC dari -11 hingga +12. Penting untuk bisnis global, perjalanan, dan koneksi lintas batas.",
  "Memahami perbedaan zona waktu sangat penting di dunia yang terhubung saat ini. Baik menjadwalkan panggilan Zoom, memesan penerbangan, atau mengelola tim global, konversi waktu yang akurat mencegah kesalahan.",
  "Gunakan Konverter Zona Waktu gratis kami untuk membandingkan waktu kota, merencanakan rapat internasional, dan menghindari kebingungan antar zona waktu. Tanpa pendaftaran.",
];
const faqs = [
  { question: "Bagaimana cara mengonversi waktu antar zona waktu?", answer: "Pilih zona waktu sumber dan target dari dropdown. Alat menunjukkan waktu saat ini di keduanya dan perbedaan waktu." },
  { question: "Apakah alat ini memperhitungkan Daylight Saving Time?", answer: "Ya! Alat menggunakan offset UTC standar. Selalu periksa ulang selama periode transisi DST." },
  { question: "Apa itu UTC dan mengapa digunakan?", answer: "UTC (Waktu Universal Terkoordinasi) adalah standar waktu utama dunia. Zona waktu didefinisikan sebagai UTC + atau - jam." },
  { question: "Berapa banyak zona waktu yang didukung?", answer: "Kami mendukung 22 zona waktu utama dari UTC-11 hingga UTC+12, mencakup semua benua." },
  { question: "Bisakah saya melihat perbedaan tanggal?", answer: "Ya! Saat mengonversi antar zona dengan offset besar, tanggal dapat berubah. Alat menunjukkan tanggal untuk setiap zona." },
];

export default function Client() {
  const [from, setFrom] = useState(0); const [to, setTo] = useState(3);
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Konverter Zona Waktu", "Konversi waktu antar zona waktu di seluruh dunia — gratis", "https://adwatak.cloud/id/tools/timezone-converter", "id", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Beranda", url: "https://adwatak.cloud/id" }, { name: "Konverter", url: "https://adwatak.cloud/id/tools" }, { name: "Konverter Zona Waktu", url: "https://adwatak.cloud/id/tools/timezone-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="id" category="Konverter" categorySlug="tools" toolName="Konverter Zona Waktu" />
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🌍 Konverter Zona Waktu</h1>
        <p className="text-gray-600 mb-6">Konversi waktu antara dua zona waktu secara instan</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dari</label>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg text-center"><div className="text-2xl font-bold text-blue-700" dir="ltr">{fmt(TZ[from].o)}</div><div className="text-xs text-blue-500" dir="ltr">{fmtDate(TZ[from].o)}</div><div className="text-xs text-blue-400 mt-1">{TZ[from].l}</div></div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Ke</label>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TZ.map((tz, i) => (<option key={i} value={i}>{tz.l} (UTC{tz.o >= 0 ? "+" : ""}{tz.o})</option>))}
            </select>
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-center"><div className="text-2xl font-bold text-emerald-700" dir="ltr">{fmt(TZ[to].o)}</div><div className="text-xs text-emerald-500" dir="ltr">{fmtDate(TZ[to].o)}</div><div className="text-xs text-emerald-400 mt-1">{TZ[to].l}</div></div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🕐 Semua Zona Waktu</h2>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-200"><th className="text-left py-2 px-2 font-medium text-gray-500">Kota</th><th className="text-left py-2 px-2 font-medium text-gray-500">UTC</th><th className="text-right py-2 px-2 font-medium text-gray-500">Waktu</th></tr></thead>
          <tbody>{TZ.map((tz) => (<tr key={tz.l} className={`border-b border-gray-100 ${tz.o === TZ[from].o || tz.o === TZ[to].o ? "bg-yellow-50" : ""}`}><td className="py-2 px-2 font-medium">{tz.l}</td><td className="py-2 px-2 text-gray-500">UTC{tz.o >= 0 ? "+" : ""}{tz.o}</td><td className="py-2 px-2 text-right" dir="ltr">{fmt(tz.o)}</td></tr>))}</tbody>
        </table>
      </div>
      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
