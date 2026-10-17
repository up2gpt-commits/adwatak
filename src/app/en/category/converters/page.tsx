import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/en/category/converters",
    languages: {
      "ar": "https://adwatak.cloud/category/converters",
      "en": "https://adwatak.cloud/en/category/converters",
      "tr": "https://adwatak.cloud/tr/category/converters",
      "id": "https://adwatak.cloud/id/category/converters",
      "x-default": "https://adwatak.cloud/category/converters"
    },
  },
  title: "Convert Date, Currency, Units & Temperature — Free Online Tools",
  description: "PDF merge, image to PDF, unit converter, color converter. All converters work in your browser.",
};

const tools = [
  { title: "PDF Merger", icon: "📎", href: "/en/tools/pdf-merger", desc: "Combine multiple PDFs into one" },
  { title: "Image to PDF", icon: "🖼️", href: "/en/tools/image-to-pdf", desc: "Convert images to PDF" },
  { title: "Unit Converter", icon: "📐", href: "/en/tools/unit-converter", desc: "Length, weight, volume, temperature" },
  { title: "Color Converter", icon: "🎨", href: "/en/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL with preview" },
  { title: "Hijri ↔ Gregorian Converter", icon: "🔄", href: "/en/tools/hijri-converter", desc: "Convert dates between Hijri and Gregorian — accurate date converter with current Hijri year" },
  { title: "Currency Converter", icon: "🔄", href: "/en/tools/currency-converter", desc: "Convert between Arabic and world currencies — SAR, USD, EUR, GBP, AED with live rates" },
  { title: "Pixel Converter", icon: "🔄", href: "/en/tools/pixel-converter", desc: "Convert pixels to centimeters, inches, and points — and reverse" },
  { title: "Temperature Converter", icon: "🔄", href: "/en/tools/temperature-converter", desc: "Convert temperatures between Celsius, Fahrenheit, and Kelvin" },
  { title: "Timezone Converter", icon: "🔄", href: "/en/tools/timezone-converter", desc: "Convert time between different timezones — support for 100+ cities" },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://adwatak.cloud/en" },
      { "@type": "ListItem", "position": 2, "name": "Converters", "item": "https://adwatak.cloud/en/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Converters",
    numberOfItems: 9,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "PDF Merger",
              "url": "https://adwatak.cloud/en/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Image to PDF",
              "url": "https://adwatak.cloud/en/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Unit Converter",
              "url": "https://adwatak.cloud/en/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Color Converter",
              "url": "https://adwatak.cloud/en/tools/color-converter"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Hijri ↔ Gregorian Converter",
              "url": "https://adwatak.cloud/en/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Currency Converter",
              "url": "https://adwatak.cloud/en/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Pixel Converter",
              "url": "https://adwatak.cloud/en/tools/pixel-converter"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Temperature Converter",
              "url": "https://adwatak.cloud/en/tools/temperature-converter"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Timezone Converter",
              "url": "https://adwatak.cloud/en/tools/timezone-converter"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/en" className="hover:text-blue-600">Home</a>
        <span>›</span>
        <span className="text-gray-700">Converters</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🔄 Converters</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Convert files, units, and colors — all in your browser.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All conversions happen in your browser. Nothing is uploaded. Designed for privacy and speed. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
    </div>
  );
}
