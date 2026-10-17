import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/generators",
      languages: {
        "ar": "https://adwatak.cloud/category/generators",
        "en": "https://adwatak.cloud/en/category/generators",
        "tr": "https://adwatak.cloud/tr/category/generators",
        "id": "https://adwatak.cloud/id/category/generators",
        "fr": "https://adwatak.cloud/fr/category/generators",
        "x-default": "https://adwatak.cloud/category/generators"
      },
    },

  title: "QR Kod, Barkod, Şifre ve Fatura Oluşturucu — Ücretsiz",
  description: "Ücretsiz oluşturucular: QR kod, barkod, şifre, fatura, isim",
};

const tools = [
  { title: "QR Kod Oluşturucu", icon: "🔳", href: "/tr/tools/qr-generator", desc: "URL veya metinden QR kod" },
  { title: "QR Kod Okuyucu", icon: "📷", href: "/tr/tools/qr-reader", desc: "QR kod okuma" },
  { title: "Barkod Oluşturucu", icon: "📊", href: "/tr/tools/barcode-generator", desc: "Ürün barkodları" },
  { title: "Şifre Oluşturucu", icon: "🔐", href: "/tr/tools/password-generator", desc: "Güçlü şifreler" },
  { title: "Fatura Oluşturucu", icon: "🧾", href: "/tr/tools/invoice-generator", desc: "Profesyonel faturalar" },
  { title: "WhatsApp Bağlantı", icon: "💬", href: "/tr/tools/whatsapp-link", desc: "Doğrudan WhatsApp bağlantısı" },
  { title: "Rastgele Sayı", icon: "🎲", href: "/tr/tools/random-number", desc: "Herhangi aralıkta sayı" },
  { title: "İsim Oluşturucu", icon: "⚙️", href: "/tr/tools/name-generator", desc: "Arapça ve İngilizce isimler oluşturun — projeler, karakterler ve oyunlar için" },
  { title: "AI Makale Yazarı", icon: "⚙️", href: "/tr/tools/ai-essay-writer", desc: "Yapay zeka ile tam makaleler yazın — konu, tür ve uzunluk seçin" },
  { title: "İmza Oluşturucu", icon: "⚙️", href: "/tr/tools/signature-maker", desc: "Profesyonel dijital imza oluşturun — imzanızı çizin veya yazın, şeffaf PNG olarak ücretsiz indirin" },
];

export default function GeneratorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Oluşturucular", "item": "https://adwatak.cloud/tr/category/generators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Oluşturucular",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "QR Kod Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/qr-generator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "QR Kod Okuyucu",
              "url": "https://adwatak.cloud/tr/tools/qr-reader"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Barkod Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/barcode-generator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Şifre Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/password-generator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Fatura Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/invoice-generator"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "WhatsApp Bağlantı",
              "url": "https://adwatak.cloud/tr/tools/whatsapp-link"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Rastgele Sayı",
              "url": "https://adwatak.cloud/tr/tools/random-number"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "İsim Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/name-generator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "AI Makale Yazarı",
              "url": "https://adwatak.cloud/tr/tools/ai-essay-writer"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "İmza Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/signature-maker"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Oluşturucular</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🔳 Oluşturucular</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz oluşturucular: QR kod, barkod, şifre, fatura, isim</p>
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
