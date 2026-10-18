import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/daily",
      languages: {
        "ar": "https://adwatak.cloud/category/daily",
        "en": "https://adwatak.cloud/en/category/daily",
        "tr": "https://adwatak.cloud/tr/category/daily",
        "id": "https://adwatak.cloud/id/category/daily",
        "fr": "https://adwatak.cloud/fr/category/daily",
        "x-default": "https://adwatak.cloud/category/daily"
      },
    },

  title: "PDF, Görsel ve Günlük Araçlar",
  description: "BMI hesaplama, kronometre ve zamanlayıcı, sivrisinek kovucu ses, video sessizlik kaldırma, sosyal karakter sayacı ve kalori hesaplama araçları.",
};

const tools = [
  { title: "VKİ Hesaplama", icon: "⚖️", href: "/tr/tools/bmi-calculator", desc: "Vücut Kitle İndeksi" },
  { title: "Kalori Hesaplama", icon: "🔥", href: "/tr/tools/calorie-calculator", desc: "Günlük kalori ihtiyacı" },
  { title: "Kronometre", icon: "⏱️", href: "/tr/tools/stopwatch", desc: "Tur takipli kronometre" },
  { title: "Sivrisinek Kovucu Ses", icon: "🦟", href: "/tr/tools/mosquito-repellent", desc: "15.000 Hz sivrisinek kovucu" },
  { title: "Sessizlik Giderici", icon: "🔇", href: "/tr/tools/silence-remover", desc: "Podcast ve kayıtlardan sessizliği kaldırın" },
  { title: "Video Sessizlik Giderici", icon: "🎬", href: "/tr/tools/video-silence-remover", desc: "Videodan sessiz kısımları kaldırın — yüksek kaliteli MP4" },
  { title: "Yumurtlama Hesaplama", icon: "💡", href: "/tr/tools/ovulation-calculator", desc: "Doğurganlık penceresi ve yumurtlama günü" },
  { title: "Gebelik Hesaplama", icon: "🤰", href: "/tr/tools/pregnancy-calculator", desc: "Doğum tarihi ve gebelik haftası" },
  { title: "Word'den PDF'e Dönüştürücü", icon: "📄", href: "/tr/tools/word-to-pdf", desc: "Word dosyalarını PDF'e dönüştürün" },
  { title: "PDF'den JPG/PNG Dönüştürücü", icon: "🖼️", href: "/tr/tools/pdf-to-jpg", desc: "PDF sayfalarını görüntülere dönüştürün" },
  { title: "Arka Plan Kaldırma", icon: "🧰", href: "/tr/tools/background-remover", desc: "Yapay zeka ile herhangi bir görselin arka planını kaldırın — ücretsiz, kayıt gerekmez, filigran yok" },
  { title: "Görselden Metin (OCR)", icon: "🧰", href: "/tr/tools/image-to-text", desc: "OCR kullanarak görsellerden metin çıkarın — Arapça ve İngilizce desteği ücretsiz" },
  { title: "Görsel Boyutlandırma", icon: "🧰", href: "/tr/tools/image-resizer", desc: "Görselleri ücretsiz yeniden boyutlandırın — kalite kaybı olmadan büyütün veya küçültün" },
  { title: "Görsel Sıkıştırma", icon: "🧰", href: "/tr/tools/image-compressor", desc: "Görsel dosya boyutunu azaltın — kaliteyi koruyarak JPG ve PNG sıkıştırma" },
  { title: "Görselden PDF'e", icon: "🧰", href: "/tr/tools/image-to-pdf", desc: "Görselleri PDF'e dönüştürün — birden çok görseli tek dosyada destekler" },
  { title: "YouTube Küçük Resim İndirici", icon: "🧰", href: "/tr/tools/youtube-thumbnail-downloader", desc: "YouTube küçük resimlerini HD ve 4K kalitesinde indirin — ücretsiz, kayıt gerekmez" },
  { title: "PDF Birleştirme", icon: "🧰", href: "/tr/tools/pdf-merger", desc: "Birden çok PDF dosyasını tek bir dosyada birleştirin — ücretsiz, hızlı, filigransız" },
  { title: "PDF Ayırma", icon: "🧰", href: "/tr/tools/pdf-splitter", desc: "PDF'i ayrı sayfalara bölün — belirli sayfaları çıkarın veya her sayfayı ayırın" },
  { title: "PDF Sıkıştırma", icon: "🧰", href: "/tr/tools/pdf-compressor", desc: "PDF dosya boyutunu azaltın — kaliteyi korurken akıllı sıkıştırma" },
  { title: "PDF'den Word'e", icon: "🧰", href: "/tr/tools/pdf-to-word", desc: "PDF'i düzenlenebilir Word metnine dönüştürün — yerel işlem, dosya yükleme gerektirmez" },
  { title: "Yaş Hesaplama", icon: "🧰", href: "/tr/tools/age-calculator", desc: "Hicri ve Miladi olarak yaşınızı hesaplayın — yıl, ay, gün ve burcunuz" },
  { title: "Fotoğrafla Kalori Analizi", icon: "🧰", href: "/tr/tools/food-calorie-analyzer", desc: "Ücretsiz yapay zeka destekli kalori analiz aracı — herhangi bir öğünün fotoğrafını çekin, anlık kalori, protein, karbonhidrat ve yağ detaylarını alın" },
  { title: "Bugünün Maçları", icon: "⚽", href: "/tr/tools/today-matches", desc: "Bugünün fikstürü ve canlı skorlar" },
];

export default function DailyCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Diğer Araçlar", "item": "https://adwatak.cloud/tr/category/daily" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Diğer Araçlar",
    numberOfItems: 22,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "VKİ Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/bmi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Kalori Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/calorie-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Kronometre",
              "url": "https://adwatak.cloud/tr/tools/stopwatch"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Sivrisinek Kovucu Ses",
              "url": "https://adwatak.cloud/tr/tools/mosquito-repellent"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Sessizlik Giderici",
              "url": "https://adwatak.cloud/tr/tools/silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Video Sessizlik Giderici",
              "url": "https://adwatak.cloud/tr/tools/video-silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Yumurtlama Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/ovulation-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Gebelik Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/pregnancy-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Word'den PDF'e Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/word-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "PDF'den JPG/PNG Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/pdf-to-jpg"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Arka Plan Kaldırma",
              "url": "https://adwatak.cloud/tr/tools/background-remover"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Görselden Metin (OCR)",
              "url": "https://adwatak.cloud/tr/tools/image-to-text"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Görsel Boyutlandırma",
              "url": "https://adwatak.cloud/tr/tools/image-resizer"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Görsel Sıkıştırma",
              "url": "https://adwatak.cloud/tr/tools/image-compressor"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Görselden PDF'e",
              "url": "https://adwatak.cloud/tr/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "YouTube Küçük Resim İndirici",
              "url": "https://adwatak.cloud/tr/tools/youtube-thumbnail-downloader"
        },
        {
              "@type": "ListItem",
              "position": 17,
              "name": "PDF Birleştirme",
              "url": "https://adwatak.cloud/tr/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 18,
              "name": "PDF Ayırma",
              "url": "https://adwatak.cloud/tr/tools/pdf-splitter"
        },
        {
              "@type": "ListItem",
              "position": 19,
              "name": "PDF Sıkıştırma",
              "url": "https://adwatak.cloud/tr/tools/pdf-compressor"
        },
        {
              "@type": "ListItem",
              "position": 20,
              "name": "PDF'den Word'e",
              "url": "https://adwatak.cloud/tr/tools/pdf-to-word"
        },
        {
              "@type": "ListItem",
              "position": 21,
              "name": "Yaş Hesaplama",
              "url": "https://adwatak.cloud/tr/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 22,
              "name": "Fotoğrafla Kalori Analizi",
              "url": "https://adwatak.cloud/tr/tools/food-calorie-analyzer"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "PDF ve görsel araçları ücretsiz mi, kullanım sınırları neler?",
        acceptedAnswer: { "@type": "Answer", text: "Evet, tüm PDF ve görsel araçları kayıt gerektirmeden ücretsizdir. Tipik dosya boyutu sınırı 20 MB'tır; dosyalar sunucuda işlenir ve bir saat sonra otomatik silinir. Word'den PDF'e dönüştürücü biçimlendirmeyi ve Arapça yazı tiplerini korur." },
      },
      {
        "@type": "Question",
        name: "BMI nasıl hesaplanır ve sporcular için uygun mu?",
        acceptedAnswer: { "@type": "Answer", text: "BMI, kilogram cinsinden ağırlığın metre cinsinden boyun karesine bölünmesiyle hesaplanır (BMI = kg/m²). Aralıklar: 18.5 altı zayıf, 18.5-24.9 normal, 25-29.9 fazla kilolu, 30+ obez. Kaslı sporcular için güvenilir değildir çünkü kas ile yağı ayırt edemez." },
      },
      {
        "@type": "Question",
        name: "Video sessizlik kaldırıcı nasıl çalışır ve hangi formatlar desteklenir?",
        acceptedAnswer: { "@type": "Answer", text: "Araç, ses düzeylerini analiz ederek sessiz bölümleri algılar ve senkronizasyonu koruyarak otomatik keser. 500 MB'a kadar MP4, MOV, MP3 ve WAV destekler. Kesmeden önce sessizlik eşiğini ve minimum süreyi ayarlayarak hassas sonuç alabilirsiniz." },
      },
      {
        "@type": "Question",
        name: "Yumurtlama ve gebelik hesaplayıcıları doğru mu, nasıl çalışır?",
        acceptedAnswer: { "@type": "Answer", text: "Yumurtlama hesaplayıcı, bir sonraki adetten 14 gün önce kuralını kullanır; 28 günlük döngüde yumurtlama 14. gün civarındadır. Gebelik hesaplayıcı son adete 280 gün (40 hafta) ekler. Sonuçlar tahminidir ve düzensiz döngülerde değişir; doktorunuzla doğrulayın." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Diğer Araçlar</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>⚖️ Diğer Araçlar</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz araçlar: VKİ, kalori, kronometre, yaş hesaplama</p>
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
        <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7, marginBottom: "16px" }}>Günlük yaşamınızı kolaylaştıracak bu araçlar, ofis işlerinden ev yönetimine, spor performansından sağlık takibine kadar geniş bir yelpazeyi kapsar. VKİ ve kalori hesaplayıcıları beslenme planlamanızda rehber olurken, kronometre ve zamanlayıcı antrenmanlarınızı ve çalışma oturumlarınızı yapılandırmanıza yardımcı olur. Sivrisinek kovucu ses ile sessizlik giderici araçları, hem rahat bir uyku hem de temiz bir ses kaydı için pratik çözümler sunar. Bu araçların hepsi tarayıcınızda çalışır, kurulum gerektirmez ve verileriniz cihazınızdan çıkmaz.</p>
        <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7, marginBottom: "16px" }}>PDF ve görsel araçları kümesi, belge yönetimi ve görsel düzenleme ihtiyaçlarınızı tek bir yerden karşılar. Word'den PDF'e, PDF birleştirme, ayırma, sıkıştırma ve Word'e dönüştürme araçları ofis iş akışınızı hızlandırır. Görsel boyutlandırma, sıkıştırma, OCR ve arka plan kaldırma ile görsellerinizi web, sosyal medya veya basım için optimize edebilirsiniz. YouTube küçük resim indirici ise içerik üreticileri için zamandan kazandırıcı bir yardımcıdır.</p>
        <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7, marginBottom: "16px" }}>Sağlık ve yaşam döngüsü araçları (yumurtlama, gebelik, yaş hesaplama) kişisel planlamanızda size yol gösterir. Bu hesaplayıcılar standart tıp formülleri kullanır ve sonuçlar bilgilendirme amaçlıdır; klinik kararlarınız için her zaman bir sağlık profesyoneline danışın. Fotoğrafla kalori analizi ise yapay zeka destekli bir yaklaşımla öğünlerinizi saniyeler içinde değerlendirmenizi sağlar, bu da beslenme günlüğü tutanlar için büyük bir kolaylık sunar.</p>
        <p style={{ fontSize: "0.95rem", color: "#334155", lineHeight: 1.7 }}>Bugünün maçları aracı ile favori takımlarınızın fikstürünü ve canlı skorları takip edebilir, spor severlerin vazgeçilmez adreslerinden biri olabilirsiniz. Tüm araçlar ücretsizdir, reklam içermez ve herhangi bir kayıt istemez. Araçlara erişim için yalnızca tarayıcınız yeterlidir; mobil, masaüstü veya tablet fark etmeksizin aynı deneyimi yaşarsınız.</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "PDF ve görsel araçları ücretsiz mi, kullanım sınırları neler?", a: "Evet, tüm PDF ve görsel araçları kayıt gerektirmeden ücretsizdir. Tipik dosya boyutu sınırı 20 MB'tır; dosyalar sunucuda işlenir ve bir saat sonra otomatik silinir. Word'den PDF'e dönüştürücü biçimlendirmeyi ve Arapça yazı tiplerini korur." },
          { q: "BMI nasıl hesaplanır ve sporcular için uygun mu?", a: "BMI, kilogram cinsinden ağırlığın metre cinsinden boyun karesine bölünmesiyle hesaplanır (BMI = kg/m²). Aralıklar: 18.5 altı zayıf, 18.5-24.9 normal, 25-29.9 fazla kilolu, 30+ obez. Kaslı sporcular için güvenilir değildir çünkü kas ile yağı ayırt edemez." },
          { q: "Video sessizlik kaldırıcı nasıl çalışır ve hangi formatlar desteklenir?", a: "Araç, ses düzeylerini analiz ederek sessiz bölümleri algılar ve senkronizasyonu koruyarak otomatik keser. 500 MB'a kadar MP4, MOV, MP3 ve WAV destekler. Kesmeden önce sessizlik eşiğini ve minimum süreyi ayarlayarak hassas sonuç alabilirsiniz." },
          { q: "Yumurtlama ve gebelik hesaplayıcıları doğru mu, nasıl çalışır?", a: "Yumurtlama hesaplayıcı, bir sonraki adetten 14 gün önce kuralını kullanır; 28 günlük döngüde yumurtlama 14. gün civarındadır. Gebelik hesaplayıcı son adete 280 gün (40 hafta) ekler. Sonuçlar tahminidir ve düzensiz döngülerde değişir; doktorunuzla doğrulayın." },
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
