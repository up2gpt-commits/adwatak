"use client";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";
import QrGenerator from "../../../../components/QrGenerator";

const faqs = [
  { question: "What QR content types are supported?", answer: "Plain text, a URL, a phone number for direct dialling, an SMS message, Wi-Fi credentials (network name and password), a vCard contact, and a WhatsApp chat link." },
  { question: "Does it work offline?", answer: "Yes. The QR code is generated entirely in your browser and does not need a server connection. Everything is local and private." },
  { question: "What is the maximum text length?", answer: "A QR code can hold up to 4,296 numeric characters, 2,953 alphanumeric characters, or 1,817 Japanese characters. That is more than enough for links and short messages." },
  { question: "How do I use a QR code in marketing?", answer: "Put it on business cards, catalogues, printed ads, product packaging, or display screens. A phone scan takes the customer directly to your site or product page." },
  { question: "Is a QR code safe?", answer: "The code itself is only a storage format; the risk is in what it opens. Treat codes in public places with care because stickers can be replaced, a practice called QRishing. Preview the link before opening it." },
  { question: "What is the difference between a QR code and a barcode?", answer: "A barcode uses vertical lines, stores numbers only, and is read in one direction. A QR code is square, stores text and other data, and is read in two directions; it is faster and has much greater capacity." },
  { question: "How many times can a QR code be scanned?", answer: "Unlimited. It is a static image, so everyone who scans it reads the same data. It does not expire unless the destination link stops working." },
  { question: "Can I customise the QR code design?", answer: "This tool lets you choose the content type, size and error-correction level only. It does not change colours, add a logo, or alter the module shape." },
  { question: "What is the minimum QR size for print?", answer: "At least 2 × 2 cm for print; larger codes scan more easily. For screens, 1 × 1 cm is enough. Test the scan from the distance people will actually use." },
  { question: "How do I track QR scans?", answer: "Use a short link such as bit.ly or a tracked redirect instead of the direct URL. The QR carries the short link, and the redirect records scans and visits behind it." },
  { question: "Do QR codes work in low light?", answer: "Most phones read them in low light using the camera flash. Avoid glossy surfaces that reflect light and curved surfaces that distort the code; white background with black modules is best." },
  { question: "What is the future of QR codes?", answer: "QR use expanded through restaurant menus, electronic tickets and payments, and it continues to grow in digital marketing. NFC competes with it, but QR needs no special chip because every phone camera can read it." },
];;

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
