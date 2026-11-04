"use client";
import { useState, useRef } from "react";
import FAQSection from "../../../components/FAQSection";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const faqs = [
  { question: "هل الأداة تضغط الصور داخل PDF؟", answer: "لا. الأداة تعيد حفظ ملف PDF باستخدام Object Streams في pdf-lib، ولا تعيد ترميز الصور ولا تغيّر جودتها. لضغط الصور استخدم أداة ضغط الصور قبل إنشاء PDF." },
  { question: "هل يمكن الوصول إلى حجم 1 ميجابايت أو 2 ميجابايت؟", answer: "لا يوجد خيار لحجم مستهدف، ولا تضمن الأداة نسبة تقليل معينة. قد ينخفض الحجم قليلًا إذا كانت بنية الملف غير محسّنة، وقد يبقى كما هو أو يزيد قليلًا." },
  { question: "هل يبقى النص قابلًا للبحث والنسخ؟", answer: "نعم. إعادة الحفظ لا تحوّل الصفحات إلى صور، ويبقى النص كما هو. الأداة لا تحذف صفحات ولا تغيّر ترتيبها." },
  { question: "هل تعمل على ملف PDF محمي بكلمة سر؟", answer: "قد تفشل الأداة إذا كان الملف مشفرًا. افتحه بكلمة المرور في قارئ PDF ثم احفظ نسخة جديدة بدون حماية قبل المحاولة." },
];

const relatedTools = [
  { title: "دمج ملفات PDF", icon: "📎", href: "/tools/pdf-merger" },
  { title: "تقسيم PDF", icon: "✂️", href: "/tools/pdf-splitter" },
  { title: "صورة إلى PDF", icon: "🖼️", href: "/tools/image-to-pdf" },
  { title: "PDF إلى Word", icon: "📝", href: "/tools/pdf-to-word" },
  { title: "تحويل الألوان", icon: "🎨", href: "/tools/color-converter" },
  { title: "تحويل الوحدات", icon: "📐", href: "/tools/unit-converter" },
];

const seoContent = [
  "أداة إعادة حفظ PDF بضغط بنية الملف. تفتح الملف وتعيد حفظه باستخدام Object Streams في pdf-lib، ما قد يقلل بعض البايتات البنيوية. الأداة لا تعيد ترميز الصور ولا تضغطها، ولا تستهدف حجمًا محددًا مثل 1 ميجابايت أو 2 ميجابايت.",
  "متى ينخفض الحجم؟ قد يفيد ذلك الملفات ذات البنية غير المحسّنة، بينما لا يتغير الحجم أو يزيد قليلًا في الملفات المحسّنة مسبقًا. لا توجد نسبة تقليل مضمونة، والنتيجة تعتمد على بنية الملف الأصلي.",
  "كل المعالجة تتم في المتصفح بدون رفع الملف إلى خادم. الأداة لا تحوّل الصفحات إلى صور، ولا تحذف النص، ولا تغيّر ترتيب الصفحات. لضغط الصور نفسها استخدم أداة ضغط الصور قبل بناء PDF.",
];

export default function Client() {
  const [file, setFile] = useState<File | null>(null);
  const [useObjectStreams, setUseObjectStreams] = useState(true);
  const [processing, setProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const compress = async () => {
    if (!file) return;
    setProcessing(true);
    try {
      const { PDFDocument } = await import("pdf-lib");
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
      const compressedBytes = await pdf.save({
        useObjectStreams,
        addDefaultPage: false,
        objectsPerTick: 50,
      });
      const blob = new Blob([compressedBytes.buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `resaved-${file.name}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("حدث خطأ في إعادة حفظ الملف. تأكد من أن الملف PDF صحيح وغير محمي.");
    } finally {
      setProcessing(false);
    }
  };

  const schemaName = "إعادة حفظ PDF بضغط بنية الملف";
  const schemaDesc = "أعد حفظ ملف PDF باستخدام Object Streams دون إعادة ترميز الصور أو استهداف حجم محدد";
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/tools/pdf-compressor";
  const breadcrumbItems = [
    { name: "الرئيسية", url: "https://adwatak.cloud" },
    { name: "محولات", url: "https://adwatak.cloud/category/converters" },
    { name: "ضغط ملفات PDF", url: "https://adwatak.cloud/tools/pdf-compressor" },
  ];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "ar", schemaCategory)} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb category="محولات" categorySlug="converters" toolName="ضغط ملفات PDF" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📦 ضغط بنية PDF</h1>
        <p className="text-sm text-gray-500 mb-6">إعادة حفظ الملف باستخدام Object Streams — دون إعادة ترميز الصور</p>

        <div
          onClick={() => inputRef.current?.click()}
          className="bg-gray-50 rounded-xl p-10 text-center border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-400 transition-colors mb-4"
        >
          <p className="text-3xl mb-3">📦</p>
          <p className="text-gray-500">اضغط لاختيار ملف PDF</p>
          <input ref={inputRef} type="file" accept=".pdf" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) setFile(f);
          }} className="hidden" />
        </div>

        {file && (
          <div className="bg-green-50 rounded-xl p-4 border border-green-200 mb-4">
            <p className="text-sm text-green-800">{file.name} — {(file.size / 1024).toFixed(0)} KB</p>
          </div>
        )}

        {file && (
          <>
            <label className="flex items-start gap-2 text-sm p-3 border-2 border-gray-200 rounded-xl cursor-pointer mb-4">
              <input type="checkbox" checked={useObjectStreams} onChange={() => setUseObjectStreams(!useObjectStreams)} className="w-4 h-4 mt-0.5" />
              <span>
                <strong>استخدام Object Streams</strong>
                <span className="block text-xs text-gray-500 mt-0.5">قد يقلل حجم بنية الملف قليلًا. لا يعيد ترميز الصور ولا يستهدف حجمًا محددًا.</span>
              </span>
            </label>
            <button
              onClick={compress}
              disabled={processing}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-wait text-white font-bold py-3 px-6 rounded-xl transition-all cursor-pointer border-none text-base"
            >
              {processing ? "⏳ جارٍ إعادة الحفظ..." : "📦 إعادة حفظ الملف"}
            </button>
          </>
        )}
      </div>
      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
