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

  title: "Finansal Hesaplayıcılar — Kredi, KDV, Maaş",
  description: "Finansal hesaplayıcılar: konut kredisi, ihtiyaç kredisi, EMI, bileşik faiz, kâr marjı, BAE ve Suudi Arabistan maaş hesaplama, altın ve döviz fiyatları.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Kredi hesaplayıcı aylık taksitimi nasıl hesaplıyor?",
        acceptedAnswer: { "@type": "Answer", text: "Eşit taksit formülünü kullanır: taksit = anapara × (aylık faiz ÷ (1 − (1 + aylık faiz)^−ay sayısı)). Kredi tutarını, vadeyi yıl olarak ve yıllık faiz oranını girin; aylık taksiti ve toplam faiz tutarını görün." },
      },
      {
        "@type": "Question",
        name: "BAE ve Suudi Arabistan maaş hesaplayıcıları arasındaki fark nedir?",
        acceptedAnswer: { "@type": "Answer", text: "BAE hesaplayıcısı uygun olduğunda GPSSA sosyal sigorta kesintisini düşer; Suudi hesaplayıcısı ise Suudi vatandaşları için %9,75 GOSI uygular ve konut yardımını dahil eder. Temel maaş ve ek ödemeleri girerek net maaşınızı görün." },
      },
      {
        "@type": "Question",
        name: "Bir tutara %15 KDV nasıl hesaplanır?",
        acceptedAnswer: { "@type": "Answer", text: "KDV eklemek için tutarı 1,15 ile çarpın; KDV dahil toplamdan ayırmak için 1,15'e bölün. KDV hesaplayıcı vergi öncesi tutarı, vergi değerini ve nihai toplamı anında gösterir; %5 ve %15 oranlarını ve özel oranları destekler." },
      },
      {
        "@type": "Question",
        name: "Bileşik faiz hesaplayıcı paramı zamanla nasıl büyütüyor?",
        acceptedAnswer: { "@type": "Answer", text: "A = P × (1 + r/n)^(n×t) formülünü kullanır; P anapara, r yıllık oran, n bileşikleme sıklığı, t yıl sayısıdır. Tutar, oran, vade ve sıklığı girerek basit faizle karşılaştırın ve aylık veya yıllık bileşiklemenin etkisini görün." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Hangi finansal hesaplayıcıyı ne zaman kullanmalısınız"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Konut veya taşıt kredisi alırken eşit taksit formülü, aylık ödemenin yanında toplam faiz yükünü de gösterir; bu iki sayıyı birlikte okumak, yalnızca taksite bakıp vadeyi uzun tutmanın gerçek maliyetini fark etmenizi sağlar. Tek seferlik bir alımda KDV hesaplayıcısı vergi öncesi tutarı, vergi değerini ve nihai toplamı ayırır; oranı yüzde beş veya yüzde on beş olarak seçebilirsiniz."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Tasarruf ve yatırım tarafında bileşik faiz hesaplayıcısı, anaparayı faiz ve süre ile birlikte değerlendirir ve bileşikleme sıklığının etkisini gösterir. Maaş hesaplayıcıları ülkeye göre farklı kesintileri hesaba katar; perakende ve ticarette ise kar marjı hesaplayıcısı maliyet ile satış fiyatı arasındaki ilişkiyi netleştirir. Altın fiyatı aracı güncel kur üzerinden gram ve çeyrek değerlerini çevirir, dolayısıyla doğru aracı seçmek sonucun yarısıdır."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Sonuçları yorumlarken dikkat edilecek noktalar"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Her hesap, girdiğiniz değerler kadar güvenilirdir. Faiz oranını yıllık mı aylık mı girdiğiniz, vadeyi ay mı yıl mı yazdığınız sonucu doğrudan değiştirir; bu yüzden önce birimleri kontrol edin. Kredi formülleri sabit faiz varsayımıyla çalışır, değişken oranlı ürünlerde aylık taksit dönem içinde değişebilir ve hesaplanan tutar bir üst sınır değil, bir tahmin olur."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"KDV ve prim gibi oranlar mevzuata bağlıdır ve zamanla güncellenebilir; resmi sonuç için ilgili kurumun güncel tarifesini doğrulayın. Bileşik faiz sonucu, ek ödeme ve erken çekim durumlarını hesaba katmaz ve yatırım tavsiyesi değildir. Tüm işlemler tarayıcınızda yapıldığı için girdiğiniz tutarlar sunucuya gönderilmez, ancak ortak kullanılan bir cihazda kişisel veri girmekten kaçının. Sonucu bir karar yerine bir başlangıç noktası olarak kullanın."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Kredi hesaplayıcı aylık taksitimi nasıl hesaplıyor?", a: "Eşit taksit formülünü kullanır: taksit = anapara × (aylık faiz ÷ (1 − (1 + aylık faiz)^−ay sayısı)). Kredi tutarını, vadeyi yıl olarak ve yıllık faiz oranını girin; aylık taksiti ve toplam faiz tutarını görün." },
          { q: "BAE ve Suudi Arabistan maaş hesaplayıcıları arasındaki fark nedir?", a: "BAE hesaplayıcısı uygun olduğunda GPSSA sosyal sigorta kesintisini düşer; Suudi hesaplayıcısı ise Suudi vatandaşları için %9,75 GOSI uygular ve konut yardımını dahil eder. Temel maaş ve ek ödemeleri girerek net maaşınızı görün." },
          { q: "Bir tutara %15 KDV nasıl hesaplanır?", a: "KDV eklemek için tutarı 1,15 ile çarpın; KDV dahil toplamdan ayırmak için 1,15'e bölün. KDV hesaplayıcı vergi öncesi tutarı, vergi değerini ve nihai toplamı anında gösterir; %5 ve %15 oranlarını ve özel oranları destekler." },
          { q: "Bileşik faiz hesaplayıcı paramı zamanla nasıl büyütüyor?", a: "A = P × (1 + r/n)^(n×t) formülünü kullanır; P anapara, r yıllık oran, n bileşikleme sıklığı, t yıl sayısıdır. Tutar, oran, vade ve sıklığı girerek basit faizle karşılaştırın ve aylık veya yıllık bileşiklemenin etkisini görün." },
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
