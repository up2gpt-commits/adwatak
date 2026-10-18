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

  title: "Oluşturucular — QR, Barkod, Fatura",
  description: "Oluşturucular: QR kod oluşturucu, WhatsApp bağlantısı, şifre, fatura, rastgele sayı ve isim, barkod oluşturucu, QR okuyucu ve yapay zeka makale yazıcı.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Şifre oluşturucu gerçekten güvenli mi ve kaç karakter kullanmalıyım?",
        acceptedAnswer: { "@type": "Answer", text: "Tamamen tarayıcınızda çalışır, hiçbir veri sunucuya gönderilmez. Harf, rakam ve simge karışımıyla en az 16 karakter kullanın: arama uzayı yaklaşık 94^16 olur ve saniyede milyarlarca denemede bile kaba kuvvet saldırısı pratikte imkânsızlaşır." },
      },
      {
        "@type": "Question",
        name: "QR Kod Okuyucu en fazla hangi dosya boyutunu kabul eder?",
        acceptedAnswer: { "@type": "Answer", text: "Ücretsiz okuyucuların çoğu PNG, JPG veya WEBP formatında 5–10 MB'a kadar görselleri kabul eder. Güvenilir okuma için kod görselin en az %60'ını kaplamalı ve ışık eşit olmalı; düşük kontrast ve bulanıklık başarısızlığın ana nedenidir." },
      },
      {
        "@type": "Question",
        name: "Fatura Oluşturucu PDF'yi nasıl üretiyor, verilerim gizli mi?",
        acceptedAnswer: { "@type": "Answer", text: "PDF tarayıcıda JavaScript ile oluşturulup doğrudan cihazınıza indirilir; müşteri bilgileri sunucuya gitmez. Benzersiz fatura numarası, vade tarihi ve vergi oranı (ör. %20) ekleyin ve yerel bir kopya saklayın; tarayıcı verisi silinirse taslak kaybolur." },
      },
      {
        "@type": "Question",
        name: "Rastgele Sayı Üretici belirli bir aralıkta tekrarsız sayı üretebilir mi?",
        acceptedAnswer: { "@type": "Answer", text: "Evet, tekrarsız modu açın, aralığı (ör. 1–100) ve adedi girin. Üretici adil dağılım için crypto.getRandomValues kullanır ve adet aralık boyutunu aşamaz; yani 1–100 aralığından en fazla 100 sayı isteyebilirsiniz." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Üretici araçlarını amaca göre seçmek"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Üretici kategorisi çıktı üreten araçları bir arada sunar. Amacınız bir bağlantıyı paylaşmaksa QR Kod Oluşturucu kısa metni kareye çevirir; kodu telefonla okutmak istiyorsanız QR Kod Okuyucu ters yönü verir. Ürün etiketi gibi çizgili semboller gerekiyorsa Barkod Oluşturucu doğru seçimdir, çünkü iki boyutlu kod yerine tek boyutlu dizi üretir. Aynı kod birden çok kez kullanılacaksa sabit bir bağlantı seçmek sonradan etiket değiştirmeyi kolaylaştırır. Kodun yoğunluk düzeyi arttıkça desen sıkışır ama çizilmeye karşı daha dayanıklı olur."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Metin ve görsel üretimi ayrı bir dal oluşturur. İsim Oluşturucu proje, karakter ve oyun için Arapça ya da İngilizce ad önerir; AI Makale Yazarı konu, tür ve uzunluk girilerek tam metin kurar. Şifre Oluşturucu rastgele ve uzun dizeler üretirken Rastgele Sayı iki değer arasında seçim yapar. İkisi de belirsizlik üretir ama biri hesap güvenliğine, diğeri seçime yöneliktir. Rastgele değerlerin her seferinde farklı çıkması beklenir, bu yüzden aynı sonucu iki kez görmeyi garanti saymamak gerekir."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Belge ve iletişim çıktısı üreten araçlar"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Fatura Oluşturucu kalemleri, vergileri ve toplamı hesaplayıp düzenli bir belgeye çevirir; elle tablo kurmak gerekmez. WhatsApp Bağlantı ise numarayı hazır bir sohbet adresine dönüştürür, böylece karşı taraf tek dokunuşla yazabilir. İmza Oluşturucu çizilen ya da yazılan imzayı şeffaf PNG olarak kaydeder ve e-posta ile belgelerde kullanılabilir hale getirir. Toplamları ve para birimini gözden geçirmek, çıktıyı paylaşmadan önce son bir denetim sağlar."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Seçim yaparken çıktının biçimine bakın. Kare kod mu, çizgili barkod mu, metin mi, belge mi üretilecek sorusu aracı belirler. Birden fazla araç arasında kalan kullanıcı en dar amaca uyanı seçmelidir; yalnızca bağlantı paylaşacaksanız tam makale yazan araca gerek yoktur. Tüm araçlar tarayıcıda çalışır ve girilen verileri sunucuya göndermez. Gizliliği önceleyen işlerde dosyanın cihazda kalması belirleyici bir avantajdır; ayrıca üretilen metni başka bir uygulamada açmanız gerekmez, doğrudan kopyalayabilirsiniz."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Şifre oluşturucu gerçekten güvenli mi ve kaç karakter kullanmalıyım?", a: "Tamamen tarayıcınızda çalışır, hiçbir veri sunucuya gönderilmez. Harf, rakam ve simge karışımıyla en az 16 karakter kullanın: arama uzayı yaklaşık 94^16 olur ve saniyede milyarlarca denemede bile kaba kuvvet saldırısı pratikte imkânsızlaşır." },
          { q: "QR Kod Okuyucu en fazla hangi dosya boyutunu kabul eder?", a: "Ücretsiz okuyucuların çoğu PNG, JPG veya WEBP formatında 5–10 MB'a kadar görselleri kabul eder. Güvenilir okuma için kod görselin en az %60'ını kaplamalı ve ışık eşit olmalı; düşük kontrast ve bulanıklık başarısızlığın ana nedenidir." },
          { q: "Fatura Oluşturucu PDF'yi nasıl üretiyor, verilerim gizli mi?", a: "PDF tarayıcıda JavaScript ile oluşturulup doğrudan cihazınıza indirilir; müşteri bilgileri sunucuya gitmez. Benzersiz fatura numarası, vade tarihi ve vergi oranı (ör. %20) ekleyin ve yerel bir kopya saklayın; tarayıcı verisi silinirse taslak kaybolur." },
          { q: "Rastgele Sayı Üretici belirli bir aralıkta tekrarsız sayı üretebilir mi?", a: "Evet, tekrarsız modu açın, aralığı (ör. 1–100) ve adedi girin. Üretici adil dağılım için crypto.getRandomValues kullanır ve adet aralık boyutunu aşamaz; yani 1–100 aralığından en fazla 100 sayı isteyebilirsiniz." },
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
