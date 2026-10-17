"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import { useState, useRef, useCallback } from "react";
import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

/* ── منطق تحويل PDF إلى صور ── */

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
  return `${base}-صفحة-${padNum(pageNum, digits)}.${format}`;
}

const seoContent = [
  "حوّل صفحات PDF إلى صور JPG أو PNG عالية الجودة مجاناً مع أداة تحويل PDF إلى صور من أدواتك. لا حاجة لتثبيت برامج، ولا رفع ملفات إلى سيرفرات — كل شيء يعمل في متصفحك. كل ما عليك هو رفع ملف PDF، معاينة كل صفحة، اختيار الصفحات التي تريدها، وتحميلها كصور فردية. مثالية لاستخراج الصور من ملفات PDF، إنشاء صور مصغرة، أو مشاركة محتوى PDF كصور.",
  "كيفية استخدام أداة تحويل PDF إلى صور: انقر على منطقة الرفع أو اسحب وأفلت ملف PDF الخاص بك. تقوم الأداة فوراً بعرض كل صفحة باستخدام مكتبة PDF.js وتعرض معاينات لكل صفحة. اختر الصفحات التي تريد تصديرها باستخدام مربعات الاختيار، واختر بين صيغة JPG أو PNG، ثم انقر على زر التحميل. يتم تحميل كل صفحة محددة كصورة منفصلة — كل ذلك في متصفحك دون إرسال أي بيانات إلى أي خادم.",
  "لماذا تختار أداة تحويل PDF إلى صور من أدواتك؟ أداتنا خاصة 100% — جميع عمليات المعالجة تتم محلياً في متصفحك باستخدام مكتبات JavaScript من جهة العميل. ملفات PDF الخاصة بك لا تغادر جهازك أبداً. الأداة مجانية بالكامل بدون تسجيل، بدون علامات مائية، وبدون حدود لحجم الملفات. تدعم أي ملف PDF قياسي بما في ذلك المستندات الممسوحة ضوئياً والعروض التقديمية والتقارير والنماذج.",
  "تحويل PDF إلى صور أمر أساسي للعديد من المهام اليومية: إدراج صفحات PDF في العروض التقديمية، مشاركة محتوى المستندات على وسائل التواصل الاجتماعي، إنشاء صور مصغرة للمواقع الإلكترونية، استخراج الرسوم البيانية والمخططات، وأرشفة صفحات المستندات كصور قابلة للمشاهدة عالمياً. سواء كنت طالباً أو محترفاً أو منشئ محتوى، هذه الأداة تلبي احتياجات تحويل PDF إلى صور بسرعة.",
];

const faqs = [
  { question: "هل أداة تحويل PDF إلى صور مجانية؟", answer: "نعم! أداة تحويل PDF إلى صور من أدواتك مجانية بالكامل بدون تسجيل أو اشتراك أو رسوم خفية. لا توجد علامات مائية على الصور الناتجة، ولا حدود لحجم الملفات، ولا قيود على عدد مرات الاستخدام. يمكنك تحويل أي عدد تريده من ملفات PDF." },
  { question: "هل مستندات PDF الخاصة بي آمنة وخاصة؟", answer: "بالتأكيد. جميع عمليات تحويل PDF تتم بالكامل في متصفحك باستخدام مكتبة PDF.js من جهة العميل. ملف PDF الخاص بك لا يغادر جهازك أبداً — لا يتم رفع أي ملفات إلى أي خادم. هذا يعني أن مستنداتك الحساسة وعقودك وملفاتك الشخصية تبقى خاصة تماماً." },
  { question: "ما صيغ الصور المدعومة؟", answer: "الأداة تدعم صيغتي JPG و PNG. صيغة JPG تنتج ملفات أصغر حجماً بجودة ممتازة (ضغط 92%)، مثالية للمشاركة والنشر. صيغة PNG تنتج ملفات أكبر بدون فقدان الجودة، مثالية للقطات الشاشة والرسوم البيانية والمستندات التي تحتوي على نصوص." },
  { question: "هل يمكنني تحويل صفحات محددة بدلاً من المستند كاملاً؟", answer: "نعم! بعد رفع ملف PDF، ستظهر لك معاينات لجميع الصفحات مع مربعات اختيار. ببساطة قم بإلغاء تحديد الصفحات التي لا تريدها، وسيتم تحميل الصفحات المحددة فقط. هذا يوفر الوقت والمساحة التخزينية عندما تحتاج إلى بضع صفحات فقط من مستند كبير." },
  { question: "ما هو الحد الأقصى لحجم ملف PDF؟", answer: "نظراً لأن جميع المعالجة تتم محلياً في متصفحك، فإن الحد الأقصى لحجم الملف يعتمد على ذاكرة جهازك. معظم أجهزة الكمبيوتر الحديثة يمكنها التعامل مع ملفات PDF حتى 100 ميغابايت أو أكثر. الملفات الكبيرة جداً (500+ صفحة) قد تستغرق وقتاً أطول في المعالجة ولكنها لا تزال تعمل." },
  { question: "ما هي جودة الصور الناتجة؟", answer: "يتم عرض الصور الناتجة بدقة مضاعفة (ضعف الدقة الأصلية لملف PDF)، مما ينتج صوراً عالية الجودة مناسبة للطباعة والعروض التقديمية والمشاركة. صيغة JPG تستخدم جودة 92% لموازنة حجم الملف والوضوح البصري. صيغة PNG عديمة الفقدان لأقصى وضوح على النصوص والرسوم البيانية." },
  { question: "ما أنواع ملفات PDF المدعومة؟", answer: "الأداة تدعم جميع أنواع ملفات PDF القياسية بما في ذلك ملفات PDF النصية، المستندات الممسوحة ضوئياً، العروض التقديمية المصدرة كـ PDF، النماذج، والتقارير. بعض ملفات PDF المشفرة أو المحمية بكلمة مرور قد لا تكون قابلة للقراءة. تظهر الأداة رسائل خطأ واضحة إذا تعذرت معالجة ملف PDF." },
];

const relatedTools = [
  { title: "تحويل Word إلى PDF", icon: "📄", href: "/tools/word-to-pdf" },
  { title: "PDF إلى Word", icon: "📄", href: "/tools/pdf-to-word" },
  { title: "دمج PDF", icon: "📎", href: "/tools/pdf-merger" },
  { title: "تقسيم PDF", icon: "✂️", href: "/tools/pdf-splitter" },
  { title: "ضغط PDF", icon: "📦", href: "/tools/pdf-compressor" },
  { title: "صور إلى PDF", icon: "🖼️", href: "/tools/image-to-pdf" },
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
      setError("الرجاء اختيار ملف PDF (.pdf)");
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
        setError("ملف PDF هذا محمي بكلمة مرور. الرجاء إزالة الحماية أولاً.");
      } else {
        setError("تعذرت معالجة ملف PDF هذا. تأكد من أنه ملف PDF صالح.");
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
      setError("حدث خطأ أثناء التحميل. الرجاء المحاولة مرة أخرى.");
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
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"أدوات PDF","url":"https://adwatak.cloud/category/daily"},{"name":"تحويل PDF إلى صور","url":"https://adwatak.cloud/tools/pdf-to-jpg"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="أدوات PDF" categorySlug="pdf" toolName="تحويل PDF إلى صور" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🖼️ تحويل PDF إلى صور (JPG/PNG)</h1>
        <p className="text-sm text-gray-500 mb-6">حوّل صفحات PDF إلى صور عالية الجودة — مجاني، خصوصي، في متصفحك</p>

        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors"
          >
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">اسحب وأفلت ملف PDF هنا</p>
            <p className="text-sm text-gray-400 mb-4">أو انقر لتصفح الملفات</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">اختر ملف PDF</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
            />
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3 mb-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <p className="font-semibold text-sm text-gray-800">{file.name}</p>
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} كيلوبايت · {totalPages} صفحة{totalPages !== 1 ? "ات" : "ة"}</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">جارٍ معالجة صفحات PDF...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>
            )}

            {!loading && pagePreviews.length > 0 && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-semibold text-gray-700">الصيغة:</label>
                    <select
                      value={format}
                      onChange={(e) => setFormat(e.target.value as "jpeg" | "png")}
                      className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white"
                    >
                      <option value="jpeg">JPG (.jpg)</option>
                      <option value="png">PNG (.png)</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">
                      {selectedPages.size} من {totalPages} صفحات محددة
                    </span>
                    <button onClick={selectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">تحديد الكل</button>
                    <button onClick={deselectAll} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300">إلغاء التحديد</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                  {pagePreviews.map((dataUrl, idx) => {
                    const pageNum = idx + 1;
                    const isSelected = selectedPages.has(pageNum);
                    const isMorePages = totalPages > 20 && idx === 19;
                    return (
                      <div key={idx} onClick={() => togglePage(pageNum)}
                        className={`relative rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${
                          isSelected ? "border-blue-500 shadow-md" : "border-gray-200 opacity-70 hover:opacity-90"
                        }`}>
                        {isMorePages ? (
                          <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-gray-400 text-sm font-semibold">
                            +{totalPages - 20} صفحة أخرى
                          </div>
                        ) : (
                          <img src={dataUrl} alt={`صفحة ${pageNum}`} className="w-full h-32 object-cover" />
                        )}
                        <div className={`absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                          isSelected ? "bg-blue-500 border-blue-500 text-white" : "bg-white border-gray-300 text-gray-500"
                        }`}>{pageNum}</div>
                      </div>
                    );
                  })}
                </div>

                {totalPages > 20 && pagePreviews.length === 20 && (
                  <div className="text-center text-xs text-gray-400 mb-4">
                    عرض أوائل 20 صفحة. سيتم تضمين جميع الـ {totalPages} صفحات في التحميل.
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleDownloadAll}
                    disabled={selectedPages.size === 0 || downloading}
                    className={`font-bold p-3 rounded-xl border-none text-base cursor-pointer transition-colors flex items-center justify-center gap-2 ${
                      selectedPages.size === 0 || downloading
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}>
                    {downloading ? (
                      <><span className="animate-spin">⏳</span> جاري التحميل...</>
                    ) : (
                      <>⬇️ تحميل {selectedPages.size > 1 ? `${selectedPages.size} صور` : "صورة"} {format === "jpeg" ? "(JPG)" : "(PNG)"}</>
                    )}
                  </button>
                  <button onClick={clearFile} className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors">
                    🔄 تحويل PDF آخر
                  </button>
                </div>
              </>
            )}

            {!loading && !error && pagePreviews.length === 0 && file && (
              <div className="text-center py-6 text-sm text-gray-400">
                لا توجد صفحات للمعاينة. قد يكون ملف PDF فارغاً أو غير قابل للقراءة.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 طريقة الاستخدام</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pr-5 space-y-1" dir="rtl">
          <li>ارفع ملف PDF بالنقر على منطقة الرفع أعلاه أو بسحبه وإفلاته</li>
          <li>تقوم الأداة بعرض كل صفحة كصورة مصغرة للمعاينة</li>
          <li>اختر الصفحات التي تريد تحويلها (أو اترك الكل محدداً)</li>
          <li>اختر صيغة JPG أو PNG</li>
          <li>انقر "تحميل الصور" لحفظ كل صفحة كملف صورة منفصل</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
