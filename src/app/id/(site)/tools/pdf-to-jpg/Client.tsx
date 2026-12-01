"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef, useCallback } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Logika Konversi PDF ke JPG/PNG ── */

async function renderPageToDataUrl(pdfDoc: any, pageNum: number, scale: number = 1.5): Promise<string> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas.toDataURL("image/jpeg", 0.92);
}

async function pageToBlob(pdfDoc: any, pageNum: number, format: "jpeg" | "png", scale: number = 2): Promise<Blob> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => { if (blob) resolve(blob); else reject(new Error("Canvas toBlob failed")); },
      format === "jpeg" ? "image/jpeg" : "image/png",
      format === "jpeg" ? 0.92 : undefined
    );
  });
}

function padNum(n: number, digits: number = 3): string { return String(n).padStart(digits, "0"); }

function getFileName(pdfName: string, pageNum: number, totalPages: number, format: string): string {
  const base = pdfName.replace(/\.pdf$/i, "");
  const digits = String(totalPages).length;
  return `${base}-halaman-${padNum(pageNum, digits)}.${format}`;
}

const seoContent = [
  "Konversi halaman PDF ke gambar JPG atau PNG berkualitas tinggi secara online gratis dengan Konverter PDF ke JPG dari Adwatak. Tanpa instalasi, tanpa unggahan ke server — semuanya berjalan di browser Anda. Cukup unggah file PDF, pratinjau setiap halaman, pilih halaman yang Anda butuhkan, dan unduh sebagai gambar individu. Sempurna untuk mengekstrak gambar dari PDF, membuat thumbnail, atau membagikan konten PDF sebagai gambar.",
  "Cara Menggunakan Konverter PDF ke JPG: klik area unggah atau seret dan lepas file PDF Anda. Alat ini langsung merender setiap halaman menggunakan library PDF.js dan menampilkan pratinjau. Pilih halaman yang ingin diekspor menggunakan kotak centang, pilih antara format JPG atau PNG, lalu klik tombol unduh. Setiap halaman yang dipilih akan diunduh sebagai gambar terpisah — semuanya di browser Anda tanpa data dikirim ke server mana pun.",
  "Mengapa Menggunakan Konverter PDF ke JPG dari Adwatak? Alat kami 100% pribadi — semua pemrosesan terjadi secara lokal di browser Anda menggunakan library JavaScript sisi klien. File PDF Anda tidak pernah meninggalkan perangkat Anda. Gratis sepenuhnya tanpa pendaftaran, tanpa tanda air, tanpa batasan ukuran file. Mendukung semua file PDF standar termasuk dokumen hasil pindaian, presentasi, laporan, dan formulir.",
  "Konversi PDF ke gambar sangat penting untuk banyak alur kerja: menyisipkan halaman PDF ke dalam presentasi, membagikan konten dokumen di media sosial, membuat thumbnail situs web, mengekstrak grafik dan diagram, serta mengarsipkan halaman dokumen sebagai gambar yang dapat dilihat secara universal. Baik Anda seorang pelajar, profesional, atau kreator konten, alat ini menangani ekstraksi halaman PDF secara instan.",
];

const faqs = [
  { question: "Apakah konverter PDF ke JPG gratis?", answer: "Ya! Konverter PDF ke JPG dari Adwatak sepenuhnya gratis digunakan tanpa pendaftaran, tanpa biaya tersembunyi. Tidak ada tanda air pada gambar keluaran, tidak ada batasan ukuran file, dan tidak ada batasan penggunaan harian. Anda dapat mengonversi PDF sebanyak yang Anda butuhkan." },
  { question: "Apakah dokumen PDF saya aman dan pribadi?", answer: "Tentu saja. Semua pemrosesan dan konversi PDF terjadi sepenuhnya di browser Anda menggunakan library PDF.js sisi klien. File PDF Anda tidak pernah meninggalkan perangkat Anda — tidak ada file yang diunggah ke server mana pun. Dokumen sensitif, kontrak, dan file pribadi Anda tetap sepenuhnya pribadi." },
  { question: "Format gambar apa yang didukung?", answer: "Alat ini mendukung format keluaran JPG dan PNG. JPG menghasilkan ukuran file yang lebih kecil dengan kualitas baik (kompresi 92%), ideal untuk berbagi dan media sosial. PNG menghasilkan file yang lebih besar dengan kualitas lossless, ideal untuk tangkapan layar, diagram, dan dokumen dengan teks yang membutuhkan kejelasan." },
  { question: "Bisakah saya mengonversi halaman tertentu saja?", answer: "Ya! Setelah mengunggah PDF, Anda akan melihat pratinjau semua halaman dengan kotak centang. Cukup hapus centang pada halaman yang tidak Anda perlukan, dan hanya halaman yang dipilih yang akan diunduh. Ini menghemat waktu dan ruang penyimpanan saat Anda hanya membutuhkan beberapa halaman dari dokumen besar." },
  { question: "Berapa ukuran file PDF maksimum?", answer: "Karena semua pemrosesan terjadi di browser Anda, ukuran file maksimum tergantung pada memori perangkat Anda. Sebagian besar komputer modern dapat menangani PDF hingga 100MB atau lebih. File yang sangat besar (500+ halaman) mungkin memerlukan waktu lebih lama untuk diproses tetapi tetap berfungsi." },
  { question: "Bagaimana kualitas gambar keluaran?", answer: "Gambar keluaran dirender pada resolusi 2x (dua kali resolusi asli PDF), menghasilkan gambar berkualitas tinggi yang cocok untuk pencetakan, presentasi, dan berbagi. Keluaran JPG menggunakan kualitas 92% yang menyeimbangkan ukuran file dan ketajaman visual. PNG bersifat lossless untuk kejelasan maksimum pada teks dan diagram." },
  { question: "Jenis file PDF apa yang didukung?", answer: "Alat ini mendukung semua file PDF standar termasuk PDF berbasis teks, dokumen hasil pindaian, presentasi yang diekspor sebagai PDF, formulir, dan laporan. Beberapa PDF yang dienkripsi atau dilindungi kata sandi mungkin tidak dapat dibaca. Alat ini menampilkan pesan kesalahan yang jelas jika PDF tidak dapat diproses." },
];

const relatedTools = [
  { title: "Konverter Word ke PDF", icon: "📄", href: "/id/tools/word-to-pdf" },
  { title: "PDF ke Word", icon: "📄", href: "/id/tools/pdf-to-word" },
  { title: "Penggabung PDF", icon: "📎", href: "/id/tools/pdf-merger" },
  { title: "Pembagi PDF", icon: "✂️", href: "/id/tools/pdf-splitter" },
  { title: "Kompresor PDF", icon: "📦", href: "/id/tools/pdf-compressor" },
  { title: "Gambar ke PDF", icon: "🖼️", href: "/id/tools/image-to-pdf" },
];

export default function PdfToJpg() {
  const [file, setFile] = useState<File | null>(null);
  const [pagePreviews, setPagePreviews] = useState<string[]>([]);
  const [selectedPages, setSelectedPages] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");
  const [format, setFormat] = useState<"jpeg" | "png">("jpeg");
  const [pdfDocRef, setPdfDocRef] = useState<any>(null);
  const [totalPages, setTotalPages] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const togglePage = (pageNum: number) => {
    setSelectedPages((prev) => {
      const next = new Set(prev);
      if (next.has(pageNum)) next.delete(pageNum);
      else next.add(pageNum);
      return next;
    });
  };

  const selectAll = () => {
    setSelectedPages(new Set(Array.from({ length: totalPages }, (_, i) => i + 1)));
  };

  const deselectAll = () => {
    setSelectedPages(new Set());
  };

  const handleFileSelect = useCallback(async (selectedFile: File | null) => {
    if (!selectedFile) return;
    setError("");
    setLoading(true);
    setPagePreviews([]);
    setSelectedPages(new Set());
    setPdfDocRef(null);

    if (!selectedFile.name.endsWith(".pdf")) {
      setError("Silakan pilih file PDF (.pdf)");
      setLoading(false);
      return;
    }

    setFile(selectedFile);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdfjsLib = await import("pdfjs-dist");
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      setPdfDocRef(pdfDoc);
      const numPages = pdfDoc.numPages;
      setTotalPages(numPages);

      const previewCount = Math.min(numPages, 20);
      const previews: string[] = [];
      for (let i = 1; i <= previewCount; i++) {
        const dataUrl = await renderPageToDataUrl(pdfDoc, i, 0.5);
        previews.push(dataUrl);
      }
      setPagePreviews(previews);
      setSelectedPages(new Set(Array.from({ length: numPages }, (_, i) => i + 1)));
    } catch (e: any) {
      console.error("PDF.js error:", e);
      if (e?.message?.includes("password") || e?.name === "PasswordException") {
        setError("PDF ini dilindungi kata sandi. Harap buka proteksinya terlebih dahulu.");
      } else {
        setError("Tidak dapat memproses file PDF ini. Pastikan ini adalah file PDF yang valid.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  const handleDownloadAll = async () => {
    if (!pdfDocRef || selectedPages.size === 0) return;
    setDownloading(true);
    setError("");

    try {
      const sortedPages = Array.from(selectedPages).sort((a, b) => a - b);
      for (const pageNum of sortedPages) {
        const blob = await pageToBlob(pdfDocRef, pageNum, format, 2);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = getFileName(file?.name || "document", pageNum, totalPages, format);
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        await new Promise((r) => setTimeout(r, 200));
      }
    } catch (e) {
      console.error("Download error:", e);
      setError("Terjadi kesalahan saat mengunduh. Silakan coba lagi.");
    } finally {
      setDownloading(false);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPagePreviews([]);
    setSelectedPages(new Set());
    setPdfDocRef(null);
    setTotalPages(0);
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Beranda","url":"https://adwatak.cloud/id"},{"name":"Alat PDF","url":"https://adwatak.cloud/id/category/daily"},{"name":"Konverter PDF ke JPG/PNG","url":"https://adwatak.cloud/id/tools/pdf-to-jpg"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="Alat PDF" categorySlug="pdf" toolName="Konverter PDF ke JPG/PNG" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🖼️ Konverter PDF ke JPG/PNG</h1>
        <p className="text-sm text-gray-500 mb-6">Konversi halaman PDF ke gambar berkualitas tinggi — gratis, pribadi, di browser Anda</p>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Seret dan lepas file PDF Anda di sini</p>
            <p className="text-sm text-gray-400 mb-4">atau klik untuk menjelajahi file</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Pilih File PDF</span>
            <input ref={fileInputRef} type="file" accept=".pdf,application/pdf" className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0] || null)} />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB · {totalPages} halaman</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">Memproses halaman PDF...</p>
              </div>
            )}

            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}

            {!loading && pagePreviews.length > 0 && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-semibold text-gray-700">Format:</label>
                    <select value={format} onChange={(e) => setFormat(e.target.value as "jpeg" | "png")}
                      className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white">
                      <option value="jpeg">JPG (.jpg)</option>
                      <option value="png">PNG (.png)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{selectedPages.size}/{totalPages} halaman dipilih</span>
                    <button onClick={selectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Pilih Semua</button>
                    <button onClick={deselectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Hapus Pilihan</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                  {pagePreviews.map((dataUrl, idx) => {
                    const pageNum = idx + 1;
                    const isSelected = selectedPages.has(pageNum);
                    const isMorePages = totalPages > 20 && idx === 19;
                    return (
                      <div key={idx} onClick={() => togglePage(pageNum)}
                        className={`relative rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${isSelected ? "border-blue-500 shadow-md" : "border-gray-200 opacity-70 hover:opacity-90"}`}>
                        {isMorePages ? (
                          <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-gray-400 text-sm font-semibold">+{totalPages - 20} halaman lagi</div>
                        ) : (
                          <img src={dataUrl} alt={`Halaman ${pageNum}`} className="w-full h-32 object-cover" />
                        )}
                        <div className={`absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${isSelected ? "bg-blue-500 border-blue-500 text-white" : "bg-white border-gray-300 text-gray-500"}`}>{pageNum}</div>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 20 && pagePreviews.length === 20 && (
                  <div className="text-center text-xs text-gray-400 mb-4">Menampilkan 20 halaman pertama. Semua {totalPages} halaman akan diunduh.</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadAll} disabled={selectedPages.size === 0 || downloading}
                    className={`font-bold p-3 rounded-xl border-none text-base cursor-pointer transition-colors flex items-center justify-center gap-2 ${selectedPages.size === 0 || downloading ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-green-600 text-white hover:bg-green-700"}`}>
                    {downloading ? <><span className="animate-spin">⏳</span> Mengunduh...</> : <>⬇️ Unduh {selectedPages.size > 1 ? `${selectedPages.size} Gambar` : "Gambar"} {format === "jpeg" ? "(JPG)" : "(PNG)"}</>}
                  </button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Konversi PDF Lain</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Cara Penggunaan</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Unggah file PDF Anda dengan mengeklik area di atas atau menyeret dan melepas</li>
          <li>Alat akan merender setiap halaman sebagai gambar pratinjau</li>
          <li>Pilih halaman yang ingin dikonversi (atau biarkan semua terpilih)</li>
          <li>Pilih format JPG atau PNG</li>
          <li>Klik "Unduh Gambar" untuk menyimpan setiap halaman sebagai file gambar terpisah</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="id" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="id" />
      <ShareButtons lang="id" />
    </div>
  );
}
