import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/islamic",
      languages: {
        "ar": "https://adwatak.cloud/category/islamic",
        "en": "https://adwatak.cloud/en/category/islamic",
        "tr": "https://adwatak.cloud/tr/category/islamic",
        "id": "https://adwatak.cloud/id/category/islamic",
        "fr": "https://adwatak.cloud/fr/category/islamic",
        "x-default": "https://adwatak.cloud/category/islamic"
      },
    },

  title: "Namaz Vakitleri, Kıble, Zekat ve Miras — İslami Araçlar",
  description: "Ücretsiz İslami araçlar: miras, zekat, kıble yönü, namaz vakitleri, tesbih sayacı, umre, fidye ve kaffarat",
};

const tools = [
  { title: "İslami Miras Hesaplama", icon: "📜", href: "/tr/tools/inheritance-calculator", desc: "Feraiz dağılımı" },
  { title: "Zekat Hesaplama", icon: "🕌", href: "/tr/tools/zakat-calculator", desc: "Yıllık zekat" },
  { title: "Kıble Yönü", icon: "🧭", href: "/tr/tools/qibla-direction", desc: "Kıble yönü bulma" },
  { title: "Kıble Kamera AR", icon: "📸", href: "/tr/tools/qibla-camera", desc: "Kamerayla kıble yönü" },
  { title: "Namaz Vakitleri", icon: "🕐", href: "/tr/tools/prayer-times", desc: "Namaz vakitleri" },
  { title: "Tasbih Sayacı", icon: "📿", href: "/tr/tools/tasbeeh-counter", desc: "Dijital tesbih" },
  { title: "Umre Hesaplama", icon: "🕋", href: "/tr/tools/umrah-calculator", desc: "Umre maliyeti" },
  { title: "Fidye ve Kaffarat", icon: "⚖️", href: "/tr/tools/fidyah-kaffarah", desc: "Fidye ve kaffarat" },
];

export default function IslamicCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "İslami Araçlar", "item": "https://adwatak.cloud/tr/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "İslami Araçlar",
    numberOfItems: 8,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "İslami Miras Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Zekat Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Kıble Yönü",
              "url": "https://adwatak.cloud/tr/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Kıble Kamera AR",
              "url": "https://adwatak.cloud/tr/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Namaz Vakitleri",
              "url": "https://adwatak.cloud/tr/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Tasbih Sayacı",
              "url": "https://adwatak.cloud/tr/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Umre Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Fidye ve Kaffarat",
              "url": "https://adwatak.cloud/tr/tools/fidyah-kaffarah"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">İslami Araçlar</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📜 İslami Araçlar</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz İslami araçlar: miras, zekat, kıble yönü, namaz vakitleri, tesbih sayacı, umre hesaplama, fidye ve kaffarat</p>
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
