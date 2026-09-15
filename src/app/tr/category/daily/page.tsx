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

  title: "Diğer Araçlar",
  description: "Ücretsiz araçlar: VKİ, kalori, kronometre, yaş hesaplama",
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
];

export default function DailyCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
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
    </div>
  );
}
