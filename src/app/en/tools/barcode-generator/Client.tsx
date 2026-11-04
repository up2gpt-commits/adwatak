"use client";import { useState, useRef } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../components/StructuredData";import FAQSection from "../../../components/FAQSection";import RelatedTools from "../../../components/RelatedTools";import SEOContent from "../../../components/SEOContent";import Breadcrumb from "../../../components/Breadcrumb";import ShareButtons from "../../../components/ShareButtons";const barcodeTypes = [  { value: "code128", label: "Code 128", desc: "High density — supports all ASCII chars" },  { value: "code39", label: "Code 39", desc: "Letters + numbers — simple and common" },  { value: "ean13", label: "EAN-13", desc: "European standard — 13 digits" },  { value: "ean8", label: "EAN-8", desc: "European short — 8 digits" },  { value: "upc", label: "UPC-A", desc: "US standard — 12 digits" },  { value: "codabar", label: "Codabar", desc: "Libraries — healthcare" },  { value: "itf14", label: "ITF-14", desc: "Shipping cartons — 14 digits" },  { value: "pharmacode", label: "Pharmacode", desc: "Pharmaceutical industry" },];const faqs = [
  {
    "question": "What's the difference between the barcode types?",
    "answer": "Code 128: the most common choice for small products, with high density and support for all ASCII characters. EAN-13: European products, 13 digits. UPC-A: US products, 12 digits. Code 39: industrial use. Choose according to your store or partner requirements."
  },
  {
    "question": "Does a barcode support letters or only numbers?",
    "answer": "It depends on the type. Code 128 supports numbers, letters, and symbols. Code 39 supports numbers and uppercase letters. EAN and UPC are numbers only, each with a fixed number of digits. Codabar supports numbers plus the letters A–D."
  },
  {
    "question": "What is the minimum barcode size for printing?",
    "answer": "20 × 20 mm for a standard barcode. 30 × 15 mm for a flat barcode. Print at 300 DPI or higher. Test scanning from 10–30 cm. High contrast, black on white, is essential."
  },
  {
    "question": "How do I use a barcode for inventory?",
    "answer": "Print a barcode label for each product, attach it to the packaging, and use a scanner to read it at sale and receipt. Inventory systems such as Odoo and Zoho support barcodes."
  },
  {
    "question": "What is the difference between a barcode and a QR code?",
    "answer": "A barcode is one-dimensional: parallel lines, about 20–30 characters, read by a laser scanner, and common in stores. A QR code is two-dimensional: it holds up to 4,296 characters, is read by a camera, and covers more modern uses."
  },
  {
    "question": "Does a barcode expire?",
    "answer": "No. A barcode is a fixed image and never expires. The number it represents may expire if GS1 withdraws it from the market, but as long as the number is registered the barcode remains valid."
  },
  {
    "question": "Can I print a barcode with a regular printer?",
    "answer": "Yes, print it as a normal image. A laser printer gives better quality, and a thermal printer is best for high-volume production. A4 adhesive paper is available at stationery shops."
  },
  {
    "question": "Why is a barcode important for e-commerce?",
    "answer": "Amazon, Noon, and retail stores require a barcode for each product. A barcode speeds up inventory by 10×, reduces human error by removing manual number entry, and gives every product a unique number with no ambiguity."
  },
  {
    "question": "Is making a barcode really free and without a watermark?",
    "answer": "Yes. The generator produces a clean file with no watermark, no limit on the number of uses, and no account. You can use the image commercially on your product labels. If the product will enter a formal retail system, the number itself must be a GTIN registered with the licensing body."
  },
  {
    "question": "How do I make a barcode online without downloading software?",
    "answer": "Enter the number or text in the generator, choose the type (EAN-13, UPC-A, or Code 128), set the width and height, then press generate. The file downloads directly from the browser. No installation or registration is needed, and it works the same on computer and phone."
  },
  {
    "question": "How do I make a barcode for a PDF containing several labels?",
    "answer": "Generate each barcode separately at equal print dimensions, for example 4 × 2.5 cm, then place the images in one document in the required grid and export it as PDF. Insert the images at actual size without stretching or scaling, and leave white space around each code or it will fail to scan on the shelf. This generator exports SVG; place or convert it at the required size in your layout."
  },
  {
    "question": "What is the difference between EAN-13 and UPC-A, and which should I choose?",
    "answer": "EAN-13 uses 13 digits and is the standard in Europe, Asia, Egypt, and the Gulf states. UPC-A uses 12 digits and is the standard in the United States, Canada, and Amazon. Choose EAN-13 for local or supermarket sales in most markets, and UPC-A for the US market or Amazon."
  },
  {
    "question": "Why won't the scanner read the barcode I printed?",
    "answer": "The four most common reasons: the barcode is narrower than 30 mm, the image was stretched horizontally when inserted into a document, it was printed at low quality or on glossy paper, or the code is surrounded by something that blocks the quiet zone. Reprint at a larger size, on matte paper, at 300 DPI, and use the original file rather than a screenshot."
  },
  {
    "question": "Do I need an official number to make a barcode for a small product?",
    "answer": "For local, handmade, or online sales: no, you can generate an internal Code 128 code and use it to archive your products. To enter supermarket shelves or major stores: yes, you need a GTIN registered with the local barcode authority, and you may not use random numbers because they may conflict with another product. The barcode itself is only a visual representation; the scanner reads the number, so an unregistered number may not be recognised in a store."
  },
  {
    "question": "Is the downloaded file enough for printing, or do I need another format?",
    "answer": "The generator exports SVG, a vector format that stays sharp at any size. Place it in your label layout at the required dimensions, or print it directly. You do not need a PNG. Avoid screenshots or JPG conversions, which add noise around the sharp bars."
  },
  {
    "question": "Can I make an Arabic barcode?",
    "answer": "Code 128 can encode letters, but Arabic is uncommon in handheld scanners and stores. For Arabic names, a QR code is usually better because phones decode it easily. A linear barcode remains a technical format for numbers."
  },
  {
    "question": "Does the online barcode generator work on a phone, and how do I print from it?",
    "answer": "Yes. Set the dimensions in the preview, download the SVG, and place it in a design or print program at its natural size. For printing, use a white background and solid black bars with no gradients or transparency."
  }
];const relatedTools = [  { title: "QR Generator", icon: "🔳", href: "/en/tools/qr-generator" },  { title: "QR Reader", icon: "📷", href: "/en/tools/qr-reader" },  { title: "Invoice Generator", icon: "🧾", href: "/en/tools/invoice-generator" },  { title: "Random Number", icon: "🎲", href: "/en/tools/random-number" },  { title: "Password Generator", icon: "🔐", href: "/en/tools/password-generator" },  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },];const seoContent = [  "Barcode Generator — create professional barcodes for any product. Choose barcode type (Code 128, EAN-13, UPC-A, Code 39), enter the number, and get an SVG barcode ready for printing. Completely free, no signup.",  "Supported barcode types: Code 128 (high density), EAN-13 (European), UPC-A (US), Code 39 (industrial), EAN-8, Codabar, ITF-14, Pharmacode. Choose the right format for your needs.",  "Barcodes are visual representations of data as parallel lines of varying widths. They're read by optical scanners in stores and warehouses. Every retail product has a unique GTIN barcode.",  "Uses: retail checkout, inventory management, shipping/logistics, healthcare (patient/drug ID), libraries (book cataloging), and manufacturing (tracking components).",  "Free, browser-based, generates SVG format (infinitely scalable without quality loss). Download and print directly."];export default function Client() {  const [text, setText] = useState("5901234123457");  const [type, setType] = useState("code128");  const [width, setWidth] = useState(2);  const [height, setHeight] = useState(60);  const [barcodeSvg, setBarcodeSvg] = useState("");  const svgRef = useRef<HTMLDivElement>(null);  const generateBarcode = async () => {    if (!text.trim()) return;    try {      const JsBarcode = (await import("jsbarcode")).default;      const ns = "http://www.w3.org/2000/svg";      const svg = document.createElementNS(ns, "svg");      svg.setAttribute("width", "300");      svg.setAttribute("height", String(height + 40));      JsBarcode(svg, text, {        format: type, width, height, displayValue: true,        fontSize: 16, margin: 10, background: "#ffffff", lineColor: "#000000",      });      setBarcodeSvg(svg.outerHTML);    } catch {      setBarcodeSvg("<p style='color:red'>Error generating barcode. Check your input.</p>");    }  };  const downloadSvg = () => {    if (!barcodeSvg) return;    const blob = new Blob([barcodeSvg], { type: "image/svg+xml" });    const url = URL.createObjectURL(blob);    const a = document.createElement("a");    a.href = url; a.download = `barcode-${text.slice(0, 8)}.svg`; a.click();    URL.revokeObjectURL(url);  };  const schemaName = "Barcode Generator";  const schemaDesc = "Online Barcode Generator - free tool";  const schemaCategory = "Utility";  const schemaUrl = "https://adwatak.cloud/en/tools/barcode-generator";  const breadcrumbItems = [    { name: "Home", url: "https://adwatak.cloud/en" },    { name: "Generators", url: "https://adwatak.cloud/en/category/generators" },    { name: "Barcode Generator", url: "https://adwatak.cloud/en/tools/barcode-generator" },  ];  return (    <div className="max-w-[760px] mx-auto">      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'en', schemaCategory)} />      <StructuredData data={faqSchema(faqs)} />      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("How to use this tool", "Free online tool. Works directly in your browser. No registration required.", [{name:"Open the tool",text:"Navigate to this tool page on Adwatak"},{name:"Enter your data",text:"Fill in the required fields"},{name:"Get results",text:"Click the calculate or generate button"},{name:"Use or share",text:"Copy, download, or share the results"}],"less than a minute","en")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Generators" categorySlug="generators" toolName="Barcode Generator" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📊 Barcode Generator</h1>        <p className="text-sm text-gray-500 mb-6">Create professional barcodes for any product</p>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Number or text</label>          <input type="text" value={text} onChange={(e) => setText(e.target.value)}            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none font-mono" placeholder="5901234123457" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Barcode type</label>          <select value={type} onChange={(e) => setType(e.target.value)}            className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none font-inherit bg-white">            {barcodeTypes.map(t => <option key={t.value} value={t.value}>{t.label} — {t.desc}</option>)}          </select>        </div>        <div className="grid grid-cols-2 gap-4 mb-4">          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Line width (px)</label>            <input type="number" value={width} onChange={(e) => setWidth(parseInt(e.target.value) || 2)} min="1" max="10"              className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Height (px)</label>            <input type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value) || 60)} min="20" max="200"              className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" /></div>        </div>        <button onClick={generateBarcode}          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Generate Barcode</button>        {barcodeSvg && (          <div className="mt-6 p-6 bg-white rounded-xl border border-gray-200 text-center">            <div ref={svgRef} dangerouslySetInnerHTML={{ __html: barcodeSvg }} />            <button onClick={downloadSvg}              className="mt-4 bg-green-600 text-white font-bold p-3 rounded-xl border-none text-base cursor-pointer">⬇ Download SVG</button>          </div>        )}      </div>      <SEOContent content={seoContent} lang="en" />      <FAQSection faqs={faqs} lang="en" />      <RelatedTools tools={relatedTools} lang="en" />      <ShareButtons lang="en" />    </div>  );}