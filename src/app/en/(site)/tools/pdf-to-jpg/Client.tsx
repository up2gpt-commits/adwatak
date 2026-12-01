"use client";
import StructuredData, { breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import { useState, useRef, useCallback } from "react";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

/* ── PDF to JPG / PNG Conversion Logic ── */

// Renders a single PDF page to a canvas and returns the data URL
async function renderPageToDataUrl(
  pdfDoc: any,
  pageNum: number,
  scale: number = 1.5
): Promise<string> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas.toDataURL("image/jpeg", 0.92);
}

// Convert a single page to a Blob for download
async function pageToBlob(
  pdfDoc: any,
  pageNum: number,
  format: "jpeg" | "png",
  scale: number = 2
): Promise<Blob> {
  const page = await pdfDoc.getPage(pageNum);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  const ctx = canvas.getContext("2d")!;
  // Fill white background (PDFs may have transparent bg)
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Canvas toBlob failed"));
      },
      format === "jpeg" ? "image/jpeg" : "image/png",
      format === "jpeg" ? 0.92 : undefined
    );
  });
}

function padNum(n: number, digits: number = 3): string {
  return String(n).padStart(digits, "0");
}

function getFileName(pdfName: string, pageNum: number, totalPages: number, format: string): string {
  const base = pdfName.replace(/\.pdf$/i, "");
  const digits = String(totalPages).length;
  return `${base}-page-${padNum(pageNum, digits)}.${format}`;
}

const seoContent = [
  "Convert PDF pages to high-quality JPG or PNG images online for free with Adwatak's PDF to JPG converter. No installation, no uploads to servers — everything runs in your browser. Simply upload a PDF file, preview each page, select the ones you need, and download them as individual images. Perfect for extracting images from PDFs, creating thumbnails, or sharing PDF content as pictures.",
  "How to Use the PDF to JPG Converter: click the upload area or drag and drop your PDF file. The tool instantly renders each page using the PDF.js library and displays previews. Select which pages to export using the checkboxes, choose between JPG or PNG format, then click the download button. Each selected page is downloaded as a separate image — all within your browser with no data sent to any server.",
  "Why Use Adwatak's PDF to JPG Converter? Our tool is 100% private — all processing happens locally in your browser using client-side JavaScript. PDF files are never uploaded to any server. It's completely free with no registration, no watermarks, no file size limits. Supports any standard PDF file including scanned documents, presentations, reports, and forms.",
  "PDF to image conversion is essential for many workflows: inserting PDF pages into presentations, sharing document content on social media, creating website thumbnails, extracting charts or diagrams, and archiving document pages as universally viewable images. Whether you're a student, professional, or content creator, this tool handles PDF page extraction instantly.",
];

const faqs = [
  {
    question: "Is the PDF to JPG converter free?",
    answer: "Yes! Adwatak's PDF to JPG converter is completely free to use with no registration, no signup, and no hidden charges. There are no watermarks on the output images, no file size limits, and no daily usage caps. You can convert as many PDFs as you need.",
  },
  {
    question: "Are my PDF documents private and secure?",
    answer: "Absolutely. All PDF rendering and conversion happens entirely in your browser using the client-side PDF.js library. Your PDF file never leaves your device — no files are uploaded to any server. This means your sensitive documents, contracts, and personal files remain completely private.",
  },
  {
    question: "What image formats are supported?",
    answer: "The tool supports both JPG and PNG output formats. JPG produces smaller file sizes with good quality (92% compression), ideal for sharing and social media. PNG produces larger files with lossless quality, ideal for screenshots, diagrams, and documents with text where clarity matters. You can choose the format before downloading.",
  },
  {
    question: "Can I convert specific pages instead of the whole PDF?",
    answer: "Yes! After uploading your PDF, you'll see previews of all pages with checkboxes. Simply uncheck the pages you don't need, and only the selected pages will be downloaded. This saves time and storage space when you only need a few pages from a large document.",
  },
  {
    question: "What is the maximum PDF file size?",
    answer: "Since all processing happens locally in your browser, the maximum file size depends on your device's available memory. Most modern computers can handle PDFs up to 100MB or more. Very large files (500+ pages) may take longer to render but still work. If you encounter issues, try converting smaller sections of your document.",
  },
  {
    question: "How is the output image quality?",
    answer: "The output images are rendered at 2x resolution (double the PDF's native resolution), producing crisp, high-quality images suitable for printing, presentations, and sharing. JPG output uses 92% quality which balances file size and visual fidelity. PNG output is lossless for maximum clarity on text and diagrams.",
  },
  {
    question: "What type of PDF files are supported?",
    answer: "The tool supports all standard PDF files including text-based PDFs, scanned documents (image-based PDFs), presentations exported as PDF, forms, and reports. Some encrypted or password-protected PDFs may not be readable. The tool shows clear error messages if a PDF cannot be processed.",
  },
];

const relatedTools = [
  { title: "Word to PDF", icon: "📄", href: "/en/tools/word-to-pdf" },
  { title: "PDF to Word", icon: "📄", href: "/en/tools/pdf-to-word" },
  { title: "PDF Merger", icon: "📎", href: "/en/tools/pdf-merger" },
  { title: "PDF Splitter", icon: "✂️", href: "/en/tools/pdf-splitter" },
  { title: "PDF Compressor", icon: "📦", href: "/en/tools/pdf-compressor" },
  { title: "Image to PDF", icon: "🖼️", href: "/en/tools/image-to-pdf" },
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
      setError("Please select a PDF file (.pdf)");
      setLoading(false);
      return;
    }

    setFile(selectedFile);

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdfjsLib = await import("pdfjs-dist");

      // Set worker path
      const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      setPdfDocRef(pdfDoc);
      const numPages = pdfDoc.numPages;
      setTotalPages(numPages);

      // Render first few pages as previews (cap at 20 for performance)
      const previewCount = Math.min(numPages, 20);
      const previews: string[] = [];
      for (let i = 1; i <= previewCount; i++) {
        const dataUrl = await renderPageToDataUrl(pdfDoc, i, 0.5);
        previews.push(dataUrl);
      }
      setPagePreviews(previews);
      // Select all pages by default
      setSelectedPages(new Set(Array.from({ length: numPages }, (_, i) => i + 1)));
    } catch (e: any) {
      console.error("PDF.js error:", e);
      if (e?.message?.includes("password") || e?.name === "PasswordException") {
        setError("This PDF is password-protected. Please unlock it first.");
      } else {
        setError("Could not parse this PDF file. Make sure it's a valid PDF document.");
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
        // Small delay between downloads to avoid browser blocking
        await new Promise((r) => setTimeout(r, 200));
      }
    } catch (e) {
      console.error("Download error:", e);
      setError("An error occurred while downloading. Please try again.");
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
      <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"PDF Tools","url":"https://adwatak.cloud/en/category/daily"},{"name":"PDF to JPG / PNG Converter","url":"https://adwatak.cloud/en/tools/pdf-to-jpg"}])} /><StructuredData data={faqSchema(faqs)} /><Breadcrumb category="PDF Tools" categorySlug="pdf" toolName="PDF to JPG" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🖼️ PDF to JPG / PNG Converter</h1>
        <p className="text-sm text-gray-500 mb-6">Convert PDF pages to images — 100% free, private, in your browser</p>

        {/* Upload Area */}
        {!file ? (
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center cursor-pointer hover:border-blue-400 transition-colors"
          >
            <div className="text-5xl mb-4">📄</div>
            <p className="text-lg font-semibold text-gray-700 mb-2">Drop your PDF file here</p>
            <p className="text-sm text-gray-400 mb-4">or click to browse files</p>
            <span className="inline-block bg-blue-600 text-white px-6 py-2 rounded-xl text-sm font-semibold">Select PDF File</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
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
                  <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB · {totalPages} page{totalPages !== 1 ? "s" : ""}</p>
                </div>
              </div>
              <button onClick={clearFile} className="text-gray-400 hover:text-red-500 text-xl">&times;</button>
            </div>

            {/* Loading state */}
            {loading && (
              <div className="text-center py-8">
                <div className="animate-spin text-3xl mb-2">⏳</div>
                <p className="text-sm text-gray-500">Rendering PDF pages...</p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 text-red-700 text-sm">{error}</div>
            )}

            {/* Format selector + page controls */}
            {!loading && pagePreviews.length > 0 && (
              <>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-semibold text-gray-700">Format:</label>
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
                      {selectedPages.size} of {totalPages} pages selected
                    </span>
                    <button
                      onClick={selectAll}
                      className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300"
                    >
                      Select All
                    </button>
                    <button
                      onClick={deselectAll}
                      className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300"
                    >
                      Deselect All
                    </button>
                  </div>
                </div>

                {/* Page Previews Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                  {pagePreviews.map((dataUrl, idx) => {
                    const pageNum = idx + 1;
                    const isSelected = selectedPages.has(pageNum);
                    const isMorePages = totalPages > 20 && idx === 19;
                    return (
                      <div
                        key={idx}
                        onClick={() => togglePage(pageNum)}
                        className={`relative rounded-lg border-2 overflow-hidden cursor-pointer transition-all ${
                          isSelected ? "border-blue-500 shadow-md" : "border-gray-200 opacity-70 hover:opacity-90"
                        }`}
                      >
                        {isMorePages ? (
                          <div className="w-full h-32 flex items-center justify-center bg-gray-100 text-gray-400 text-sm font-semibold">
                            +{totalPages - 20} more pages
                          </div>
                        ) : (
                          <img src={dataUrl} alt={`Page ${pageNum}`} className="w-full h-32 object-cover" />
                        )}
                        <div className={`absolute top-1 right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                          isSelected ? "bg-blue-500 border-blue-500 text-white" : "bg-white border-gray-300 text-gray-500"
                        }`}>
                          {pageNum}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Show remaining pages indicator if > 20 */}
                {totalPages > 20 && pagePreviews.length === 20 && (
                  <div className="text-center text-xs text-gray-400 mb-4">
                    Showing first 20 pages. All {totalPages} pages will be included in download.
                  </div>
                )}

                {/* Download button */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleDownloadAll}
                    disabled={selectedPages.size === 0 || downloading}
                    className={`font-bold p-3 rounded-xl border-none text-base cursor-pointer transition-colors flex items-center justify-center gap-2 ${
                      selectedPages.size === 0 || downloading
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {downloading ? (
                      <>
                        <span className="animate-spin">⏳</span> Downloading...
                      </>
                    ) : (
                      <>
                        ⬇️ Download {selectedPages.size > 1 ? `${selectedPages.size} Images` : "Image"}
                        {format === "jpeg" ? " (JPG)" : " (PNG)"}
                      </>
                    )}
                  </button>
                  <button
                    onClick={clearFile}
                    className="bg-gray-200 text-gray-700 font-semibold p-3 rounded-xl border-none text-base cursor-pointer hover:bg-gray-300 transition-colors"
                  >
                    🔄 Convert Another PDF
                  </button>
                </div>
              </>
            )}

            {/* No previews but file selected (edge case) */}
            {!loading && !error && pagePreviews.length === 0 && file && (
              <div className="text-center py-6 text-sm text-gray-400">
                No pages to preview. The PDF may be empty or unreadable.
              </div>
            )}
          </div>
        )}
      </div>

      {/* How to use */}
      <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 sm:p-6 mb-6">
        <h2 className="text-base sm:text-lg font-bold mb-2">📋 How to Use</h2>
        <ol className="text-sm text-gray-700 leading-7 list-decimal pl-5 space-y-1">
          <li>Upload your PDF file by clicking the area above or dragging & dropping</li>
          <li>The tool renders each page as a preview image</li>
          <li>Select which pages to convert (or leave all selected)</li>
          <li>Choose JPG or PNG format</li>
          <li>Click &quot;Download Images&quot; to save each page as a separate image file</li>
        </ol>
      </div>

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
