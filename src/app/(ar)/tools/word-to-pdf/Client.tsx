"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import { useState, useRef } from "react";
import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

/* ── تحويل Word إلى PDF ── */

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
  "حوّل ملفات Word (DOCX) إلى PDF مجاناً باستخدام أداة Word to PDF من أدواتك. لا حاجة لتثبيت برامج أو رفع الملفات لسيرفر — كل شيء يعمل في متصفحك. اختر ملف .docx، وشاهد معاينة للمحتوى، ثم حمّل الـ PDF بجودة عالية. مثالية لمشاركة المستندات، أرشفة الملفات، أو تقديم تقارير احترافية.",
  "كيفية استخدام محول Word إلى PDF: استخدم أداة Word to PDF المجانية بكل سهولة — اضغط على منطقة الرفع أو اسحب وأفلِت ملف .docx الخاص بك. الأداة تقوم بتحليل المستند فوراً باستخدام مكتبة Mammoth.js وتعرض معاينة. اضغط على 'تحميل PDF' ليتم تحويل الملف وتحميله كـ PDF — كل ذلك داخل متصفحك بدون إرسال أي بيانات لأي سيرفر.",
  "لماذا تستخدم محول Word إلى PDF من أدواتك؟ أداتنا خاصة 100% — كل التحويل يتم محلياً في متصفحك باستخدام مكتبات جافاسكريبت. لا يوجد رفع ملفات لأي سيرفر. مجانية تماماً بدون تسجيل أو علامات مائية أو حدود لحجم الملف. تدعم جميع ملفات .docx الحديثة من Microsoft Word وGoogle Docs وLibreOffice.",
  "تحويل Word إلى PDF هو أحد أهم أدوات تحويل المستندات. ملفات PDF تحافظ على التنسيق عبر جميع الأجهزة وأنظمة التشغيل، مما يجعلها مثالية لمشاركة المستندات المهنية والعقود والسير الذاتية والتقارير. سواء كنت طالباً تقدم مهمة أو محترفاً ترسل عرضاً، هذه الأداة تتعامل مع التحويل فوراً.",
];

const faqs = [
  {
    question: "هل محول Word إلى PDF مجاني؟",
    answer: "نعم! أداة تحويل Word إلى PDF من أدواتك مجانية تماماً بدون تسجيل أو اشتراك أو رسوم خفية. لا توجد علامات مائية على ملف PDF الناتج، ولا حدود لحجم الملف، ولا قيود على عدد الاستخدامات اليومية. يمكنك تحويل أي عدد من المستندات.",
  },
  {
    question: "هل مستنداتي خاصة وآمنة؟",
    answer: "بالتأكيد. كل التحويل يتم في متصفحك باستخدام مكتبات جافاسكريبت محلية (Mammoth.js و jsPDF). مستندك لا يغادر جهازك أبداً — لا يتم رفع أي ملفات لأي سيرفر. هذا يعني أن مستنداتك الحساسة والعقود والملفات الشخصية تبقى خاصة تماماً.",
  },
  {
    question: "ما هي صيغ الملفات المدعومة؟",
    answer: "أداتنا تدعم ملفات .docx التي تم إنشاؤها بواسطة Microsoft Word 2007 والإصدارات الأحدث، وGoogle Docs، وLibreOffice. الأداة تستخدم Mammoth.js لتحليل هيكل المستند مع الحفاظ على العناوين والفقرات والتنسيق الأساسي. الملفات القديمة .doc قد تحتاج تحويلاً إلى .docx أولاً.",
  },
  {
    question: "ما هي جودة ملف PDF الناتج؟",
    answer: "ملف PDF الناتج يحافظ على محتوى المستند النصي مع فواصل الفقرات والعناوين والهيكل العام. النص يُعرض بتنسيق نظيف قابل للطباعة والمشاركة والأرشفة. التنسيقات المعقدة مثل الجداول والصور قد تكون مبسطة.",
  },
  {
    question: "هل يمكن تحويل عدة ملفات في وقت واحد؟",
    answer: "حالياً، الأداة تحول ملفاً واحداً في كل مرة. لتحويل عدة مستندات، كرر العملية لكل ملف. بما أن المعالجة محلية وفورية، يمكنك تحويل أي عدد من الملفات تباعاً دون أي تأخير أو قيود.",
  },
  {
    question: "ماذا لو فشل تحويل الملف؟",
    answer: "أداتنا تتعامل مع ملفات .docx القياسية بشكل موثوق. إذا فشل التحويل، تأكد أن ملفك بصيغة .docx صالحة (وليست .doc قديمة) وأنه غير تالف. بعض المستندات المشفرة أو المحمية بكلمة مرور قد لا تكون قابلة للقراءة. الأداة تعرض رسائل خطأ واضحة لمساعدتك.",
  },
  {
    question: "هل أحتاج لتثبيت برامج؟",
    answer: "لا حاجة لتثبيت أي برامج! كل التحويل يتم في متصفح الويب الخاص بك باستخدام مكتبات جافاسكريبت. لا تحميلات، ولا إضافات، ولا حاجة لإنشاء حساب. فقط افتح الصفحة، ارفع ملفك، وحمّل الـ PDF المحول فوراً.",
  },
];

const relatedTools = [
  { title: "PDF إلى Word", icon: "📄", href: "/tools/pdf-to-word" },
  { title: "دمج PDF", icon: "📎", href: "/tools/pdf-merger" },
  { title: "تقسيم PDF", icon: "✂️", href: "/tools/pdf-splitter" },
  { title: "ضغط PDF", icon: "📦", href: "/tools/pdf-compressor" },
  { title: "صورة إلى PDF", icon: "🖼️", href: "/tools/image-to-pdf" },
  { title: "تغيير حجم الصور", icon: "📐", href: "/tools/image-resizer" },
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
      setError("الرجاء اختيار ملف .docx (Word)");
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
      setError("تعذر قراءة هذا الملف. تأكد أنه ملف Word صالح.");
      console.error("Mammoth error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    handleFileSelect(droppedFile);
  };

  const handleDownloadPdf = async () => {
    if (!previewHtml) return;

    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxLineWidth = pageWidth - margin * 2;
    const charsPerLine = Math.floor(maxLineWidth / 3);

    const plainText = htmlToText(previewHtml);
    const lines = wrapText(plainText, charsPerLine);

    let y = 20;
    const lineHeight = 5.5;

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(file?.name.replace(/\.docx$/i, "") || "المستند المحول", margin, y);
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

  const clearFile = () => {
    setFile(null);
    setPreviewHtml("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6" dir="rtl">
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"أدوات PDF","url":"https://adwatak.cloud/category/daily"},{"name":"تحويل Word إلى PDF","url":"https://adwatak.cloud/tools/word-to-pdf"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="أدوات PDF" categorySlug="pdf" toolName="تحويل Word إلى PDF" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📄 تحويل Word إلى PDF</h1>
        <p className="text-sm text-gray-500 mb-6">حوّل ملفات .docx إلى PDF — مجاني، خاص، وفي متصفحك</p>

        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors"
          >
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">أسقط ملف .docx هنا</p>
            <p className="text-sm text-gray-400 mb-4">أو اضغط لتصفح الملفات</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">اختيار ملف Word</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".docx"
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
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} ك.ب</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">جاري تحليل المستند...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>
            )}

            {previewHtml && !loading && (
              <>
                <div className="border border-gray-200 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto bg-white">
                  <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">معاينة</p>
                  <div className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleDownloadPdf}
                    className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    ⬇️ تحميل PDF
                  </button>
                  <button
                    onClick={clearFile}
                    className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors"
                  >
                    🔄 تحويل ملف آخر
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 طريقة الاستخدام</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pr-5 space-y-1">
          <li>ارفع ملف .docx بالضغط على المنطقة أعلاه أو السحب والإفلات</li>
          <li>الأداة تحلل المستند تلقائياً وتعرض معاينة</li>
          <li>اضغط "تحميل PDF" لحفظ الملف المحول</li>
          <li>خلص! ملفك يبقى خاص — ولا شيء يُرفع لأي سيرفر</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
