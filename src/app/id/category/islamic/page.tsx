import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/id/category/islamic",
      languages: {
        "ar": "https://adwatak.cloud/category/islamic",
        "en": "https://adwatak.cloud/en/category/islamic",
        "tr": "https://adwatak.cloud/tr/category/islamic",
        "id": "https://adwatak.cloud/id/category/islamic",
        "fr": "https://adwatak.cloud/fr/category/islamic",
        "x-default": "https://adwatak.cloud/category/islamic"
      },
    },

  title: "Waktu Shalat, Arah Kiblat, Zakat dan Waris — Alat Islami",
  description: "Alat Islami gratis: kalkulator waris, zakat, arah kiblat, waktu sholat, tasbih digital, umrah, fidyah & kaffarah",
};

const tools = [
  { title: "Kalkulator Waris Islam", icon: "📜", href: "/id/tools/inheritance-calculator", desc: "Pembagian waris menurut Faraid" },
  { title: "Kalkulator Zakat", icon: "🕌", href: "/id/tools/zakat-calculator", desc: "Kewajiban zakat tahunan" },
  { title: "Arah Kiblat", icon: "🧭", href: "/id/tools/qibla-direction", desc: "Cari arah kiblat" },
  { title: "Arah Kiblat Kamera", icon: "📸", href: "/id/tools/qibla-camera", desc: "Lihat arah kiblat via kamera" },
  { title: "Waktu Sholat", icon: "🕐", href: "/id/tools/prayer-times", desc: "Waktu sholat" },
  { title: "Penghitung Tasbih", icon: "📿", href: "/id/tools/tasbeeh-counter", desc: "Tasbih digital" },
  { title: "Kalkulator Umrah", icon: "🕋", href: "/id/tools/umrah-calculator", desc: "Biaya Umrah" },
  { title: "Kalkulator Fidyah & Kaffarah", icon: "⚖️", href: "/id/tools/fidyah-kaffarah", desc: "Fidyah & Kaffarah" },
];

export default function IslamicCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Beranda", "item": "https://adwatak.cloud/id" },
      { "@type": "ListItem", "position": 2, "name": "Alat Islami", "item": "https://adwatak.cloud/id/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Alat Islami",
    numberOfItems: 8,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Kalkulator Waris Islam",
              "url": "https://adwatak.cloud/id/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kalkulator Zakat",
              "url": "https://adwatak.cloud/id/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Arah Kiblat",
              "url": "https://adwatak.cloud/id/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Arah Kiblat Kamera",
              "url": "https://adwatak.cloud/id/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Waktu Sholat",
              "url": "https://adwatak.cloud/id/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Penghitung Tasbih",
              "url": "https://adwatak.cloud/id/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Kalkulator Umrah",
              "url": "https://adwatak.cloud/id/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Kalkulator Fidyah & Kaffarah",
              "url": "https://adwatak.cloud/id/tools/fidyah-kaffarah"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/id" className="hover:text-blue-600">Beranda</a>
        <span>›</span>
        <span className="text-gray-700">Alat Islami</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🕌 Alat Islami</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Alat Islami gratis: kalkulator waris, zakat, arah kiblat, waktu sholat, tasbih digital, kalkulator umrah, fidyah & kaffarah</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Semua perhitungan dilakukan di browser Anda. Tidak ada data yang dikirim ke server. <a href="/id" style={{ color: "#2563eb" }}>← Beranda</a></p>
      </div>
    </div>
  );
}
