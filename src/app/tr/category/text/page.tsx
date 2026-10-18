import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/tr/category/text",
      languages: {
        "ar": "https://adwatak.cloud/category/text",
        "en": "https://adwatak.cloud/en/category/text",
        "tr": "https://adwatak.cloud/tr/category/text",
        "id": "https://adwatak.cloud/id/category/text",
        "fr": "https://adwatak.cloud/fr/category/text",
        "x-default": "https://adwatak.cloud/category/text"
      },
    },

  title: "Metin Araçları — Kelime ve Harf",
  description: "Metin araçları ile kelime sayacı, harf durumu dönüştürücü, sayıları yazıya çevirme, Arapça Lorem Ipsum, metin temizleyici, karşılaştırma ve denetim araçları.",
};

const tools = [
  { title: "Kelime Sayacı", icon: "📝", href: "/tr/tools/word-counter", desc: "Kelime, karakter, cümle sayma" },
  { title: "Metin Dönüştürücü", icon: "🔤", href: "/tr/tools/text-case", desc: "Büyük/küçük harf dönüşümü" },
  { title: "Sayıyı Yazıya Çevirme", icon: "🔢", href: "/tr/tools/number-to-words", desc: "Sayıları Türkçe yazıya çevirme" },
  { title: "Metin Temizleyici", icon: "🧹", href: "/tr/tools/text-cleaner", desc: "Boşlukları ve etiketleri temizleme" },
  { title: "Metin Karşılaştırma", icon: "⚖️", href: "/tr/tools/text-compare", desc: "İki metin arasındaki farklar" },
  { title: "AI İçerik Dedektörü", icon: "🤖", href: "/tr/tools/ai-content-detector", desc: "AI yazısı tespiti" },
  { title: "İntihal Denetleyici", icon: "🚫", href: "/tr/tools/plagiarism-checker", desc: "Özgünlük kontrolü" },
  { title: "Dil Bilgisi Denetleyici", icon: "📝", href: "/tr/tools/grammar-checker", desc: "Yazım denetimi" },
  { title: "Paraphrase Aracı", icon: "✏️", href: "/tr/tools/paraphrasing-tool", desc: "Metni yeniden yazma" },
  { title: "Yazma Hızı Testi", icon: "⌨️", href: "/tr/tools/typing-test", desc: "WPM yazma hızı" },
  { title: "Sosyal Medya Karakter Sayacı", icon: "📱", href: "/tr/tools/social-character-counter", desc: "Sosyal medya karakter sayma" },
  { title: "Arapça Lorem Ipsum", icon: "📄", href: "/tr/tools/arabic-lorem", desc: "Yer tutucu metin" },
  { title: "İngilizce Lorem Ipsum Oluşturucu", icon: "📝", href: "/tr/tools/lorem-ipsum", desc: "İngilizce Lorem Ipsum yer tutucu metni oluşturun — tasarımlar ve prototipler için rastgele paragraflar" },
  { title: "Biyografi Oluşturucu", icon: "📝", href: "/tr/tools/bio-generator", desc: "Çekici bir biyografi oluşturun — sosyal medya ve profesyonel profiller için" },
  { title: "ATS Özgeçmiş Denetleyicisi", icon: "📝", href: "/tr/tools/ats-resume-checker", desc: "Özgeçmişinizi iş ilanına göre analiz edin — anahtar kelime eşleştirme, uyum puanı ve optimizasyon önerileri" },
];

export default function TextCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Metin Araçları", "item": "https://adwatak.cloud/tr/category/text" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Metin Araçları",
    numberOfItems: 15,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Kelime Sayacı",
              "url": "https://adwatak.cloud/tr/tools/word-counter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Metin Dönüştürücü",
              "url": "https://adwatak.cloud/tr/tools/text-case"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Sayıyı Yazıya Çevirme",
              "url": "https://adwatak.cloud/tr/tools/number-to-words"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Metin Temizleyici",
              "url": "https://adwatak.cloud/tr/tools/text-cleaner"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Metin Karşılaştırma",
              "url": "https://adwatak.cloud/tr/tools/text-compare"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "AI İçerik Dedektörü",
              "url": "https://adwatak.cloud/tr/tools/ai-content-detector"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "İntihal Denetleyici",
              "url": "https://adwatak.cloud/tr/tools/plagiarism-checker"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Dil Bilgisi Denetleyici",
              "url": "https://adwatak.cloud/tr/tools/grammar-checker"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Paraphrase Aracı",
              "url": "https://adwatak.cloud/tr/tools/paraphrasing-tool"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Yazma Hızı Testi",
              "url": "https://adwatak.cloud/tr/tools/typing-test"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Sosyal Medya Karakter Sayacı",
              "url": "https://adwatak.cloud/tr/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Arapça Lorem Ipsum",
              "url": "https://adwatak.cloud/tr/tools/arabic-lorem"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "İngilizce Lorem Ipsum Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/lorem-ipsum"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Biyografi Oluşturucu",
              "url": "https://adwatak.cloud/tr/tools/bio-generator"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "ATS Özgeçmiş Denetleyicisi",
              "url": "https://adwatak.cloud/tr/tools/ats-resume-checker"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Kelime sayacı Arapça ve İngilizce metni nasıl işler?",
        acceptedAnswer: { "@type": "Answer", text: "Boşlukla ayrılan kelimeleri, boşluklu ve boşluksuz karakterleri, cümleleri, paragrafları ve 200 kelime/dakika okuma süresini sayar. Giriş sınırı genellikle 100.000 karakterdir. Arapça metin gerçek boşluklara göre sayılır; hareke işaretleri ayrıca karakter sayılır." },
      },
      {
        "@type": "Question",
        name: "Büyük/küçük harf dönüştürme modları arasındaki fark nedir?",
        acceptedAnswer: { "@type": "Answer", text: "UPPERCASE tüm harfleri büyütür, lowercase küçültür, Title Case her kelimeyi büyük harfle başlatır, Sentence case yalnızca cümle başlarını büyütür. camelCase, snake_case ve kebab-case gibi geliştirici modları değişken ve dosya adlandırmada kullanılır ve yapıştırılan metne anında uygulanır." },
      },
      {
        "@type": "Question",
        name: "Sayıları Kelimeye dönüştürücü nasıl çalışır?",
        acceptedAnswer: { "@type": "Answer", text: "Rakamları yazılı kelimeye çevirir; örneğin 1250 bin iki yüz elli olur. Arapçada eril/dişil biçimleri ve ondalık kesirleri destekler. Genellikle trilyonlara kadar sayıları işler; çeklerde ve resmi belgelerde sayısal tahrifatı önlemek için kullanılır." },
      },
      {
        "@type": "Question",
        name: "AI İçerik Dedektörü ve İntihal Denetleyici ne kadar doğru?",
        acceptedAnswer: { "@type": "Answer", text: "AI dedektörleri kesin hüküm değil olasılık puanı verir ve kısa ya da insan eliyle düzenlenmiş metinleri sık yanlış değerlendirir. Ücretsiz intihal denetleyici sınırlı veritabanlarıyla karşılaştırır; sonuçları ilk gösterge sayın ve akademik kullanımdan önce alıntıları elle doğrulayın." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Metin Araçları</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📝 Metin Araçları</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Ücretsiz metin araçları: kelime sayacı, metin dönüştürücü, intihal denetimi</p>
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
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Metin araçlarında doğru sayım ve dönüştürme"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Kelime sayacı metni boşluklara göre bölerek kelime, karakter ve cümle sayısını verir. Türkçede ekler kelimeye bitişik yazıldığı için sayılan kelime sayısı İngilizcedekinden farklı olabilir. Karakter sayarken boşluklu ve boşluksuz değerleri ayrı görmeniz gerekir, çünkü sosyal medya sınırları genelde boşluğu da sayar. Metin dönüştürücü büyük harf, küçük harf ve başlık düzeni arasında geçiş yapar. Sayıyı yazıya çevirme aracı ise rakamları Türkçe okunuşlarına döker ve resmi belgelerde tutar yazımında işe yarar."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Metin temizleyici fazla boşlukları, satır sonlarını ve istenmeyen etiketleri kaldırır, kopyalanan metni yapıştırmadan önce düzenlemek için kullanılır. Metin karşılaştırma iki sürüm arasındaki eklenen ve silinen kısımları gösterir, sözleşme veya makale revizyonlarında faydalıdır. Yazma hızı testi kelime bölü dakika değerini ölçer ve doğruluk oranını da raporlar. Bu araçlar kural tabanlı çalışır, yani sonuç nettir ve yoruma açık değildir. Metin temizleyici ayrıca görünmez karakterleri gösterebilir, böylece kopyalama sırasında gelen bozuk kodları fark edersiniz."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"İçerik üretirken hangi metin aracını seçmeli"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Yapay zeka içerik dedektörü ve intihal denetleyici bir olasılık bildirir, kesin hüküm vermez. Bu yüzden sonucu tek başına kanıt saymayın. Dil bilgisi denetleyici daha çok yazım ve noktalama hatasını yakalar, stil önerisi vermez. Paraphrase aracı cümleleri yeniden kurar ama anlamı korumak için çıktıyı mutlaka okuyun. Özgünlük istiyorsanız önce kendi taslağınızı yazın, sonra bu araçları yalnızca düzeltme katmanı olarak kullanın. Sonuçları her zaman kendi gözünüzle okuyup değerlendirin."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Yer tutucu metin için Arapça Lorem Ipsum ve İngilizce Lorem Ipsum oluşturucu farklı yazı sistemlerinde tasarım denemenizi sağlar. Biyografi oluşturucu sosyal medya profili için kısa tanıtım metni üretir. ATS özgeçmiş denetleyicisi ise özgeçmişinizi ilan metniyle karşılaştırıp anahtar kelime uyumunu ölçer, işe alım yazılımları tam eşleşmeye baktığı için ilandaki terimleri doğal biçimde kullanmak gerekir. Sosyal medya karakter sayacı ise platform sınırını aşmadan yazmanızı sağlar."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Kelime sayacı Arapça ve İngilizce metni nasıl işler?", a: "Boşlukla ayrılan kelimeleri, boşluklu ve boşluksuz karakterleri, cümleleri, paragrafları ve 200 kelime/dakika okuma süresini sayar. Giriş sınırı genellikle 100.000 karakterdir. Arapça metin gerçek boşluklara göre sayılır; hareke işaretleri ayrıca karakter sayılır." },
          { q: "Büyük/küçük harf dönüştürme modları arasındaki fark nedir?", a: "UPPERCASE tüm harfleri büyütür, lowercase küçültür, Title Case her kelimeyi büyük harfle başlatır, Sentence case yalnızca cümle başlarını büyütür. camelCase, snake_case ve kebab-case gibi geliştirici modları değişken ve dosya adlandırmada kullanılır ve yapıştırılan metne anında uygulanır." },
          { q: "Sayıları Kelimeye dönüştürücü nasıl çalışır?", a: "Rakamları yazılı kelimeye çevirir; örneğin 1250 bin iki yüz elli olur. Arapçada eril/dişil biçimleri ve ondalık kesirleri destekler. Genellikle trilyonlara kadar sayıları işler; çeklerde ve resmi belgelerde sayısal tahrifatı önlemek için kullanılır." },
          { q: "AI İçerik Dedektörü ve İntihal Denetleyici ne kadar doğru?", a: "AI dedektörleri kesin hüküm değil olasılık puanı verir ve kısa ya da insan eliyle düzenlenmiş metinleri sık yanlış değerlendirir. Ücretsiz intihal denetleyici sınırlı veritabanlarıyla karşılaştırır; sonuçları ilk gösterge sayın ve akademik kullanımdan önce alıntıları elle doğrulayın." },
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
