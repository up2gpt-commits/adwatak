import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "Geliştirici Araçları — Web ve Kod",
  description: "Ücretsiz geliştirici araçları: JSON Formatter, Base64 Encoder, Hash Generator, CSS Minifier, Markdown Editor, IP Lookup, URL Encoder, SEO Audit, Anahtar Kelime Arama ve SEO İçerik Üretici.",
  alternates: { canonical: "https://adwatak.cloud/tr/category/dev", languages: categoryAlternates("dev") },
};

const tools = [
  { title: "JSON Formatter", icon: "📋", href: "/tr/tools/json-formatter", desc: "JSON kodunu biçimlendir ve geçerliliğini kontrol et" },
  { title: "Base64 Encoder", icon: "🔄", href: "/tr/tools/base64-encoder", desc: "Metin ve görseller için Base64 şifreleme ve çözümleme" },
  { title: "Hash Generator", icon: "#️⃣", href: "/tr/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512 anında hash üret" },
  { title: "CSS Minifier", icon: "🗜️", href: "/tr/tools/css-minifier", desc: "CSS kodunu tek tıkla küçült veya güzelleştir" },
  { title: "Markdown Editor", icon: "✏️", href: "/tr/tools/markdown-editor", desc: "Markdown yaz ve canlı önizle" },
  { title: "IP Lookup", icon: "🌐", href: "/tr/tools/ip-lookup", desc: "Herhangi bir IP adresinin coğrafi bilgisini öğren" },
  { title: "URL Encoder", icon: "🔗", href: "/tr/tools/encoder", desc: "URL kodlama, çözme ve kaçış işlemleri" },
  { title: "SEO Denetimi", icon: "🔍", href: "/tr/tools/seo-audit", desc: "Tam SEO analizi ve hata raporu" },
  { title: "Anahtar Kelime Arama", icon: "🎯", href: "/tr/tools/keyword-research", desc: "SEO büyümesi için önerilen anahtar kelimeler" },
  { title: "SEO İçerik Üretici", icon: "✨", href: "/tr/tools/seo-content-generator", desc: "Yapay zeka ile SEO uyumlu içerik oluştur" },
  { title: "UUID Oluşturucu", icon: "🔑", href: "/tr/tools/uuid-generator", desc: "Veritabanları ve API'ler için benzersiz ID'ler" },
];

export default function DevCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://adwatak.cloud/tr" },
      { "@type": "ListItem", position: 2, name: "Geliştirici Araçları", item: "https://adwatak.cloud/tr/category/dev" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Geliştirici Araçları",
    numberOfItems: 11,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: `https://adwatak.cloud${t.href}`,
    })),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Developer Tools içindeki JSON Formatter nasıl kullanılır?",
        acceptedAnswer: { "@type": "Answer", text: "JSON'u yapıştırın veya yükleyin; araç sözdizimini doğrular ve 2 ya da 4 boşluk girintisiyle biçimlendirir. Boyut sınırı genellikle birkaç megabayttır. Hatalar satır ve sütun numarasını gösterir; fazladan virgül veya eksik tırnak uygulamaya ulaşmadan yakalanır." },
      },
      {
        "@type": "Question",
        name: "Base64 ile Hash Generator arasındaki fark nedir?",
        acceptedAnswer: { "@type": "Answer", text: "Base64, metni taşımaya uygun ASCII'ye çeviren ve boyutu yaklaşık %33 artıran tersine çevrilebilir bir kodlamadır. Hash Generator ise MD5, SHA-1 veya SHA-256 ile tek yönlü özet üretir; geri döndürülemez. Bu yüzden bütünlük doğrulaması için hash, güvenlik için asla Base64 kullanmayın." },
      },
      {
        "@type": "Question",
        name: "CSS Minifier stil dosyasını nasıl küçültür?",
        acceptedAnswer: { "@type": "Answer", text: "Yorumları, boşlukları ve satır sonlarını siler, değerleri kısaltır; genellikle dosya boyutunun %20–40'ını düşürür. Küçültmeden sonra kuralların hâlâ ayrıştırıldığını doğrulayın; gerekli bir boşluk silinirse calc() veya alt seçiciler bozulabilir. Düzenlenebilir kaynağı saklayın." },
      },
      {
        "@type": "Question",
        name: "IP Lookup ve SEO Audit siteme nasıl yardımcı olur?",
        acceptedAnswer: { "@type": "Answer", text: "IP Lookup, IPv4 veya IPv6 adresi için ülke, sağlayıcı ve yaklaşık koordinat verir; coğrafi engellemeyi teşhis etmeye yarar. SEO Audit ise başlık, meta açıklama, H1 etiketleri, robots.txt ve bağlantıları denetleyip tarama ve sıralamayı iyileştirecek somut düzeltmeler sunar." },
      },
    ],
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Geliştirici Araçları</span>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/tr" className="text-blue-600 no-underline">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-500">Geliştirici</span>
      </nav>
      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">💻 Geliştirici Araçları</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Web geliştiricileri ve mühendisler için profesyonel ücretsiz araçlar koleksiyonu. API yanıtlarınızı düzenlemek ve doğrulamak için JSON Formatter, metin ve görselleri kodlamak için Base64 Encoder, dosya bütünlüğünü kontrol etmek için MD5 ve SHA-256 Hash Generator. CSS Minifier prodüksiyon için stilleri sıkıştırır, Markdown Editor ise gerçek zamanlı önizleme sunar. Herhangi bir IP adresinin coğrafi ve sağlayıcı bilgilerini ortaya çıkaran IP Lookup, URL kodlama ve çözme işlemlerini yapan URL Encoder dahil. Ayrıca: site analizi için SEO Denetimi, içerik stratejisi için Anahtar Kelime Arama, yapay zekalı SEO İçerik Üretici ve veritabanı/API'ler için benzersiz tanımlayıcılar sağlayan UUID Oluşturucu.
        </p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-card-inner">
              <span className="tool-icon">{tool.icon}</span>
              <div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-desc">{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>
        {[
          { q: "JSON Formatter ile JSON Validator arasındaki fark nedir?", a: "JSON Formatter kodunuzu okunabilir hale getirmek için boşluk ve girintiler ekler. JSON Validator JSON sözdiziminizin doğru olup olmadığını kontrol eder ve hataları gösterir. Aracımız her iki özelliği de tek arayüzde birleştirir." },
          { q: "Bu araçlar hassas veriler için güvenli mi?", a: "Evet — tüm araçlar tamamen tarayıcınızda çalışır. Sunucuya hiçbir veri yüklenmez, bu nedenle bilgileriniz her zaman gizli ve güvende kalır." },
          { q: "Büyük bir dosya için nasıl hash oluşturabilirim?", a: "Hash Generator'ü kullanın: metninizi yapıştırın veya dosya yükleyin, ardından MD5, SHA-1, SHA-256 veya SHA-512 hash'lerini anında elde edin. İndirmeleri doğrulamak ve dosyaları karşılaştırmak için faydalıdır." },
          { q: "SEO Denetimi ne kontrol eder?", a: "SEO Denetimi, sayfanızdaki başlık, meta açıklama, heading yapısı ve bağlantılar konusunda sorunları tarar. Rapor, güçlü yönleri, zayıf noktaları ve sıralamayı iyileştirmeye yönelik eyleme geçirilebilir önerileri vurgular." },
        ].map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{faq.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{faq.a}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/tr" className="text-blue-600 no-underline font-semibold">← Tüm araçlara dön</a>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Developer Tools içindeki JSON Formatter nasıl kullanılır?", a: "JSON'u yapıştırın veya yükleyin; araç sözdizimini doğrular ve 2 ya da 4 boşluk girintisiyle biçimlendirir. Boyut sınırı genellikle birkaç megabayttır. Hatalar satır ve sütun numarasını gösterir; fazladan virgül veya eksik tırnak uygulamaya ulaşmadan yakalanır." },
          { q: "Base64 ile Hash Generator arasındaki fark nedir?", a: "Base64, metni taşımaya uygun ASCII'ye çeviren ve boyutu yaklaşık %33 artıran tersine çevrilebilir bir kodlamadır. Hash Generator ise MD5, SHA-1 veya SHA-256 ile tek yönlü özet üretir; geri döndürülemez. Bu yüzden bütünlük doğrulaması için hash, güvenlik için asla Base64 kullanmayın." },
          { q: "CSS Minifier stil dosyasını nasıl küçültür?", a: "Yorumları, boşlukları ve satır sonlarını siler, değerleri kısaltır; genellikle dosya boyutunun %20–40'ını düşürür. Küçültmeden sonra kuralların hâlâ ayrıştırıldığını doğrulayın; gerekli bir boşluk silinirse calc() veya alt seçiciler bozulabilir. Düzenlenebilir kaynağı saklayın." },
          { q: "IP Lookup ve SEO Audit siteme nasıl yardımcı olur?", a: "IP Lookup, IPv4 veya IPv6 adresi için ülke, sağlayıcı ve yaklaşık koordinat verir; coğrafi engellemeyi teşhis etmeye yarar. SEO Audit ise başlık, meta açıklama, H1 etiketleri, robots.txt ve bağlantıları denetleyip tarama ve sıralamayı iyileştirecek somut düzeltmeler sunar." },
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
