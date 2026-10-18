import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/generators",
    languages: {
      "ar": "https://adwatak.cloud/category/generators",
      "en": "https://adwatak.cloud/en/category/generators",
      "tr": "https://adwatak.cloud/tr/category/generators",
      "id": "https://adwatak.cloud/id/category/generators",
      "x-default": "https://adwatak.cloud/category/generators"
    },
  },
  title: "Generators — QR, Barcode & Invoices",
  description: "QR code generator, WhatsApp link, password generator, invoice generator, random number and name generators, barcode generator, QR reader, AI essay writer.",
};

const tools = [
  { title: "QR Code Generator", icon: "🔳", href: "/en/tools/qr-generator", desc: "Create QR codes for URLs or text" },
  { title: "WhatsApp Link", icon: "💬", href: "/en/tools/whatsapp-link", desc: "Direct chat link with pre-filled message" },
  { title: "Password Generator", icon: "🔐", href: "/en/tools/password-generator", desc: "Secure random passwords" },
  { title: "Invoice Generator", icon: "🧾", href: "/en/tools/invoice-generator", desc: "Professional invoice creator" },
  { title: "Random Number Generator", icon: "🎲", href: "/en/tools/random-number", desc: "Random numbers within a range" },
  { title: "Name Generator", icon: "👤", href: "/en/tools/name-generator", desc: "Arabic and English name generator" },
  { title: "Barcode Generator", icon: "📊", href: "/en/tools/barcode-generator", desc: "Generate barcodes for products" },
  { title: "QR Code Reader", icon: "⚙️", href: "/en/tools/qr-reader", desc: "Read QR codes from images or camera — fast and accurate reader" },
  { title: "AI Essay Writer", icon: "⚙️", href: "/en/tools/ai-essay-writer", desc: "Write complete articles with AI — choose topic, type, and length" },
  { title: "Signature Maker", icon: "⚙️", href: "/en/tools/signature-maker", desc: "Create a professional digital signature — draw or type your signature and download as transparent PNG free" },
];

export default function GeneratorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Generators", "item": "https://adwatak.cloud/en/category/generators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Generators",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "QR Code Generator",
              "url": "https://adwatak.cloud/en/tools/qr-generator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "WhatsApp Link",
              "url": "https://adwatak.cloud/en/tools/whatsapp-link"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Password Generator",
              "url": "https://adwatak.cloud/en/tools/password-generator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Invoice Generator",
              "url": "https://adwatak.cloud/en/tools/invoice-generator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Random Number Generator",
              "url": "https://adwatak.cloud/en/tools/random-number"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Name Generator",
              "url": "https://adwatak.cloud/en/tools/name-generator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Barcode Generator",
              "url": "https://adwatak.cloud/en/tools/barcode-generator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "QR Code Reader",
              "url": "https://adwatak.cloud/en/tools/qr-reader"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "AI Essay Writer",
              "url": "https://adwatak.cloud/en/tools/ai-essay-writer"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Signature Maker",
              "url": "https://adwatak.cloud/en/tools/signature-maker"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is the password generator actually secure, and how many characters should I use?",
        acceptedAnswer: { "@type": "Answer", text: "It runs entirely in your browser, so nothing is sent to a server. Use at least 16 characters mixing letters, digits and symbols: the search space becomes roughly 94^16, which defeats brute-force guessing even at billions of attempts per second. Avoid reused or dictionary-based passwords." },
      },
      {
        "@type": "Question",
        name: "What is the maximum file size the QR Code Reader accepts?",
        acceptedAnswer: { "@type": "Answer", text: "Most free readers accept images up to 5–10 MB in PNG, JPG or WEBP. For reliable decoding, make sure the code fills at least 60% of the image and lighting is even, since low contrast and blur are the top causes of failed scans." },
      },
      {
        "@type": "Question",
        name: "How does the Invoice Generator create the PDF, and is my data private?",
        acceptedAnswer: { "@type": "Answer", text: "The PDF is built client-side in JavaScript and downloaded straight to your device, so client details never touch a server. Include a unique invoice number, due date and tax rate (e.g. 15% or 20%), and save a local copy because clearing browser storage erases the draft." },
      },
      {
        "@type": "Question",
        name: "Can the Random Number Generator produce unique numbers within a range?",
        acceptedAnswer: { "@type": "Answer", text: "Yes, enable the no-repeat mode, set your range (e.g. 1 to 100) and the count. It uses crypto.getRandomValues for unbiased randomness, and the count can never exceed the range size, so you can request at most 100 numbers from 1–100." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Generators</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>⚡ Generators</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Create QR codes, invoices, passwords, and more — instantly and free.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {tools.map((t, i) => (
          <a key={i} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <span style={{ fontSize: "2rem" }}>{t.icon}</span>
              <div><div style={{ fontWeight: 700, fontSize: "1rem" }}>{t.title}</div><div style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</div></div>
            </div>
          </a>
        ))}
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All generators are 100% free. No signup, no limits, no watermarks. Create professional outputs instantly. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Matching the right generator to the task"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Generators save time because each one hides a small piece of technical work. The QR Code Generator turns any web address or block of text into a scannable square, while the WhatsApp Link tool builds a chat URL that opens with your message already typed. The Invoice Generator assembles line items, totals and tax into a downloadable document, and the Name Generator suggests Arabic or English names. The Signature Maker then turns a typed or drawn mark into a transparent PNG."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"The purely generative tools handle data rather than documents. The Password Generator creates random strings from a character set you choose, the Random Number Generator returns values inside a range you define, and the Barcode Generator produces scannable product codes. When you need to read a code instead of making one, the QR Code Reader accepts an uploaded image or a live camera feed. The AI Essay Writer drafts longer prose, so reach for it when you want a starting outline rather than a file."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"What happens inside a generator"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"A QR code stores data in a grid of black and white modules, and it can carry error correction that lets a scanner recover the message even when part of the pattern is damaged; a higher level fits less data into the same square. A barcode works differently. In an EAN-13 code the digits alternate so that positions are multiplied by one and by three, the eleven results are added, and a final check digit makes the total a multiple of ten."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Random output is only as good as its source. A password built from a longer alphabet and more characters has vastly more possible combinations, which is why length matters more than swapping letters for symbols. A random number generator should give every value the same chance, and without the unique option you may see repeats. The Invoice Generator keeps your figures in the browser and exports a clean PDF, so confirm the tax rate and currency before sending it."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "Is the password generator actually secure, and how many characters should I use?", a: "It runs entirely in your browser, so nothing is sent to a server. Use at least 16 characters mixing letters, digits and symbols: the search space becomes roughly 94^16, which defeats brute-force guessing even at billions of attempts per second. Avoid reused or dictionary-based passwords." },
          { q: "What is the maximum file size the QR Code Reader accepts?", a: "Most free readers accept images up to 5–10 MB in PNG, JPG or WEBP. For reliable decoding, make sure the code fills at least 60% of the image and lighting is even, since low contrast and blur are the top causes of failed scans." },
          { q: "How does the Invoice Generator create the PDF, and is my data private?", a: "The PDF is built client-side in JavaScript and downloaded straight to your device, so client details never touch a server. Include a unique invoice number, due date and tax rate (e.g. 15% or 20%), and save a local copy because clearing browser storage erases the draft." },
          { q: "Can the Random Number Generator produce unique numbers within a range?", a: "Yes, enable the no-repeat mode, set your range (e.g. 1 to 100) and the count. It uses crypto.getRandomValues for unbiased randomness, and the count can never exceed the range size, so you can request at most 100 numbers from 1–100." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
