import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/converters",
      languages: {
        "ar": "https://adwatak.cloud/category/converters",
        "en": "https://adwatak.cloud/en/category/converters",
        "tr": "https://adwatak.cloud/tr/category/converters",
        "id": "https://adwatak.cloud/id/category/converters",
        "fr": "https://adwatak.cloud/fr/category/converters",
        "x-default": "https://adwatak.cloud/category/converters"
      },
    },

  title: "Konverter Tanggal, Mata Uang, Satuan dan Suhu — Gratis",
  description: "Konverter gratis: mata uang, satuan, warna, tanggal Hijriah, usia",
};

const tools = [
  { title: "Konverter Mata Uang", icon: "💱", href: "/id/tools/currency-converter", desc: "Konversi mata uang dengan kurs langsung" },
  { title: "Konverter Satuan", icon: "📏", href: "/id/tools/unit-converter", desc: "Panjang, berat, suhu, volume" },
  { title: "Konverter Warna", icon: "🎨", href: "/id/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL" },
  { title: "Konversi Hijriah ↔ Masehi", icon: "📅", href: "/id/tools/hijri-converter", desc: "Konversi tanggal Hijriah dan Masehi" },
  { title: "Konverter Piksel", icon: "🔄", href: "/id/tools/pixel-converter", desc: "Konversi piksel ke sentimeter, inci, dan titik — dan sebaliknya" },
  { title: "Konverter Suhu", icon: "🔄", href: "/id/tools/temperature-converter", desc: "Konversi suhu antara Celsius, Fahrenheit, dan Kelvin" },
  { title: "Konverter Zona Waktu", icon: "🔄", href: "/id/tools/timezone-converter", desc: "Konversi waktu antara zona waktu berbeda — dukungan untuk 100+ kota" },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Konverter", "item": "https://adwatak.cloud/id/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Konverter",
    numberOfItems: 7,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Konverter Mata Uang",
              "url": "https://adwatak.cloud/id/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Konverter Satuan",
              "url": "https://adwatak.cloud/id/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Konverter Warna",
              "url": "https://adwatak.cloud/id/tools/color-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Konversi Hijriah ↔ Masehi",
              "url": "https://adwatak.cloud/id/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Konverter Piksel",
              "url": "https://adwatak.cloud/id/tools/pixel-converter"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Konverter Suhu",
              "url": "https://adwatak.cloud/id/tools/temperature-converter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Konverter Zona Waktu",
              "url": "https://adwatak.cloud/id/tools/timezone-converter"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Konverter</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🔄 Konverter</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Konverter gratis: mata uang, satuan, warna, tanggal Hijriah</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Semua konversi dilakukan di browser Anda. Tidak ada data yang dikirim ke server. <a href="/id" style={{ color: "#2563eb" }}>← Beranda</a></p>
      </div>
    </div>
  );
}
