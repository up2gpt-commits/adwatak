"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

interface Result {
  pixels: number;
  inches: number;
  cm: number;
  mm: number;
  points: number;
  picas: number;
}

function convertPixel(px: number, dpi: number): Result {
  return {
    pixels: px,
    inches: px / dpi,
    cm: (px / dpi) * 2.54,
    mm: (px / dpi) * 25.4,
    points: px * 72 / dpi,
    picas: px * 6 / dpi,
  };
}

const seoContent = [
  "Our Pixel Converter lets you instantly convert pixels to centimeters, inches, millimeters, points, and picas at any DPI or PPI setting. Essential for web designers, graphic artists, and print professionals.",
  "Simply enter the pixel value, set your DPI (dots per inch) — standard is 72 for web, 300 for print — and get precise physical dimensions in all major units simultaneously.",
  "Understanding pixel-to-physical conversion is critical for responsive web design, image sizing, document layout, and ensuring your graphics display correctly across screens and print media.",
  "DPI (dots per inch) determines how many pixels fit in one inch. At 300 DPI, a 900px image prints at 3 inches. At 72 DPI (standard screen), the same 900px displays at 12.5 inches.",
  "Use our free Pixel Converter for design mockups, print layouts, icon sizing, CSS media queries, or any project requiring accurate pixel-to-physical measurement conversions.",
];

const faqs = [
  { question: "What is DPI and why does it matter?", answer: "DPI (Dots Per Inch) determines how densely pixels are packed. Higher DPI = sharper prints. Web uses 72 DPI, print uses 300 DPI. Changing DPI changes physical size without changing pixel count." },
  { question: "How do I convert pixels to centimeters?", answer: "Divide pixels by DPI to get inches, then multiply by 2.54. For example: 900px ÷ 300 DPI × 2.54 = 7.62 cm. Our converter does this instantly for any DPI." },
  { question: "What is the standard DPI for web design?", answer: "72 DPI is the traditional standard for web screens. However, modern high-DPI displays (Retina) use 144-300 DPI. Use our converter to see how your design scales across different DPI settings." },
  { question: "Can I convert pixels for print design?", answer: "Yes! Print typically uses 300 DPI. Enter your pixel dimensions and set DPI to 300 to see the exact print size in inches or centimeters. Perfect for brochures, flyers, and posters." },
  { question: "What's the difference between PPI and DPI?", answer: "PPI (Pixels Per Inch) refers to screen displays, while DPI (Dots Per Inch) refers to print. They're often used interchangeably. Our converter works for both." },
];

export default function Client() {
  const [pixels, setPixels] = useState<string>("100");
  const [dpi, setDpi] = useState<string>("72");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleConvert = () => {
    const px = parseFloat(pixels);
    const d = parseFloat(dpi);
    if (!px || px < 0 || !d || d < 1) return;
    setResults([convertPixel(px, d)]);
    setShow(true);
  };

  const presets = [[72, "Web (72 DPI)"], [96, "Windows (96 DPI)"], [144, "Retina (144 DPI)"], [300, "Print (300 DPI)"], [600, "Hi-Res Print (600 DPI)"]];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Pixel Converter", "Convert pixels to cm, inches, mm, points, and picas at any DPI — free online pixel converter", "https://adwatak.cloud/en/tools/pixel-converter", "en", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Converters", url: "https://adwatak.cloud/en/tools" }, { name: "Pixel Converter", url: "https://adwatak.cloud/en/tools/pixel-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="en" category="Converters" categorySlug="tools" toolName="Pixel Converter" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🔲 Pixel Converter</h1>
        <p className="text-gray-600 mb-6">Convert pixels to physical units — cm, inches, mm, points, picas</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pixels</label>
            <input type="number" value={pixels} onChange={(e) => setPixels(e.target.value)} min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">DPI / PPI</label>
            <input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} min="1" max="2400" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map(([val, label]) => (
            <button key={val} onClick={() => { setDpi(String(val)); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${parseFloat(dpi) === val ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>
          ))}
        </div>

        <button onClick={handleConvert} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Convert</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📏 Conversion Results</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-600">Unit</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Value</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium" colSpan={2}>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Pixels</div><div className="text-lg font-bold">{r.pixels}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Inches</div><div className="text-lg font-bold">{r.inches.toFixed(4)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Centimeters</div><div className="text-lg font-bold">{r.cm.toFixed(4)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Millimeters</div><div className="text-lg font-bold">{r.mm.toFixed(2)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Points</div><div className="text-lg font-bold">{r.points.toFixed(2)}</div></div>
                        <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Picas</div><div className="text-lg font-bold">{r.picas.toFixed(4)}</div></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-2">At {dpi} DPI: 1 inch = {dpi} pixels</p>
        </div>
      )}

      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
