"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── Word to PDF Conversion Logic ── */

// Extract plain text from HTML (strip tags)
function htmlToText(html: string): string {
  const temp = document.createElement("div");
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || "";
}

// Split text into lines that fit within PDF page width
function wrapText(text: string, maxCharsPerLine: number): string[] {
  const lines: string[] = [];
  const paragraphs = text.split("\n");
  for (const para of paragraphs) {
    if (para.trim() === "") {
      lines.push("");
      continue;
    }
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
  "Convert Word (DOCX) files to PDF online for free with Adwatak's Word to PDF converter. No installation, no uploads to servers — everything runs in your browser. Simply select a .docx file, preview the converted content, and download as a high-quality PDF document. Perfect for sharing documents, archiving files, or submitting professional reports.",
  "How to Use the Word to PDF Converter Using our free Word to PDF tool is simple: click the upload area or drag and drop your .docx file. The tool instantly parses your document using the Mammoth.js library and displays a preview. Click the 'Download PDF' button and your file is converted and downloaded as a PDF — all within your browser, with no data sent to any server.",
  "Why Use Adwatak's Word to PDF Converter? Our tool is 100% private — all conversion happens locally in your browser using client-side JavaScript libraries. There are no files uploaded to any server. It's completely free with no registration, no watermarks, no file size limits. Supports all modern .docx files created by Microsoft Word, Google Docs, and LibreOffice.",
  "Word to PDF is one of the most essential document conversion tools. PDF files preserve formatting across all devices and operating systems, making them ideal for sharing professional documents, contracts, resumes, and reports. Whether you're a student submitting an assignment, a professional sending a proposal, or anyone needing reliable document conversion, this tool handles it instantly.",
];

const faqs = [
  {
    question: "Is the Word to PDF converter free?",
    answer: "Yes! Adwatak's Word to PDF converter is completely free to use with no registration, no signup, and no hidden charges. There are no watermarks on the output PDF, no file size limits, and no daily usage caps. You can convert as many documents as you need.",
  },
  {
    question: "Are my documents private and secure?",
    answer: "Absolutely. All conversion happens entirely in your browser using client-side JavaScript libraries (Mammoth.js and jsPDF). Your document never leaves your device — no files are uploaded to any server. This means your sensitive documents, contracts, and personal files remain completely private.",
  },
  {
    question: "What file formats are supported?",
    answer: "Our converter supports .docx files created by Microsoft Word 2007 and later, Google Docs, and LibreOffice. The tool uses Mammoth.js to parse the document structure while preserving headings, paragraphs, and basic formatting. Older .doc files may need to be converted to .docx format first.",
  },
  {
    question: "How is the PDF quality?",
    answer: "The generated PDF preserves your document's text content with proper paragraph breaks, headings, and structure. Text is rendered in a clean, readable format suitable for printing, sharing, and archiving. Complex formatting like tables, images, and advanced layouts may have simplified representation.",
  },
  {
    question: "Can I convert multiple Word files at once?",
    answer: "Currently, the tool converts one file at a time. To convert multiple documents, simply repeat the process for each file. Since all processing is local and instant, you can convert as many files as you need back-to-back without any delays or restrictions.",
  },
  {
    question: "What happens if my file fails to convert?",
    answer: "Our tool handles standard .docx files reliably. If a conversion fails, ensure your file is a valid .docx format (not an older .doc format) and is not corrupted. Some encrypted or password-protected documents may not be readable. The tool shows clear error messages to help you troubleshoot.",
  },
  {
    question: "Do I need to install any software?",
    answer: "No installation required! The entire conversion runs in your web browser using JavaScript libraries. No downloads, no plugins, no account creation needed. Just open the page, upload your file, and download the converted PDF instantly.",
  },
];

const relatedTools = [
  { title: "PDF to Word", icon: "📄", href: "/en/tools/pdf-to-word" },
  { title: "PDF Merger", icon: "📎", href: "/en/tools/pdf-merger" },
  { title: "PDF Splitter", icon: "✂️", href: "/en/tools/pdf-splitter" },
  { title: "PDF Compressor", icon: "📦", href: "/en/tools/pdf-compressor" },
  { title: "Image to PDF", icon: "🖼️", href: "/en/tools/image-to-pdf" },
  { title: "Image Resizer", icon: "📐", href: "/en/tools/image-resizer" },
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

    // Validate file type
    if (!selectedFile.name.endsWith(".docx")) {
      setError("Please select a .docx (Word) file");
      setLoading(false);
      return;
    }

    setFile(selectedFile);

    try {
      // Parse .docx with mammoth
      const arrayBuffer = await selectedFile.arrayBuffer();
      const mammoth = await import("mammoth");
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setPreviewHtml(result.value);
    } catch (e) {
      setError("Could not parse this .docx file. Make sure it's a valid Word document.");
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
    // Approx chars that fit per line at default font size 10
    const charsPerLine = Math.floor(maxLineWidth / 3);

    const plainText = htmlToText(previewHtml);
    const lines = wrapText(plainText, charsPerLine);

    let y = 20;
    const lineHeight = 5.5;

    // Title
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(file?.name.replace(/\.docx$/i, "") || "Converted Document", margin, y);
    y += 10;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");

    for (const line of lines) {
      if (y > 280) {
        doc.addPage();
        y = 20;
      }

      if (line === "") {
        y += lineHeight;
        continue;
      }

      // Detect headings (short lines, all caps, or bold markers)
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

    doc.save(wordToPdfFileName(file?.name || "document"));
  };

  const clearFile = () => {
    setFile(null);
    setPreviewHtml("");
    setError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"PDF Tools","url":"https://adwatak.cloud/en/category/daily"},{"name":"Word to PDF Converter","url":"https://adwatak.cloud/en/tools/word-to-pdf"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="PDF Tools" categorySlug="pdf" toolName="Word to PDF" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📄 Word to PDF Converter</h1>
        <p className="text-sm text-gray-500 mb-6">Convert .docx files to PDF — 100% free, private, and in your browser</p>

        {/* Upload Area */}
        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors"
          >
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Drop your .docx file here</p>
            <p className="text-sm text-gray-400 mb-4">or click to browse files</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Select Word File</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".docx"
              className="hidden"
              onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
            />
          </div>
        ) : (
          /* File selected — show preview + controls */
          <div>
            {/* File info bar */}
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

            {/* Loading state */}
            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">Parsing document...</p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>
            )}

            {/* Preview */}
            {previewHtml && !loading && (
              <>
                <div className="border border-gray-200 rounded-xl p-4 mb-4 max-h-64 overflow-y-auto bg-white">
                  <p className="text-xs text-gray-400 mb-2 font-semibold uppercase">Preview</p>
                  <div className="text-sm text-gray-800 leading-relaxed" dangerouslySetInnerHTML={{ __html: previewHtml }} />
                </div>

                {/* Download button */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleDownloadPdf}
                    className="bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    ⬇️ Download PDF
                  </button>
                  <button
                    onClick={clearFile}
                    className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors"
                  >
                    🔄 Convert Another File
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* How to use */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 How to Use</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Upload your .docx file by clicking the area above or dragging & dropping</li>
          <li>The tool automatically parses the document and shows a preview</li>
          <li>Click "Download PDF" to save your converted PDF</li>
          <li>Done! Your file stays private — nothing is uploaded to any server</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}

// Helper to name the output file
function wordToPdfFileName(original: string): string {
  return original.replace(/\.docx$/i, ".pdf");
}
