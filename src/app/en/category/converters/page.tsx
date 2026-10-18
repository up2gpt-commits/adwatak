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
  title: "Converters — Date, Currency, Units",
  description: "Converters for PDF, image to PDF, units, color, Hijri to Gregorian, currency, pixel, temperature, and timezone in one place for quick everyday conversions.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I convert between Hijri and Gregorian dates accurately?",
        acceptedAnswer: { "@type": "Answer", text: "Use the Hijri ↔ Gregorian converter, which follows the Umm al-Qura calendar. Enter the full date (day/month/year) to get the match instantly. The conversion is arithmetic, not estimated, but moon-sighting differences can shift a day by ±1, so verify before official dates." },
      },
      {
        "@type": "Question",
        name: "What formula is used for temperature conversion?",
        acceptedAnswer: { "@type": "Answer", text: "Formulas: Celsius to Fahrenheit = (°C × 9/5) + 32; Fahrenheit to Celsius = (°F − 32) × 5/9; Kelvin = °C + 273.15. The tool applies these with decimal precision and supports three-way conversion among Celsius, Fahrenheit, and Kelvin without intermediate rounding." },
      },
      {
        "@type": "Question",
        name: "Can I merge several images into one PDF?",
        acceptedAnswer: { "@type": "Answer", text: "Yes. The Image to PDF tool accepts JPG, PNG, and WebP and turns each image into one page in the order you upload them. Arrange files before converting because order sets page sequence, then download a single PDF ready to print or share." },
      },
      {
        "@type": "Question",
        name: "How do I convert time zones including daylight saving?",
        acceptedAnswer: { "@type": "Answer", text: "Enter the time, pick source and target zones; the tool uses the IANA time zone database and computes the UTC offset automatically, including daylight saving. Example: 12:00 Riyadh (UTC+3) = 09:00 London in summer (UTC+1). Double-check dates near clock changes." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Which converter matches the task in front of you"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"PDF Merger and Image to PDF belong to the file family: the first joins existing documents, the second builds one from photos or scans. Reach for them when the problem is page order, page size, or a format you need to hand over. Unit Converter and Temperature Converter belong to the measurement family, where a fixed factor or formula turns one scale into another and the answer can be reproduced by hand."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"The representation tools work on codes and dates rather than physical quantities. Color Converter translates HEX, RGB, and HSL with a preview; Pixel Converter maps pixels to centimetres or inches at a stated resolution; Hijri Converter and Timezone Converter move a date or a clock reading between reference systems. Currency Converter is the exception: its output depends on a live rate that must be checked when money actually moves."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Inputs to check before trusting a conversion"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"When merging PDFs, confirm that pages share orientation and size, and remember that the output follows the order in which you add files, not alphabetical order. Converting images to PDF cannot restore detail lost to compression or a blurry scan. Pixel conversion only means something with a known resolution: one inch is 2.54 centimetres, so 960 pixels equal 25.4 cm at 96 DPI and 8.13 cm at 300 DPI."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"HEX, RGB, and HSL can describe the same screen colour, but none guarantees how it will look in four-colour print, so ask a printer for CMYK values before production. A displayed exchange rate is not the rate a bank applies, because margins are added; keep the timestamp if the figure goes into a budget. Timezone conversion needs the date as well as the hour, since daylight saving changes on different dates in different countries."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Frequently Asked Questions</h2>
        {[
          { q: "How do I convert between Hijri and Gregorian dates accurately?", a: "Use the Hijri ↔ Gregorian converter, which follows the Umm al-Qura calendar. Enter the full date (day/month/year) to get the match instantly. The conversion is arithmetic, not estimated, but moon-sighting differences can shift a day by ±1, so verify before official dates." },
          { q: "What formula is used for temperature conversion?", a: "Formulas: Celsius to Fahrenheit = (°C × 9/5) + 32; Fahrenheit to Celsius = (°F − 32) × 5/9; Kelvin = °C + 273.15. The tool applies these with decimal precision and supports three-way conversion among Celsius, Fahrenheit, and Kelvin without intermediate rounding." },
          { q: "Can I merge several images into one PDF?", a: "Yes. The Image to PDF tool accepts JPG, PNG, and WebP and turns each image into one page in the order you upload them. Arrange files before converting because order sets page sequence, then download a single PDF ready to print or share." },
          { q: "How do I convert time zones including daylight saving?", a: "Enter the time, pick source and target zones; the tool uses the IANA time zone database and computes the UTC offset automatically, including daylight saving. Example: 12:00 Riyadh (UTC+3) = 09:00 London in summer (UTC+1). Double-check dates near clock changes." },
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
