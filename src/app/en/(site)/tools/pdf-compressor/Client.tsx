"use client";
import { useState, useRef } from "react";
import FAQSection from "../../../../components/FAQSection";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

const faqs = [
  { question: "Does this tool compress images inside the PDF?", answer: "No. It re-saves the PDF with object streams through pdf-lib; it does not re-encode images or change their quality. To compress the images themselves, use an image compressor before building the PDF." },
  { question: "Can it hit a 1 MB or 2 MB target?", answer: "There is no target-size control and no guaranteed reduction. The output may be slightly smaller if the file structure was unoptimized, or the same size / slightly larger." },
  { question: "Does the text stay searchable?", answer: "Yes. Re-saving does not convert pages to images. The text remains text, pages stay in place, and no content is removed." },
  { question: "Does it work on password-protected PDFs?", answer: "It may fail on encrypted files. Open the file with its password in a PDF reader, save an unprotected copy, then try again." },
];

const relatedTools = [
  { title: "PDF Merger", icon: "📎", href: "/en/tools/pdf-merger" },
  { title: "PDF Splitter", icon: "✂️", href: "/en/tools/pdf-splitter" },
  { title: "Image to PDF", icon: "🖼️", href: "/en/tools/image-to-pdf" },
  { title: "PDF to Word", icon: "📝", href: "/en/tools/pdf-to-word" },
  { title: "Color Converter", icon: "🎨", href: "/en/tools/color-converter" },
  { title: "Unit Converter", icon: "📐", href: "/en/tools/unit-converter" },
];

const seoContent = [
  "A PDF structure re-saver. It opens the file and re-saves it with object streams through pdf-lib, which can trim some structural bytes. It does not re-encode or compress images, and it does not target a specific size such as 1 MB or 2 MB.",
  "When does the size drop? It may help files whose structure was never optimized, while an already optimized PDF can stay the same or grow slightly. There is no guaranteed reduction percentage; the result depends on the original file structure.",
  "Everything runs in your browser with no upload. The tool does not turn pages into images, remove text, or reorder pages. To compress the images themselves, use an image compressor before building the PDF.",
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
      alert("Could not re-save the file. Make sure it is a valid, unprotected PDF.");
    } finally {
      setProcessing(false);
    }
  };

  const schemaName = "PDF Structure Re-saver";
  const schemaDesc = "Re-save a PDF with object streams — no image re-encoding and no target size";
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/en/tools/pdf-compressor";
  const breadcrumbItems = [
    { name: "Home", url: "https://adwatak.cloud/en" },
    { name: "Converters", url: "https://adwatak.cloud/en/category/converters" },
    { name: "PDF Compressor", url: "https://adwatak.cloud/en/tools/pdf-compressor" },
  ];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", schemaCategory)} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <Breadcrumb category="Converters" categorySlug="converters" toolName="PDF Compressor" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📦 PDF Structure Re-saver</h1>
        <p className="text-sm text-gray-500 mb-6">Re-save with object streams — no image re-encoding</p>

        <div
          onClick={() => inputRef.current?.click()}
          className="bg-gray-50 rounded-xl p-10 text-center border-2 border-dashed border-gray-300 cursor-pointer hover:border-blue-400 transition-colors mb-4"
        >
          <p className="text-3xl mb-3">📦</p>
          <p className="text-gray-500">Click to select a PDF file</p>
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
                <strong>Use object streams</strong>
                <span className="block text-xs text-gray-500 mt-0.5">May trim structural bytes slightly. Does not re-encode images or target a specific size.</span>
              </span>
            </label>
            <button
              onClick={compress}
              disabled={processing}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-wait text-white font-bold py-3 px-6 rounded-xl transition-all cursor-pointer border-none text-base"
            >
              {processing ? "⏳ Re-saving..." : "📦 Re-save PDF"}
            </button>
          </>
        )}
      </div>
      <SEOContent content={seoContent} />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} />
      <ShareButtons lang="en" />
    </div>
  );
}
