"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef, useCallback } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── PDF'den JPG/PNG Dönüştürme Mantığı ── */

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
  return `${base}-sayfa-${padNum(pageNum, digits)}.${format}`;
}

const seoContent = [
  "PDF sayfalarını yüksek kaliteli JPG veya PNG görüntülere çevrimiçi ücretsiz dönüştürün. Kurulum gerektirmez, sunuculara yükleme yapılmaz — her şey tarayıcınızda çalışır. PDF dosyanızı yükleyin, her sayfayı önizleyin, ihtiyacınız olan sayfaları seçin ve bunları ayrı görüntüler olarak indirin. PDF'lerden görsel çıkarmak, küçük resimler oluşturmak veya PDF içeriğini resim olarak paylaşmak için mükemmeldir.",
  "PDF'den JPG Dönüştürücü Nasıl Kullanılır: yükleme alanına tıklayın veya PDF dosyanızı sürükleyip bırakın. Araç, PDF.js kütüphanesini kullanarak her sayfayı anında işler ve önizlemeleri gösterir. Onay kutularını kullanarak hangi sayfaları dışa aktarmak istediğinizi seçin, JPG veya PNG formatını seçin ve indirme düğmesine tıklayın. Seçilen her sayfa ayrı bir görüntü olarak indirilir — tümü tarayıcınızda, hiçbir veri sunucuya gönderilmez.",
  "Neden Adwatak'ın PDF'den JPG Dönüştürücüsünü Kullanmalısınız? Aracımız %100 gizlidir — tüm işlemler tarayıcınızda istemci tarafı JavaScript kütüphaneleri kullanılarak gerçekleşir. PDF dosyalarınız asla cihazınızdan ayrılmaz. Tamamen ücretsizdir, kayıt gerektirmez, filigran yoktur, dosya boyutu sınırı yoktur. Taranmış belgeler, sunumlar, raporlar ve formlar dahil tüm standart PDF dosyalarını destekler.",
  "PDF'den görüntüye dönüştürme birçok iş akışı için gereklidir: PDF sayfalarını sunumlara ekleme, belge içeriğini sosyal medyada paylaşma, web sitesi küçük resimleri oluşturma, grafik ve diyagramları çıkarma ve belge sayfalarını evrensel olarak görüntülenebilir resimler olarak arşivleme. İster öğrenci, ister profesyonel veya içerik oluşturucu olun, bu araç PDF sayfa çıkarma işlemlerinizi anında halleder.",
];

const faqs = [
  { question: "PDF'den JPG dönüştürücü ücretsiz mi?", answer: "Evet! Adwatak'ın PDF'den JPG dönüştürücüsü tamamen ücretsizdir, kayıt veya üyelik gerektirmez. Çıktı görüntülerinde filigran yoktur, dosya boyutu sınırı yoktur ve günlük kullanım sınırı yoktur. İhtiyacınız kadar PDF dönüştürebilirsiniz." },
  { question: "PDF belgelerim özel ve güvende mi?", answer: "Kesinlikle. Tüm PDF işleme ve dönüştürme tamamen tarayıcınızda gerçekleşir. PDF dosyanız asla cihazınızdan ayrılmaz — hiçbir dosya sunucuya yüklenmez. Hassas belgeleriniz, sözleşmeleriniz ve kişisel dosyalarınız tamamen özel kalır." },
  { question: "Hangi görüntü formatları destekleniyor?", answer: "Araç hem JPG hem de PNG çıktı formatlarını destekler. JPG daha küçük dosya boyutları üretir ve paylaşım için idealdir. PNG kayıpsız kalite sunar ve ekran görüntüleri, diyagramlar ve metin içeren belgeler için idealdir. İndirmeden önce formatı seçebilirsiniz." },
  { question: "Belirli sayfaları dönüştürebilir miyim?", answer: "Evet! PDF'nizi yükledikten sonra, tüm sayfaların onay kutulu önizlemelerini göreceksiniz. İhtiyacınız olmayan sayfaların işaretini kaldırmanız yeterlidir; yalnızca seçili sayfalar indirilir. Bu, büyük bir belgeden yalnızca birkaç sayfaya ihtiyacınız olduğunda zaman ve depolama alanı tasarrufu sağlar." },
  { question: "Maksimum PDF dosya boyutu nedir?", answer: "Tüm işlemler tarayıcınızda gerçekleştiğinden, maksimum dosya boyutu cihazınızın belleğine bağlıdır. Çoğu modern bilgisayar 100MB veya daha büyük PDF'leri işleyebilir. Çok büyük dosyalar (500+ sayfa) daha uzun sürebilir ancak yine de çalışır." },
  { question: "Çıktı görüntü kalitesi nasıl?", answer: "Çıktı görüntüleri 2x çözünürlükte (PDF'in yerel çözünürlüğünün iki katı) işlenir ve baskı, sunum ve paylaşım için uygun net, yüksek kaliteli görüntüler üretir. JPG çıktısı dosya boyutu ve görsel kalite arasında denge için %92 kalite kullanır. PNG metin ve diyagramlarda maksimum netlik için kayıpsızdır." },
  { question: "Hangi tür PDF dosyaları destekleniyor?", answer: "Araç, metin tabanlı PDF'ler, taranmış belgeler, PDF olarak dışa aktarılan sunumlar, formlar ve raporlar dahil tüm standart PDF dosyalarını destekler. Şifrelenmiş veya parola korumalı PDF'ler okunamayabilir. Araç, işlenemeyen PDF'ler için net hata mesajları gösterir." },
];

const relatedTools = [
  { title: "Word'den PDF'e", icon: "📄", href: "/tr/tools/word-to-pdf" },
  { title: "PDF'den Word'e", icon: "📄", href: "/tr/tools/pdf-to-word" },
  { title: "PDF Birleştirici", icon: "📎", href: "/tr/tools/pdf-merger" },
  { title: "PDF Ayırıcı", icon: "✂️", href: "/tr/tools/pdf-splitter" },
  { title: "PDF Sıkıştırıcı", icon: "📦", href: "/tr/tools/pdf-compressor" },
  { title: "Görselden PDF'e", icon: "🖼️", href: "/tr/tools/image-to-pdf" },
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
      setError("Lütfen bir PDF dosyası seçin (.pdf)");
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
        setError("Bu PDF parola korumalıdır. Lütfen önce korumayı kaldırın.");
      } else {
        setError("Bu PDF dosyası işlenemedi. Geçerli bir PDF olduğundan emin olun.");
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
      setError("İndirme sırasında bir hata oluştu. Lütfen tekrar deneyin.");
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
      <StructuredData data={breadcrumbSchema([{"name":"Ana Sayfa","url":"https://adwatak.cloud/tr"},{"name":"PDF Araçları","url":"https://adwatak.cloud/tr/category/daily"},{"name":"PDF'den JPG/PNG Dönüştürücü","url":"https://adwatak.cloud/tr/tools/pdf-to-jpg"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="PDF Araçları" categorySlug="pdf" toolName="PDF'den JPG/PNG Dönüştürücü" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🖼️ PDF'den JPG/PNG Dönüştürücü</h1>
        <p className="text-sm text-gray-500 mb-6">PDF sayfalarını yüksek kaliteli görüntülere dönüştürün — ücretsiz, gizli, tarayıcınızda</p>

        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors"
          >
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">PDF dosyanızı buraya sürükleyin</p>
            <p className="text-sm text-gray-400 mb-4">veya göz atmak için tıklayın</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">PDF Seç</span>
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
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB · {totalPages} sayfa</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">PDF sayfaları işleniyor...</p>
              </div>
            )}

            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}

            {!loading && pagePreviews.length > 0 && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-semibold text-gray-700">Biçim:</label>
                    <select value={format} onChange={(e) => setFormat(e.target.value as "jpeg" | "png")}
                      className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white">
                      <option value="jpeg">JPG (.jpg)</option>
                      <option value="png">PNG (.png)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{selectedPages.size}/{totalPages} sayfa seçildi</span>
                    <button onClick={selectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Tümünü Seç</button>
                    <button onClick={deselectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">Seçimleri Kaldır</button>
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
                          <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-gray-400 text-sm font-semibold">+{totalPages - 20} daha fazla</div>
                        ) : (
                          <img src={dataUrl} alt={`Sayfa ${pageNum}`} className="w-full h-32 object-cover" />
                        )}
                        <div className={`absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${isSelected ? "bg-blue-500 border-blue-500 text-white" : "bg-white border-gray-300 text-gray-500"}`}>{pageNum}</div>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 20 && pagePreviews.length === 20 && (
                  <div className="text-center text-xs text-gray-400 mb-4">İlk 20 sayfa gösteriliyor. {totalPages} sayfanın tamamı indirilecek.</div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadAll} disabled={selectedPages.size === 0 || downloading}
                    className={`font-bold p-3 rounded-xl border-none text-base cursor-pointer transition-colors flex items-center justify-center gap-2 ${selectedPages.size === 0 || downloading ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-green-600 text-white hover:bg-green-700"}`}>
                    {downloading ? <><span className="animate-spin">⏳</span> İndiriliyor...</> : <>⬇️ {selectedPages.size > 1 ? `${selectedPages.size} Görsel İndir` : "Görsel İndir"} {format === "jpeg" ? "(JPG)" : "(PNG)"}</>}
                  </button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Başka PDF Dönüştür</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Kullanım Talimatı</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>PDF dosyanızı yukarıdaki alana tıklayarak veya sürükleyip bırakarak yükleyin</li>
          <li>Araç her sayfayı önizleme olarak işler</li>
          <li>Dönüştürmek istediğiniz sayfaları seçin (veya tümünü seçili bırakın)</li>
          <li>JPG veya PNG formatını seçin</li>
          <li>"Görsel İndir" butonuna tıklayarak her sayfayı ayrı bir görüntü dosyası olarak kaydedin</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
