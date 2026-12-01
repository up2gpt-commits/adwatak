"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

type Gender = "male" | "female";
type Frame = "small" | "medium" | "large";

interface Result { formula: string; weight: number; range: string; }

function calculateIdealWeight(height: number, gender: Gender, frame: Frame, age: number): Result[] {
  const h = height; const base = h - 152.4;
  let devine: number, robinson: number, miller: number, hamwi: number;
  if (gender === "male") { devine = 50 + 2.3 * base / 2.54; robinson = 52 + 1.9 * base / 2.54; miller = 56.2 + 1.41 * base / 2.54; hamwi = 48 + 2.7 * base / 2.54; }
  else { devine = 45.5 + 2.3 * base / 2.54; robinson = 49 + 1.7 * base / 2.54; miller = 53.1 + 1.36 * base / 2.54; hamwi = 45.5 + 2.2 * base / 2.54; }
  hamwi *= { small: 0.9, medium: 1.0, large: 1.1 }[frame];
  const ageAdj = age > 50 ? 1.02 : age > 30 ? 1.0 : 0.98;
  [devine, robinson, miller, hamwi] = [devine, robinson, miller, hamwi].map(v => v * ageAdj);
  return [
    { formula: "Devine (1974)", weight: Math.round(devine * 10) / 10, range: `${Math.round(devine * 0.9 * 10) / 10} - ${Math.round(devine * 1.1 * 10) / 10}` },
    { formula: "Robinson (1983)", weight: Math.round(robinson * 10) / 10, range: `${Math.round(robinson * 0.9 * 10) / 10} - ${Math.round(robinson * 1.1 * 10) / 10}` },
    { formula: "Miller (1983)", weight: Math.round(miller * 10) / 10, range: `${Math.round(miller * 0.9 * 10) / 10} - ${Math.round(miller * 1.1 * 10) / 10}` },
    { formula: "Hamwi (1964)", weight: Math.round(hamwi * 10) / 10, range: `${Math.round(hamwi * 0.9 * 10) / 10} - ${Math.round(hamwi * 1.1 * 10) / 10}` },
  ];
}

const seoContent = [
  "Kalkulator Berat Badan Ideal kami menggunakan empat formula medis terpercaya — Devine, Robinson, Miller, dan Hamwi — untuk memperkirakan rentang berat badan sehat Anda berdasarkan jenis kelamin, tinggi, usia, dan ukuran rangka.",
  "Masukkan data Anda: pilih pria atau wanita, masukkan tinggi dalam cm, usia, dan pilih ukuran rangka (kecil, sedang, besar). Dapatkan hasil instan dari keempat metode secara bersamaan.",
  "Formula Devine (1974) umum digunakan di pengaturan klinis untuk dosis obat. Robinson (1983) dan Miller (1983) menawarkan kalkulasi yang disempurnakan. Hamwi (1964) mempertimbangkan ukuran rangka untuk estimasi personal.",
  "Mengetahui berat badan ideal membantu Anda menetapkan tujuan kebugaran realistis, memantau risiko kesehatan, dan menjaga gaya hidup seimbang. Ini adalah panduan — bukan target absolut.",
  "Gunakan kalkulator gratis kami untuk membandingkan hasil antar formula. Berat ideal bervariasi antar individu; konsultasikan dengan profesional kesehatan untuk penilaian menyeluruh.",
];

const faqs = [
  { question: "Apa itu berat badan ideal?", answer: "Berat badan ideal adalah perkiraan rentang berat yang dianggap optimal untuk kesehatan berdasarkan tinggi, jenis kelamin, dan ukuran rangka. Ini adalah panduan umum, bukan target pasti." },
  { question: "Formula mana yang paling akurat?", answer: "Tidak ada satu formula yang paling akurat secara universal. Devine umum di pengaturan klinis. Hamwi menyesuaikan ukuran rangka. Kalkulator kami menampilkan keempatnya." },
  { question: "Bagaimana ukuran rangka mempengaruhi berat ideal?", answer: "Ukuran rangka mencerminkan struktur tulang — rangka kecil biasanya lebih ringan, rangka besar lebih berat. Formula Hamwi menyesuaikan ±10% berdasarkan rangka yang dipilih." },
  { question: "Bisakah digunakan untuk anak-anak atau atlet?", answer: "Alat ini untuk dewasa 18+. Atlet dengan massa otot tinggi mungkin mendapat hasil yang tampak kelebihan berat badan. Anak-anak harus menggunakan grafik pertumbuhan persentil." },
  { question: "Mengapa hasil berbeda antar formula?", answer: "Setiap formula diturunkan dari studi populasi berbeda di waktu berbeda. Perbedaan adalah normal — rentang keempat formula memberikan perspektif lebih luas tentang berat sehat." },
];

export default function Client() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<string>("175");
  const [age, setAge] = useState<string>("30");
  const [frame, setFrame] = useState<Frame>("medium");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleCalc = () => {
    const h = parseFloat(height); const a = parseInt(age) || 30;
    if (!h || h < 100 || h > 250) return;
    setResults(calculateIdealWeight(h, gender, frame, a)); setShow(true);
  };

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Pengukur Berat Badan Ideal", "Hitung berat badan ideal Anda menggunakan formula Devine, Robinson, Miller, dan Hamwi — gratis", "https://adwatak.cloud/id/tools/ideal-weight", "id", "Health")} />
      <StructuredData data={breadcrumbSchema([{ name: "Beranda", url: "https://adwatak.cloud/id" }, { name: "Alat Kesehatan", url: "https://adwatak.cloud/id/tools" }, { name: "Pengukur Berat Badan Ideal", url: "https://adwatak.cloud/id/tools/ideal-weight" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="id" category="Kalkulator Keuangan" categorySlug="tools" toolName="Pengukur Berat Badan Ideal" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">⚖️ Pengukur Berat Badan Ideal</h1>
        <p className="text-gray-600 mb-6">Hitung berat badan ideal Anda dengan 4 formula terpercaya</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Kelamin</label>
            <div className="flex gap-2">
              <button onClick={() => setGender("male")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "male" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👨 Pria</button>
              <button onClick={() => setGender("female")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👩 Wanita</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ukuran Rangka</label>
            <div className="flex gap-2">
              {([["small", "Kecil"], ["medium", "Sedang"], ["large", "Besar"]] as [Frame, string][]).map(([f, label]) => (
                <button key={f} onClick={() => setFrame(f)} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${frame === f ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tinggi (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="100" max="250" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Usia</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" max="120" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <button onClick={handleCalc} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Hitung Berat Ideal</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Hasil</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-600">Formula</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Berat Ideal (kg)</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Rentang Sehat (kg)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">{r.formula}</td>
                    <td className="py-3 px-2 text-right font-bold text-blue-600">{r.weight}</td>
                    <td className="py-3 px-2 text-right text-gray-600">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">* Hasil adalah perkiraan. Konsultasikan dengan profesional kesehatan untuk saran medis.</p>
        </div>
      )}
      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
