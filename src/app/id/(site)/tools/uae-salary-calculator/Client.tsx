"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
function fmtCurrency(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

const PENSION_RATE = 0.05;
const UI_LOW_CAP = 16000;
const UI_LOW_FEE = 5;
const UI_HIGH_FEE = 10;

const faqs = [
  { question: "Potongan apa saja yang berlaku untuk gaji di UAE?", answer: "Untuk warga Emirati: 5% dari gaji pokok sebagai iuran pensiun (GPSSA). Untuk non-Emirati: tidak ada potongan pensiun wajib dari gaji. Asuransi Pengangguran (ILOE) sejak 2023: AED 5/bulan untuk gaji di bawah AED 16.000, atau AED 10/bulan untuk gaji AED 16.000+. Tidak ada pajak penghasilan pribadi di UAE — gaji bebas pajak sepenuhnya." },
  { question: "Bagaimana cara menghitung gaji bersih di UAE?", answer: "Gaji bersih = Gaji kotor (Pokok + Perumahan + Transportasi) - Iuran pensiun (khusus Emirati) - Biaya Asuransi Pengangguran. Contoh: Warga Emirati dengan gaji pokok AED 20.000 + perumahan AED 10.000 + transportasi AED 2.000 = AED 32.000 kotor. Pensiun = 20.000 × 5% = AED 1.000. Asuransi = AED 10. Bersih = 32.000 - 1.000 - 10 = AED 30.990." },
  { question: "Bagaimana sistem pensiun UAE untuk warga Emirati?", answer: "Sistem pensiun UAE (GPSSA) mewajibkan karyawan Emirati membayar 5% dari gaji pokok mereka, dengan pemberi kerja membayar 12,5% (ditambah 2,5% untuk tunjangan akhir masa kerja). Sistem ini memberikan pendapatan pensiun setelah usia 49 (dengan 20+ tahun masa kerja), tunjangan cacat, dan tunjangan kematian bagi tanggungan." },
  { question: "Apakah Asuransi Pengangguran wajib di UAE?", answer: "Ya, skema Asuransi Pengangguran UAE (ILOE) telah wajib sejak Januari 2023 untuk semua karyawan — baik Emirati maupun ekspatriat. Iuran bulanan: AED 5 untuk gaji di bawah AED 16.000/bulan, dan AED 10 untuk gaji AED 16.000 ke atas. Memberikan kompensasi hingga 60% dari gaji bulanan rata-rata hingga 3 bulan per klaim." },
  { question: "Apakah tunjangan perumahan dan transportasi dikenakan pajak di UAE?", answer: "Tidak ada pajak untuk semua komponen gaji di UAE — gaji pokok, tunjangan perumahan, tunjangan transportasi, dan semua tunjangan lainnya sepenuhnya bebas pajak. UAE beroperasi dengan sistem tanpa pajak penghasilan. Tunjangan perumahan biasanya berkisar 20-40% dari gaji pokok tergantung perusahaan dan posisi." },
  { question: "Berapa upah minimum di UAE?", answer: "UAE tidak memiliki upah minimum federal yang mencakup semua sektor. Kementerian Sumber Daya Manusia dan Emiratisasi (MOHRE) menetapkan ambang upah minimum untuk kategori tertentu. Di sektor swasta, gaji ditentukan oleh kontrak kerja. Untuk keperluan visa kerja, ambang gaji minimum biasanya AED 4.000-8.000 tergantung posisi." },
  { question: "Bagaimana perbandingan gaji UAE dengan negara Teluk lainnya?", answer: "Gaji UAE kompetitif dengan negara GCC lainnya. Arab Saudi memiliki potongan GOSI (9,75%) dan Saned (1%) untuk warga negara, sementara UAE memiliki tingkat pensiun lebih rendah (5%) untuk Emirati dan biaya asuransi tetap yang kecil. Kedua negara tidak memiliki pajak penghasilan. Biaya hidup di Dubai dan Abu Dhabi biasanya lebih tinggi." },
];

const relatedTools = [
  { title: "Kalkulator Gaji Arab Saudi", icon: "🇸🇦", href: "/id/tools/saudi-salary-calculator" },
  { title: "Kalkulator Gaji Bersih", icon: "💵", href: "/id/tools/salary-calculator" },
  { title: "Kalkulator PPN", icon: "🏛️", href: "/id/tools/vat-calculator" },
  { title: "Kalkulator Emas", icon: "🥇", href: "/id/tools/gold-calculator" },
  { title: "Kalkulator Pinjaman", icon: "💰", href: "/id/tools/loan-calculator" },
  { title: "Konverter Mata Uang", icon: "💱", href: "/id/tools/currency-converter" },
];

const seoContent = [
  "Kalkulator Gaji UAE membantu Anda menghitung gaji bersih di Uni Emirat Arab secara akurat. Masukkan gaji pokok, tunjangan perumahan, dan tunjangan transportasi Anda untuk langsung melihat gaji bersih setelah potongan wajib — iuran pensiun untuk warga Emirati dan biaya Asuransi Pengangguran UAE. Kalkulator mendukung warga Emirati dan ekspatriat dengan aturan potongan yang berbeda.",
  "UAE memiliki salah satu struktur gaji bebas pajak paling menarik di dunia. Potongan utamanya: iuran pensiun wajib 5% dari gaji pokok untuk warga Emirati (GPSSA), dan Asuransi Pengangguran (ILOE) sebesar AED 5-10 per bulan untuk semua karyawan. Non-Emirati tidak membayar iuran pensiun. Tidak ada pajak penghasilan pribadi di tujuh emirat — Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, dan Umm Al Quwain.",
  "Cara penggunaan: Masukkan gaji pokok bulanan Anda dalam AED, tambahkan tunjangan perumahan dan transportasi Anda. Pilih kewarganegaraan — Emirati atau Non-Emirati — dan klik Hitung. Alat ini langsung menunjukkan: gaji kotor, potongan pensiun, biaya asuransi, dan gaji bersih akhir Anda. Semua perhitungan dilakukan di browser Anda tanpa data yang diunggah ke server.",
  "Contoh untuk warga Emirati dengan gaji pokok AED 25.000 + perumahan AED 8.000 + transportasi AED 1.500: Kotor = AED 34.500. Pensiun = 25.000 × 5% = AED 1.250. Asuransi = AED 10. Bersih = 34.500 - 1.250 - 10 = AED 33.240. Untuk non-Emirati: Bersih = 34.500 - 10 = AED 34.490.",
  "Mengapa menggunakan Kalkulator Gaji UAE dari Adwatak? Gratis sepenuhnya dan tidak perlu registrasi. Alat bekerja 100% di browser Anda — data gaji Anda tidak pernah meninggalkan perangkat Anda. Cocok untuk negosiasi tawaran kerja di Dubai atau Abu Dhabi, perencanaan anggaran bulanan, atau memperkirakan dampak kenaikan gaji.",
];

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isEmirati, setIsEmirati] = useState(true);
  const [result, setResult] = useState<null | { gross: number; pension: number; uiFee: number; net: number; isEmirati: boolean }>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;
    const gross = b + h + t;
    const pension = isEmirati ? b * PENSION_RATE : 0;
    const uiFee = gross >= UI_LOW_CAP ? UI_HIGH_FEE : UI_LOW_FEE;
    const net = gross - pension - uiFee;
    setResult({ gross, pension, uiFee, net, isEmirati });
  };

  const schemaName = "Kalkulator Gaji UAE";
  const schemaDesc = "Kalkulator gaji UAE online gratis — hitung gaji bersih dengan potongan pensiun dan asuransi pengangguran";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/id/tools/uae-salary-calculator";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "id", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Beranda", url: "https://adwatak.cloud/id" }, { name: "Kalkulator Keuangan", url: "https://adwatak.cloud/id/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("Cara menggunakan Kalkulator Gaji UAE", "Alat online gratis. Bekerja sepenuhnya di browser. Tidak perlu registrasi.", [
      { name: "Masukkan data gaji", text: "Isi gaji pokok, tunjangan perumahan, dan tunjangan transportasi dalam AED" },
      { name: "Pilih kewarganegaraan", text: "Pilih Emirati atau Non-Emirati untuk aturan potongan yang benar" },
      { name: "Hitung", text: "Klik Hitung untuk melihat gaji kotor, potongan, dan gaji bersih" },
      { name: "Review hasil", text: "Lihat rincian lengkap potongan pensiun dan asuransi" },
    ], "kurang dari satu menit", "id")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Kalkulator Keuangan" categorySlug="calculators" toolName="Kalkulator Gaji UAE" lang="id" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🇦🇪 Kalkulator Gaji UAE</h1>
      <p className="text-sm text-gray-500 mb-6">Hitung gaji bersih Anda setelah potongan pensiun dan asuransi pengangguran — UAE</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Gaji Pokok (AED)</label>
          <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="20000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tunjangan Perumahan (AED)</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="8000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tunjangan Transportasi (AED)</label>
          <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="1500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Kewarganegaraan</label>
          <div className="flex gap-2">
            <button onClick={() => setIsEmirati(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇦🇪 Emirati</button>
            <button onClick={() => setIsEmirati(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 Non-Emirati</button>
          </div>
        </div>
      </div>
      <button onClick={calculate} className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 Hitung Gaji Bersih</button>
      {result && (
        <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
          <h2 className="text-lg font-bold mb-4">📊 Rincian Gaji</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <p className="text-xs text-green-600 mb-1">Gaji Kotor</p>
              <p className="text-xl font-extrabold text-green-900" dir="ltr">AED {fmtCurrency(result.gross)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <p className="text-xs text-blue-600 mb-1">Gaji Bersih</p>
              <p className="text-xl font-extrabold text-blue-900" dir="ltr">AED {fmtCurrency(result.net)}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Iuran Pensiun (5%):</span>
              <span className={`font-semibold ${result.isEmirati ? "text-red-600" : "text-green-600"}`} dir="ltr">
                {result.isEmirati ? `- AED ${fmtCurrency(result.pension)}` : "AED 0 (bebas)"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Asuransi Pengangguran:</span>
              <span className="font-semibold text-red-600" dir="ltr">- AED {fmtCurrency(result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
              <span>Total Potongan:</span>
              <span className="text-red-600" dir="ltr">AED {fmtCurrency(result.pension + result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>Tingkat Gaji Bersih:</span>
              <span>{result.gross > 0 ? ((result.net / result.gross) * 100).toFixed(1) : "0.0"}%</span>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">Semua perhitungan adalah perkiraan. Pensiun Emirati: 5% dari gaji pokok (GPSSA). Biaya asuransi: AED 5/bln (gaji di bawah AED 16.000) atau AED 10/bln (AED 16.000+). Tidak ada pajak penghasilan di UAE.</p>
    </div>
    <SEOContent content={seoContent} lang="id" />
    <FAQSection faqs={faqs} lang="id" />
    <RelatedTools tools={relatedTools} lang="id" />
    <ShareButtons url="https://adwatak.cloud/id/tools/uae-salary-calculator" title="Kalkulator Gaji UAE" />
  </>);
}
