import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/calculators",
      languages: {
        "ar": "https://adwatak.cloud/category/calculators",
        "en": "https://adwatak.cloud/en/category/calculators",
        "tr": "https://adwatak.cloud/tr/category/calculators",
        "id": "https://adwatak.cloud/id/category/calculators",
        "fr": "https://adwatak.cloud/fr/category/calculators",
        "x-default": "https://adwatak.cloud/category/calculators"
      },
    },

  title: "Finansal Hesaplamalar — Kredi, Konut, KDV ve Maaş Hesaplayıcıları",
  description: "Ücretsiz finansal hesaplamalar: konut kredisi, kişisel kredi, EMI, bileşik faiz, kar marjı, maaş, KDV, altın fiyatı",
};

const tools = [
  { title: "Konut Kredisi Hesaplama", icon: "🏠", href: "/tr/tools/mortgage-calculator", desc: "Aylık ödeme ve amortisman hesaplama" },
  { title: "Kişisel Kredi Hesaplama", icon: "💰", href: "/tr/tools/loan-calculator", desc: "Kredi faizi ve toplam geri ödeme" },
  { title: "EMI Hesaplama", icon: "🧮", href: "/tr/tools/emi-calculator", desc: "Eşit aylık taksit hesaplama" },
  { title: "Bileşik Faiz Hesaplama", icon: "📈", href: "/tr/tools/compound-interest", desc: "Yatırım büyüme hesaplaması" },
  { title: "Kâr Marjı Hesaplama", icon: "📐", href: "/tr/tools/profit-margin", desc: "Marj ve kar oranı hesaplama" },
  { title: "BAE Maaş Hesaplama", icon: "🇦🇪", href: "/tr/tools/uae-salary-calculator", desc: "Emeklilik ve işsizlik sigortası sonrası net maaş" },
  { title: "Net Maaş Hesaplama", icon: "💵", href: "/tr/tools/salary-calculator", desc: "Kesintiler sonrası net maaş" },
  { title: "KDV Hesaplama", icon: "🏛️", href: "/tr/tools/vat-calculator", desc: "KDV ekleme veya çıkarma" },
  { title: "Altın Hesaplama", icon: "🥇", href: "/tr/tools/gold-calculator", desc: "Altın değeri ve gram fiyatı" },
  { title: "Altın ve Döviz Fiyatları", icon: "🧮", href: "/tr/tools/gold-and-currency-prices", desc: "USD, SAR ve EGP cinsinden canlı altın fiyatları ve Arap ile dünya döviz kurları tablosu" },
  { title: "Taksit Hesaplama", icon: "🧮", href: "/tr/tools/installment-calculator", desc: "Herhangi bir alışveriş için taksit ödemelerini hesaplayın — araba, elektronik, alışveriş" },
  { title: "Araba Taksit Hesaplama", icon: "🧮", href: "/tr/tools/car-installment", desc: "Araba kredisi taksitlerini hesaplayın — peşinat, faiz oranı ve vade ile" },
  { title: "Tarih Farkı Hesaplayıcı", icon: "🧮", href: "/tr/tools/date-duration", desc: "İki tarih arasındaki farkı gün, ay ve yıl olarak hesaplayın" },
  { title: "İdeal Kilo Hesaplayıcı", icon: "🧮", href: "/tr/tools/ideal-weight", desc: "Boy, yaş ve cinsiyete göre ideal kilonuzu hesaplayın" },
  { title: "Yüzde Hesaplayıcı", icon: "🧮", href: "/tr/tools/percentage-calculator", desc: "Yüzdeleri üç şekilde hesaplayın — hızlı ve doğru" },
  { title: "Suudi Maaş Hesaplama", icon: "🧮", href: "/tr/tools/saudi-salary-calculator", desc: "Suudi Arabistan'da GOSI sosyal sigorta ve Saned kesintileriyle net maaşınızı hesaplayın — ücretsiz, kayıt gerekmez" },
];

export default function CalculatorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Finansal Hesaplamalar", "item": "https://adwatak.cloud/tr/category/calculators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Finansal Hesaplamalar",
    numberOfItems: 16,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Konut Kredisi Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/mortgage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kişisel Kredi Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/loan-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "EMI Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/emi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Bileşik Faiz Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/compound-interest"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Kâr Marjı Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/profit-margin"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "BAE Maaş Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/uae-salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Net Maaş Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "KDV Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/vat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Altın Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/gold-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Altın ve Döviz Fiyatları",
              "url": "https://adwatak.cloud/tr/tools/gold-and-currency-prices"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Taksit Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/installment-calculator"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Araba Taksit Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/car-installment"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Tarih Farkı Hesaplayıcı",
              "url": "https://adwatak.cloud/tr/tools/date-duration"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "İdeal Kilo Hesaplayıcı",
              "url": "https://adwatak.cloud/tr/tools/ideal-weight"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Yüzde Hesaplayıcı",
              "url": "https://adwatak.cloud/tr/tools/percentage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Suudi Maaş Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/saudi-salary-calculator"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Finansal Hesaplamalar</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🏠 Finansal Hesaplamalar</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz finansal hesaplamalar: konut kredisi, kişisel kredi, EMI, bileşik faiz, kar marjı, maaş, KDV, altın fiyatı</p>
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
