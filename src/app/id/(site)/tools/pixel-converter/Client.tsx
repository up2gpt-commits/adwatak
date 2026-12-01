"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

interface Result { pixels: number; inches: number; cm: number; mm: number; points: number; picas: number; }
function convertPixel(px: number, dpi: number): Result {
  return { pixels: px, inches: px / dpi, cm: (px / dpi) * 2.54, mm: (px / dpi) * 25.4, points: px * 72 / dpi, picas: px * 6 / dpi };
}
const seoContent = [
  "Konverter Piksel kami memungkinkan konversi instan piksel ke sentimeter, inci, milimeter, point, dan pica pada DPI berapa pun. Penting untuk desainer web, seniman grafis, dan profesional cetak.",
  "Cukup masukkan nilai piksel, atur DPI — standar 72 untuk web, 300 untuk cetak — dan dapatkan dimensi fisik presisi di semua unit utama secara bersamaan.",
  "Memahami konversi piksel-ke-fisik sangat penting untuk desain web responsif, ukuran gambar, tata letak dokumen, dan memastikan grafis Anda tampil benar di layar dan media cetak.",
  "DPI (titik per inci) menentukan berapa banyak piksel dalam satu inci. Pada 300 DPI, gambar 900px tercetak 3 inci. Pada 72 DPI (layar standar), 900px yang sama tampil 12,5 inci.",
  "Gunakan Konverter Piksel gratis kami untuk mockup desain, tata letak cetak, ukuran ikon, CSS media queries, atau proyek apa pun yang memerlukan konversi piksel-ke-fisik akurat.",
];
const faqs = [
  { question: "Apa itu DPI dan mengapa penting?", answer: "DPI (Titik per Inci) menentukan seberapa rapat piksel dikemas. DPI tinggi = cetakan lebih tajam. Web menggunakan 72 DPI, cetak 300 DPI. Mengubah DPI mengubah ukuran fisik tanpa mengubah jumlah piksel." },
  { question: "Bagaimana cara mengonversi piksel ke sentimeter?", answer: "Bagi piksel dengan DPI untuk mendapatkan inci, lalu kalikan dengan 2,54. Contoh: 900px ÷ 300 DPI × 2,54 = 7,62 cm. Konverter kami melakukannya instan untuk DPI apa pun." },
  { question: "Berapa DPI standar untuk desain web?", answer: "72 DPI adalah standar tradisional untuk layar web. Namun layar modern (Retina) menggunakan 144-300 DPI. Gunakan konverter kami untuk melihat skala desain Anda pada pengaturan DPI berbeda." },
  { question: "Bisakah saya mengonversi piksel untuk desain cetak?", answer: "Ya! Cetak biasanya menggunakan 300 DPI. Masukkan dimensi piksel dan atur DPI ke 300 untuk melihat ukuran cetak tepat dalam inci atau sentimeter. Cocok untuk brosur, selebaran, dan poster." },
  { question: "Apa perbedaan PPI dan DPI?", answer: "PPI (Piksel per Inci) untuk layar, DPI (Titik per Inci) untuk cetak. Sering digunakan bergantian. Konverter kami bekerja untuk keduanya." },
];
export default function Client() {
  const [pixels, setPixels] = useState<string>("100"); const [dpi, setDpi] = useState<string>("72");
  const [results, setResults] = useState<Result[] | null>(null); const [show, setShow] = useState(false);
  const handleConvert = () => { const px = parseFloat(pixels); const d = parseFloat(dpi); if (!px || px < 0 || !d || d < 1) return; setResults([convertPixel(px, d)]); setShow(true); };
  const presets = [[72, "Web (72 DPI)"], [96, "Windows (96)"], [144, "Retina (144)"], [300, "Cetak (300)"], [600, "Resolusi Tinggi (600)"]];
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Konverter Piksel", "Konversi piksel ke cm, inci, mm, point, dan pica pada DPI berapa pun — gratis", "https://adwatak.cloud/id/tools/pixel-converter", "id", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Beranda", url: "https://adwatak.cloud/id" }, { name: "Konverter", url: "https://adwatak.cloud/id/tools" }, { name: "Konverter Piksel", url: "https://adwatak.cloud/id/tools/pixel-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="id" category="Konverter" categorySlug="tools" toolName="Konverter Piksel" />
      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🔲 Konverter Piksel</h1>
        <p className="text-gray-600 mb-6">Konversi piksel ke unit fisik — cm, inci, mm, point, pica</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Piksel</label><input type="number" value={pixels} onChange={(e) => setPixels(e.target.value)} min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">DPI</label><input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} min="1" max="2400" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map(([val, label]) => (<button key={val} onClick={() => { setDpi(String(val)); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${parseFloat(dpi) === val ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>))}
        </div>
        <button onClick={handleConvert} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Konversi</button>
      </div>
      {show && results && (<div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📏 Hasil Konversi</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Piksel</div><div className="text-lg font-bold">{results[0].pixels}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Inci</div><div className="text-lg font-bold">{results[0].inches.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Sentimeter</div><div className="text-lg font-bold">{results[0].cm.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Milimeter</div><div className="text-lg font-bold">{results[0].mm.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Point</div><div className="text-lg font-bold">{results[0].points.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Pica</div><div className="text-lg font-bold">{results[0].picas.toFixed(4)}</div></div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Pada {dpi} DPI: 1 inci = {dpi} piksel</p>
      </div>)}
      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
