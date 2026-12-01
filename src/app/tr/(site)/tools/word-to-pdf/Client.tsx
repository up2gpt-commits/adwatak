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
  "Word dosyalarını (DOCX) PDF'e ücretsiz dönüştürün. Adwatak'ın Word'den PDF'e dönüştürücüsü ile kurulum gerekmez, dosyalar sunucuya yüklenmez — her şey tarayıcınızda çalışır. Bir .docx dosyası seçin, dönüştürülen içeriği önizleyin ve yüksek kaliteli PDF olarak indirin. Belgeleri paylaşmak, arşivlemek veya profesyonel raporlar sunmak için mükemmeldir.",
  "Word'den PDF'e Dönüştürücü Nasıl Kullanılır: Ücretsiz aracımızı kullanmak çok basit — yükleme alanına tıklayın veya .docx dosyanızı sürükleyip bırakın. Araç, Mammoth.js kütüphanesini kullanarak belgeyi anında ayrıştırır ve bir önizleme gösterir. 'PDF İndir' düğmesine tıklayın ve dosyanız PDF olarak dönüştürülüp indirilir — tümü tarayıcınızda, hiçbir veri sunucuya gönderilmez.",
  "Neden Adwatak'ın Word'den PDF'e Dönüştürücüsünü Kullanmalısınız? Aracımız %100 gizlidir — tüm dönüştürme, istemci tarafı JavaScript kütüphaneleri kullanılarak tarayıcınızda yerel olarak gerçekleşir. Hiçbir dosya sunucuya yüklenmez. Kayıt gerektirmez, filigran yok, dosya boyutu sınırı yoktur. Microsoft Word, Google Docs ve LibreOffice tarafından oluşturulan tüm modern .docx dosyalarını destekler.",
  "Word'den PDF'e dönüştürme, en önemli belge dönüştürme araçlarından biridir. PDF dosyaları, tüm cihazlarda ve işletim sistemlerinde biçimlendirmeyi korur ve bu da onları profesyonel belgeleri, sözleşmeleri, özgeçmişleri ve raporları paylaşmak için ideal kılar.",
];

const faqs = [
  {
    question: "Word'den PDF'e dönüştürücü ücretsiz mi?",
    answer: "Evet! Adwatak'ın Word'den PDF'e dönüştürücüsü tamamen ücretsizdir, kayıt veya gizli ücret yoktur. Çıktı PDF'de filigran bulunmaz, dosya boyutu sınırı yoktur ve günlük kullanım kotası yoktur. İhtiyacınız kadar belge dönüştürebilirsiniz.",
  },
  {
    question: "Belgelerim özel ve güvenli mi?",
    answer: "Kesinlikle. Tüm dönüştürme işlemi tarayıcınızda yerel olarak gerçekleşir. Belgeniz cihazınızdan asla ayrılmaz — hiçbir dosya sunucuya yüklenmez. Hassas belgeleriniz, sözleşmeleriniz ve kişisel dosyalarınız tamamen özel kalır.",
  },
  {
    question: "Hangi dosya biçimleri destekleniyor?",
    answer: "Dönüştürücümüz, Microsoft Word 2007 ve sonrası, Google Docs ve LibreOffice tarafından oluşturulan .docx dosyalarını destekler. Mammoth.js kütüphanesi, başlıkları, paragrafları ve temel biçimlendirmeyi koruyarak belge yapısını ayrıştırır.",
  },
  {
    question: "PDF kalitesi nasıl?",
    answer: "Oluşturulan PDF, belgenizin metin içeriğini uygun paragraf araları, başlıklar ve yapı ile korur. Metin, yazdırma, paylaşma ve arşivleme için uygun, temiz ve okunabilir bir biçimde sunulur.",
  },
  {
    question: "Aynı anda birden fazla Word dosyası dönüştürebilir miyim?",
    answer: "Şu anda araç her seferinde bir dosyayı dönüştürür. Birden fazla belge dönüştürmek için işlemi her dosya için tekrarlayın. Tüm işlem yerel ve anlık olduğu için art arda istediğiniz kadar dosya dönüştürebilirsiniz.",
  },
  {
    question: "Dosyam dönüştürülemezse ne olur?",
    answer: "Aracımız standart .docx dosyalarını güvenilir bir şekilde işler. Dönüştürme başarısız olursa, dosyanızın geçerli bir .docx biçiminde olduğundan ve bozuk olmadığından emin olun. Şifre korumalı belgeler okunamayabilir.",
  },
  {
    question: "Yazılım kurmam gerekiyor mu?",
    answer: "Kurulum gerekmez! Tüm dönüştürme işlemi web tarayıcınızda JavaScript kütüphaneleri kullanılarak çalışır. İndirme, eklenti veya hesap oluşturma gerektirmez.",
  },
];

const relatedTools = [
  { title: "PDF'den Word'e", icon: "📄", href: "/tr/tools/pdf-to-word" },
  { title: "PDF Birleştirme", icon: "📎", href: "/tr/tools/pdf-merger" },
  { title: "PDF Ayırma", icon: "✂️", href: "/tr/tools/pdf-splitter" },
  { title: "PDF Sıkıştırma", icon: "📦", href: "/tr/tools/pdf-compressor" },
  { title: "Görselden PDF'e", icon: "🖼️", href: "/tr/tools/image-to-pdf" },
  { title: "Görsel Boyutlandırma", icon: "📐", href: "/tr/tools/image-resizer" },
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
      setError("Lütfen bir .docx (Word) dosyası seçin");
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
      setError("Bu dosya okunamadı. Geçerli bir Word belgesi olduğundan emin olun.");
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
      <StructuredData data={breadcrumbSchema([{"name":"Ana Sayfa","url":"https://adwatak.cloud/tr"},{"name":"PDF Araçları","url":"https://adwatak.cloud/tr/category/daily"},{"name":"Word'den PDF'e Dönüştürücü","url":"https://adwatak.cloud/tr/tools/word-to-pdf"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="PDF Araçları" categorySlug="pdf" toolName="Word'den PDF'e" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📄 Word'den PDF'e Dönüştürücü</h1>
        <p className="text-sm text-gray-500 mb-6">.docx dosyalarını PDF'e dönüştürün — ücretsiz, gizli ve tarayıcınızda</p>

        {!file ? (
          <div onDrop={handleDrop} onDragOver={(e) => e.preventDefault()} onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors">
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">.docx dosyanızı buraya bırakın</p>
            <p className="text-sm text-gray-400 mb-4">veya göz atmak için tıklayın</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Word Dosyası Seç</span>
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
            {loading && <div className="text-center py-8"><div className="animate-spin text-3xl mb-2">⏳</div><p className="text-sm text-gray-500">Belge ayrıştırılıyor...</p></div>}
            {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>}
            {previewHtml && !loading && (
              <>
                <div className="border border-gray-200 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto bg-white">
                  <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Önizleme</p>
                  <div className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button onClick={handleDownloadPdf} className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-green-700 transition-colors flex items-center justify-center gap-2">⬇️ PDF İndir</button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">🔄 Başka Dosya Dönüştür</button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 Kullanım Talimatları</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>.docx dosyanızı yukarıdaki alana tıklayarak veya sürükleyip bırakarak yükleyin</li>
          <li>Araç belgeyi otomatik olarak ayrıştırır ve önizleme gösterir</li>
          <li>"PDF İndir" düğmesine tıklayarak dönüştürülen PDF'i kaydedin</li>
          <li>Tamamlandı! Dosyanız gizli kalır — hiçbir şey sunucuya yüklenmez</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
