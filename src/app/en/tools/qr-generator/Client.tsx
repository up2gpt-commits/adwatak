"use client";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import QrGenerator from "../../../components/QrGenerator";

const faqs = [
  { question: "What is a QR code?", answer: "Quick Response code — a 2D barcode readable by smartphones and scanners. Stores URLs, text, contact info, Wi-Fi credentials, and more. QR codes hold up to 4,296 alphanumeric characters or 2,953 bytes of binary data." },
  { question: "How to scan a QR code?", answer: "Most smartphones: open camera app, point at QR code. iPhone: Camera app detects automatically. Android: Google Lens or Camera app. No separate app needed on modern phones. Third-party scanners offer more features (history, export)." },
  { question: "Can QR codes have colors?", answer: "Yes — but ensure contrast. Dark-on-light is standard (black on white). Inverted (white on black) works. Colored QR codes need sufficient contrast — light blue on dark blue works, pastel on white doesn't. High contrast = fast scanning." },
  { question: "How much data can a QR code hold?", answer: "Version 40 (largest): 4,296 alphanumeric chars, 7,089 numeric digits, 2,953 bytes, or 1,817 Chinese characters (Kanji mode). For URLs, keep under 500 chars for smaller, faster-scanning codes." },
  { question: "What's the difference between QR versions?", answer: "Version 1 (21×21 modules, 25 chars) to Version 40 (177×177 modules, 4,296 chars). Each version adds 4 modules per side. Higher version = more data = larger more complex code. Error correction also affects size." },
  { question: "What is error correction?", answer: "QR codes have Reed-Solomon error correction. Levels: L (7% damage recovery), M (15%), Q (25%), H (30%). For advertising, use L or M. For industrial/medical, use H. Higher correction = larger QR code but survives more damage." },
  { question: "Why use a QR code generator?", answer: "So your customers don't type long URLs manually. One scan opens your site, dials your number, or joins your Wi-Fi. QR codes boost engagement — restaurants saw 40%+ menu views after switching to QR. They're also touch-free (hygienic)." },
  { question: "QR vs barcode?", answer: "Barcode: vertical lines, numeric only (12-25 digits), scans in one direction. QR: square with 3 finder patterns, alphanumeric + binary + Kanji, scans in 2 directions. QR is faster, holds 100x more data, and works with any camera." },
  { question: "Are QR codes secure?", answer: "QR codes themselves are just data containers. The risk is in what you scan — 'QRishing' attacks replace legitimate QR stickers with malicious ones. Always preview the URL before opening. Our tool generates clean, standard QR codes for your safe use." },
  { question: "Can QR codes expire?", answer: "The QR image never expires — it's a static encoding of your data. But if the URL it points to changes or the link breaks, the QR becomes useless. For dynamic QR codes that can be updated, use a URL shortener as intermediary." },
  { question: "What is the minimum QR size for print?", answer: "At least 2×2 cm (0.8 inches) for print. Larger = easier scanning. For screens, 1×1 cm is sufficient. Always test-scan from the expected viewing distance before mass printing. Low contrast or glossy surfaces may need larger sizes." },
  { question: "How to track QR scans?", answer: "Use a short URL (bit.ly, or a tracking link) instead of the direct URL. The QR encodes the short URL, which redirects with analytics. This way you know scan count, location, device type, and time. Without tracking, you won't know how many people scanned." },
];

const relatedTools = [
  { title: "WhatsApp Link", icon: "💬", href: "/en/tools/whatsapp-link" },
  { title: "Password Generator", icon: "🔐", href: "/en/tools/password-generator" },
  { title: "Invoice Generator", icon: "🧾", href: "/en/tools/invoice-generator" },
  { title: "Base64 Encoder", icon: "🔄", href: "/en/tools/base64-encoder" },
  { title: "Name Generator", icon: "👤", href: "/en/tools/name-generator" },
  { title: "Random Number", icon: "🎲", href: "/en/tools/random-number" },
];

const seoContent = [
  "QR codes (Quick Response codes) are two-dimensional barcodes that store information readable by smartphones and scanners. Unlike traditional barcodes, they can hold thousands of alphanumeric characters, making them perfect for instantly sharing URLs, contact details, and more. Our tool on adwatak.cloud lets you generate these versatile codes in seconds, no sign-up required.",
  "Generate QR codes for website links, plain text, phone calls, SMS, WiFi credentials, vCards, and WhatsApp chats. Pick the content type, fill the fields, choose an error-correction level, and download the result as PNG or SVG.",
  "Our QR code generator operates entirely in your browser using JavaScript. Your data never leaves your device; the code is created locally on your computer. This client-side processing ensures instant generation without server uploads, protecting your sensitive information like WiFi passwords or personal URLs from exposure.",
  "Privacy is paramount. Because the tool runs client-side, no data is transmitted to adwatak.cloud servers. You can create QR codes for confidential links or private vCards without worrying about third-party access. We don\u2019t store, log, or track your inputs, giving you complete control over your generated codes.",
  "QR codes include error correction to remain scannable even if partially damaged or obscured. Choose from four levels: L (7% recovery), M (15%), Q (25%), and H (30%). Higher levels add more redundancy, making the code larger but more resilient. Our tool lets you select the optimal balance between size and durability for your use case.",
  "For best results, test your QR code on multiple devices before printing. Ensure sufficient contrast between the code and background; dark modules on a light background work best. Keep the code size at least 2 x 2 cm for reliable scanning. Avoid placing codes on curved surfaces or near reflective materials, and always include a short URL or label for context.",
];

export default function Client() {
  const schemaName = "QR Code Generator";
  const schemaDesc = "Free online QR Code Generator - create QR codes for URLs, text, and more";
  const schemaUrl = "https://adwatak.cloud/en/tools/qr-generator";

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", "Utility")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Dev Tools", url: "https://adwatak.cloud/en/category/dev" }, { name: "QR Code Generator", url: schemaUrl }])} />
      
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

      <Breadcrumb category="Dev Tools" categorySlug="developer-tools" toolName="QR Code Generator" />
      
            <QrGenerator lang="en" />

      <SEOContent content={seoContent} />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} />
      <ShareButtons lang="en" />
    </div>
  );
}
