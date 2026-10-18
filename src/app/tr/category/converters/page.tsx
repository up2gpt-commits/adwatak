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

  title: "Dönüştürücüler — Tarih, Döviz, Birim",
  description: "Dönüştürücüler: PDF birleştirme, görseli PDF'e çevirme, birim, renk, hicri-miladi, döviz, piksel, sıcaklık ve saat dilimi dönüştürücüleri tek yerde.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Hicri ve Miladi tarihler arasında doğru dönüşümü nasıl yaparım?",
        acceptedAnswer: { "@type": "Answer", text: "Ümmü'l-Kura takvimini izleyen Hicri ↔ Miladi dönüştürücüyü kullanın. Tam tarihi (gün/ay/yıl) girin, karşılığını anında alın. Dönüşüm tahmini değil aritmetiktir; ancak hilal görme farkları günü ±1 kaydırabilir, resmi tarihlerden önce doğrulayın." },
      },
      {
        "@type": "Question",
        name: "Sıcaklık dönüşümünde hangi formül kullanılır?",
        acceptedAnswer: { "@type": "Answer", text: "Formüller: Celsius'tan Fahrenheit'e = (°C × 9/5) + 32; Fahrenheit'ten Celsius'a = (°F − 32) × 5/9; Kelvin = °C + 273.15. Araç bunları ondalık hassasiyetle uygular ve Celsius, Fahrenheit, Kelvin arasında ara yuvarlama yapmadan üçlü dönüşüm sunar." },
      },
      {
        "@type": "Question",
        name: "Birden fazla görseli tek PDF'te birleştirebilir miyim?",
        acceptedAnswer: { "@type": "Answer", text: "Evet. Image to PDF aracı JPG, PNG ve WebP kabul eder ve her görseli yüklediğiniz sırayla bir sayfaya dönüştürür. Dönüştürmeden önce dosyaları sıralayın çünkü sıra sayfa düzenini belirler; ardından yazdırmaya hazır tek PDF indirin." },
      },
      {
        "@type": "Question",
        name: "Yaz saati dahil saat dilimlerini nasıl dönüştürürüm?",
        acceptedAnswer: { "@type": "Answer", text: "Saati girin, kaynak ve hedef dilimi seçin; araç IANA saat dilimi veritabanını kullanır ve yaz saati dahil UTC farkını otomatik hesaplar. Örnek: 12:00 Riyad (UTC+3) = yazın Londra'da 09:00 (UTC+1). Saat değişimlerine yakın tarihleri kontrol edin." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Hicri ve Miladi tarihler arasında doğru dönüşümü nasıl yaparım?", a: "Ümmü'l-Kura takvimini izleyen Hicri ↔ Miladi dönüştürücüyü kullanın. Tam tarihi (gün/ay/yıl) girin, karşılığını anında alın. Dönüşüm tahmini değil aritmetiktir; ancak hilal görme farkları günü ±1 kaydırabilir, resmi tarihlerden önce doğrulayın." },
          { q: "Sıcaklık dönüşümünde hangi formül kullanılır?", a: "Formüller: Celsius'tan Fahrenheit'e = (°C × 9/5) + 32; Fahrenheit'ten Celsius'a = (°F − 32) × 5/9; Kelvin = °C + 273.15. Araç bunları ondalık hassasiyetle uygular ve Celsius, Fahrenheit, Kelvin arasında ara yuvarlama yapmadan üçlü dönüşüm sunar." },
          { q: "Birden fazla görseli tek PDF'te birleştirebilir miyim?", a: "Evet. Image to PDF aracı JPG, PNG ve WebP kabul eder ve her görseli yüklediğiniz sırayla bir sayfaya dönüştürür. Dönüştürmeden önce dosyaları sıralayın çünkü sıra sayfa düzenini belirler; ardından yazdırmaya hazır tek PDF indirin." },
          { q: "Yaz saati dahil saat dilimlerini nasıl dönüştürürüm?", a: "Saati girin, kaynak ve hedef dilimi seçin; araç IANA saat dilimi veritabanını kullanır ve yaz saati dahil UTC farkını otomatik hesaplar. Örnek: 12:00 Riyad (UTC+3) = yazın Londra'da 09:00 (UTC+1). Saat değişimlerine yakın tarihleri kontrol edin." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>Ücretsiz Dosya ve Birim Dönüştürücüler</h2>
        <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.7, marginBottom: "12px" }}>Tarayıcıda kayıt olmadan çalışan ücretsiz dönüştürücüler: PDF Merger ile birden fazla PDF'yi tek dosyada birleştirin, Image to PDF ile JPG ve PNG görsellerini düzenli PDF'e çevirin, Unit Converter ile uzunluk, ağırlık ve alan birimlerini anında dönüştürün. Hızlı ve kalite kaybı olmadan çalışır.</p>
        <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.7 }}>Günlük dönüşümler için Color Converter HEX, RGB ve HSL kodlarını çevirir; Hijri ↔ Gregorian Converter hicri ve miladi tarihleri eşler; Currency Converter döviz kurlarını gösterir; Pixel Converter ekran ölçülerini hesaplar; Temperature Converter sıcaklık birimlerini, Timezone Converter ise şehirler arası saat farkını verir.</p>
      </div>

    </div>
  );
}
