"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

function htmlToText(html: string): string {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
}

function wrapText(text: string, maxCharsPerLine: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.split("\n");
  for (const para of paragraphs) {
    if (para.trim() === "") { lines.push(""); continue; }
    let current = "";
    for (const word of para.split(" ")) {
      if ((current + " " + word).trim().length > maxCharsPerLine) {
        if (current) lines.push(current.trim());
        current = word;
      } else {
        current = current ? current + " " + word : word;
      }
    }
    if (current) lines.push(current.trim());
  }
  return lines;
}

const seoContent = [
  "Konversi file Word (DOCX) ke PDF online secara gratis dengan Konverter Word ke PDF dari Adwatak. Tanpa instalasi, tanpa unggahan ke server — semuanya berjalan di browser Anda. Cukup pilih file .docx, pratinjau konten yang dikonversi, dan unduh sebagai dokumen PDF berkualitas tinggi. Cocok untuk berbagi dokumen, mengarsipkan file, atau mengirimkan laporan profesional.",
  "Cara Menggunakan Konverter Word ke PDF: Gunakan alat gratis kami dengan mudah — klik area unggahan atau seret dan lepas file .docx Anda. Alat ini langsung mengurai dokumen menggunakan pustaka Mammoth.js dan menampilkan pratinjau. Klik tombol 'Unduh PDF' dan file Anda dikonversi serta diunduh sebagai PDF — semuanya dalam browser, tanpa data dikirim ke server mana pun.",
  "Mengapa Menggunakan Konverter Word ke PDF dari Adwatak? Alat kami 100% pribadi — semua konversi terjadi secara lokal di browser Anda menggunakan pustaka JavaScript sisi klien. Tidak ada file yang diunggah ke server mana pun. Gratis tanpa pendaftaran, tanpa tanda air, tanpa batasan ukuran file. Mendukung semua file .docx modern dari Microsoft Word, Google Docs, dan LibreOffice.",
  "Word ke PDF adalah salah satu alat konversi dokumen paling penting. File PDF mempertahankan format di semua perangkat dan sistem operasi, menjadikannya ideal untuk berbagi dokumen profesional, kontrak, resume, dan laporan. Baik Anda seorang siswa yang mengirimkan tugas atau profesional yang mengirim proposal, alat ini menanganinya secara instan.",
];

const faqs = [
  {
    question: "Apakah konverter Word ke PDF gratis?",
    answer: "Ya! Konverter Word ke PDF dari Adwatak gratis sepenuhnya tanpa pendaftaran, tanpa biaya tersembunyi. Tidak ada tanda air pada PDF keluaran, tidak ada batasan ukuran file, dan tidak ada kuota penggunaan harian. Anda dapat mengonversi dokumen sebanyak yang Anda butuhkan.",
  },
  {
    question: "Apakah dokumen saya pribadi dan aman?",
    answer: "Tentu. Semua konversi terjadi sepenuhnya di browser Anda menggunakan pustaka JavaScript sisi klien. Dokumen Anda tidak pernah meninggalkan perangkat Anda — tidak ada file yang diunggah ke server mana pun. Dokumen sensitif, kontrak, dan file pribadi Anda tetap benar-benar pribadi.",
  },
  {
    question: "Format file apa yang didukung?",
    answer: "Konverter kami mendukung file .docx yang dibuat oleh Microsoft Word 2007 dan yang lebih baru, Google Docs, dan LibreOffice. Pustaka Mammoth.js mengurai struktur dokumen sambil mempertahankan judul, paragraf, dan format dasar.",
  },
  {
    question: "Bagaimana kualitas PDF?",
    answer: "PDF yang dihasilkan mempertahankan konten teks dokumen Anda dengan pemisah paragraf, judul, dan struktur yang tepat. Teks ditampilkan dalam format yang bersih dan mudah dibaca yang cocok untuk pencetakan, berbagi, dan pengarsipan.",
  },
  {
    question: "Bisakah saya mengonversi beberapa file Word sekaligus?",
    answer: "Saat ini, alat ini mengonversi satu file dalam satu waktu. Untuk mengonversi beberapa dokumen, cukup ulangi proses untuk setiap file. Karena semua pemrosesan bersifat lokal dan instan, Anda dapat mengonversi file sebanyak yang Anda butuhkan.",
  },
  {
    question: "Bagaimana jika file saya gagal dikonversi?",
    answer: "Alat kami menangani file .docx standar dengan andal. Jika konversi gagal, pastikan file Anda dalam format .docx yang valid dan tidak rusak. Dokumen yang dilindungi kata sandi mungkin tidak dapat dibaca.",
  },
  {
    question: "Apakah saya perlu menginstal perangkat lunak?",
    answer: "Tidak perlu instalasi! Seluruh konversi berjalan di browser web Anda menggunakan pustaka JavaScript. Tidak perlu unduhan, plugin, atau pembuatan akun.",
  },
];

const relatedTools = [
  { title: "PDF ke Word", icon: "📄", href: "/id/tools/pdf-to-word" },
  { title: "Penggabung PDF", icon: "📎", href: "/id/tools/pdf-merger" },
  { title: "Pemisah PDF", icon: "✂️", href: "/id/tools/pdf-splitter" },
  { title: "Kompresor PDF", icon: "📦", href: "/id/tools/pdf-compressor" },
  { title: "Gambar ke PDF", icon: "🖼️", href: "/id/tools/image-to-pdf" },
  { title: "Pengubah Ukuran Gambar", icon: "📐", href: "/id/tools/image-resizer" },
];

export default function WordToPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (selectedFile: File | null) => {
    if (!selectedFile) return;
    setError("");
    setLoading(true);
    if (!selectedFile.name.endsWith(".docx")) {
      setError("Silakan pilih file .docx (Word)");
      setLoading(false);
      return;
    }
    setFile(selectedFile);
    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const mammoth = await import("mammoth");
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setPreviewHtml(result.value);
    } catch (e) {
      setError("Tidak dapat membaca file ini. Pastikan ini adalah dokumen Word yang valid.");
      console.error("Mammoth error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); handleFileSelect(e.dataTransfer.files[0]); };

  const handleDownloadPdf = async () => {
    if (!previewHtml) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const charsPerLine = Math.floor((pageWidth - margin * 2) / 3);
    const plainText = htmlToText(previewHtml);
    const lines = wrapText(plainText, charsPerLine);
    let y = 20;
    const lineHeight = 5.5;
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(file?.name.replace(/\.docx$/i, "") || "Converted Document", margin, y);
    y += 10;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    for (const line of lines) {
      if (y > 280) { doc.addPage(); y = 20; }
      if (line === "") { y += lineHeight; continue; }
      const isHeading = line.length < 60 && (line === line.toUpperCase() || line.startsWith("##") || line.startsWith("**"));
      if (isHeading) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text(line.replace(/^##\s*/, "").replace(/\*\*/g, ""), margin, y);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        y += lineHeight + 1;
      } else {
        doc.text(line, margin, y);
        y += lineHeight;
      }
    }
    doc.save(file?.name.replace(/\.docx$/i, ".pdf") || "document.pdf");
  };

  const clearFile = () => { setFile(null); setPreviewHtml(""); setError(""); if (fileInputRef.current) fileInputRef.current.value = ""; };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Beranda","url":"https://adwatak.cloud/id"},{"name":"Alat PDF","url":"https://adwatak.cloud/id/category/daily"},{"name":"Konverter Word ke PDF","url":"https://adwatak.cloud/id/tools/word-to-pdf"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Alat PDF" categorySlug="pdf" toolName="Word ke PDF" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📄 Konverter Word ke PDF</h1>
        <p className="text-sm text-gray-500 mb-6">Konversi file .docx ke PDF — gratis, pribadi, di browser Anda</p>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Letakkan file .docx di sini</p>
            <p className="text-sm text-gray-400 mb-4">atau klik untuk menjelajah file</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Pilih File Word</span>
            <input ref={fileInputRef} type="file" accept=".docx" className="hidden" onChange={(e) => handleFileSelect(e.target.files?.[0] || null)} />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>
            {loading && <div className="text-center py-8"><div className="animate-spin text-3xl mb-2">⏳</div><p className="text-sm text-gray-500">Mengurai dokumen...</p></div>}
            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}
            {previewHtml && !loading && (
              <>
                <div className="border border-gray-200 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto bg-white">
                  <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Pratinjau</p>
                  <div className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadPdf} className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-green-700 transition-colors flex items-center justify-center gap-2">⬇️ Unduh PDF</button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Konversi File Lain</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Cara Penggunaan</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Unggah file .docx Anda dengan mengklik area di atas atau seret dan lepas</li>
          <li>Alat secara otomatis mengurai dokumen dan menampilkan pratinjau</li>
          <li>Klik "Unduh PDF" untuk menyimpan PDF yang telah dikonversi</li>
          <li>Selesai! File Anda tetap pribadi — tidak ada yang diunggah ke server</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
