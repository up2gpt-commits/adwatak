import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/converters",
      languages: {
        "ar": "https://adwatak.cloud/category/converters",
        "en": "https://adwatak.cloud/en/category/converters",
        "tr": "https://adwatak.cloud/tr/category/converters",
        "id": "https://adwatak.cloud/id/category/converters",
        "fr": "https://adwatak.cloud/fr/category/converters",
        "x-default": "https://adwatak.cloud/category/converters"
      },
    },

  title: "Tarih, Döviz, Birim ve Sıcaklık Dönüştürücü — Ücretsiz",
  description: "Ücretsiz dönüştürücüler: döviz, birim, renk, Hicri tarih, yaş hesaplama",
};

const tools = [
  { title: "Döviz Çevirici", icon: "💱", href: "/tr/tools/currency-converter", desc: "Canlı kurlarla döviz dönüşümü" },
  { title: "Birim Çevirici", icon: "📏", href: "/tr/tools/unit-converter", desc: "Uzunluk, ağırlık, sıcaklık, hacim" },
  { title: "Renk Çevirici", icon: "🎨", href: "/tr/tools/color-converter", desc: "HEX ↔ RGB ↔ HSL" },
  { title: "Hicri Tarih Çevirici", icon: "📅", href: "/tr/tools/hijri-converter", desc: "Hicri ↔ Miladi dönüşüm" },
  { title: "Yaş Hesaplama", icon: "🎂", href: "/tr/tools/age-calculator", desc: "Yaş ve burç hesaplama" },
  { title: "Piksel Dönüştürücü", icon: "🔄", href: "/tr/tools/pixel-converter", desc: "Pikselleri santimetre, inç ve noktaya dönüştürün — ve tersi" },
  { title: "Sıcaklık Dönüştürücü", icon: "🔄", href: "/tr/tools/temperature-converter", desc: "Sıcaklıkları Celsius, Fahrenheit ve Kelvin arasında dönüştürün" },
  { title: "Saat Dilimi Dönüştürücü", icon: "🔄", href: "/tr/tools/timezone-converter", desc: "Farklı saat dilimleri arasında zaman dönüşümü — 100+ şehir desteği" },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Dönüştürücüler", "item": "https://adwatak.cloud/tr/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Dönüştürücüler",
    numberOfItems: 8,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Döviz Çevirici",
              "url": "https://adwatak.cloud/tr/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Birim Çevirici",
              "url": "https://adwatak.cloud/tr/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Renk Çevirici",
              "url": "https://adwatak.cloud/tr/tools/color-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Hicri Tarih Çevirici",
              "url": "https://adwatak.cloud/tr/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Yaş Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Piksel Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/pixel-converter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Sıcaklık Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/temperature-converter"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Saat Dilimi Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/timezone-converter"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Dönüştürücüler</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>💱 Dönüştürücüler</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz dönüştürücüler: döviz, birim, renk, Hicri tarih, yaş hesaplama</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Tüm hesaplamalar tarayıcınızda yapılır. Hiçbir veri sunucuya gönderilmez. <a href="/tr" style={{ color: "#2563eb" }}>← Ana Sayfa</a></p>
      </div>
    </div>
  );
}
