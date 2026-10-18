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

  title: "İslami Araçlar — Namaz, Kıble, Zekat",
  description: "İslami araçlar: zekât hesaplayıcı, miras hesaplayıcı, hicri tarih dönüştürücü, kıble yönü ve kamerası, namaz vakitleri, tesbih sayacı, yaş ve umre hesaplayıcı.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Zekât Hesaplayıcı nakit ve altın üzerinden zekâtı nasıl hesaplar?",
        acceptedAnswer: { "@type": "Answer", text: "Zekât, nisabı aşıp üzerinden bir kameri yıl geçen malın %2,5'idir. Nisab 85 gram altın veya 595 gram gümüştür. Zekâta tabi varlıklarınızı girin, vadesi gelen borçları çıkarın, net tutarı 0,025 ile çarpın." },
      },
      {
        "@type": "Question",
        name: "Kıble Yönü aracı bulunduğum konumdan doğru açıyı nasıl bulur?",
        acceptedAnswer: { "@type": "Answer", text: "Koordinatlarınız ile Kâbe (21,4225°K, 39,8262°D) arasındaki büyük daire yönünü Haversine formülüyle hesaplar ve gerçek kuzeyden sapmayı gösterir. Kıble Kamerası ile oku hizalayın; cihazı metalden uzakta kalibre edin." },
      },
      {
        "@type": "Question",
        name: "Fidye ve Kefaret Hesaplayıcı'da fidye ile kefaret arasındaki fark nedir?",
        acceptedAnswer: { "@type": "Answer", text: "Fidye, kronik hastalık gibi kalıcı mazeretle tutulan her oruç için bir yoksula bir müdd yiyecek vermektir. Kefaret, mazeretsiz Ramazan orucu bozmanın karşılığıdır: iki ay ard arda oruç, altmış yoksulu doyurma veya köle azadı. Hesaplayıcı sebebe göre sayar." },
      },
      {
        "@type": "Question",
        name: "Hicri Dönüştürücü miladi tarihleri hicriye ne kadar doğru çevirir?",
        acceptedAnswer: { "@type": "Answer", text: "Ortalama yılı 354,367 gün olan aritmetik Hicri takvimi (el-Harezmi) kullanır ve Jülyen Gün Sayısı üzerinden çevirir. Sonuç gözlemlenen kameri takvimden bir gün sapabilir; dini günler için yerel hilal gözlemini doğrulayın." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"İslami hesaplayıcıları doğru kullanmanın yolları"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Feraiz hesaplama, mirasın pay sahiplerine hangi oranlarda dağıtılacağını belirler. Önce terekeden cenaze masrafları, borçlar ve vasiyet düşülür, kalan mal mirasçılar arasında paylaştırılır. Eş, anne, baba, oğul ve kız gibi mirasçıların her birinin payı belirli oranlara göre hesaplanır. Aracı kullanırken mirasçıların kimler olduğunu ve varsa vasiyet tutarını doğru girmeniz gerekir. Eksik bilgi girildiğinde sonuç yanıltıcı olabilir, bu yüzden aile yapısını dikkatle belirleyin ve şüphede kaldığınız noktaları bir uzmana sorun."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Zekât hesaplama, nakit, altın, gümüş ve ticaret mallarının toplam değeri üzerinden yıllık olarak yapılır. Zekât oranı kırkta birdir, yani yüzde iki buçuk. Önce nisap miktarına ulaşılıp ulaşılmadığı kontrol edilir, çünkü nisap ihtiyaç fazlası malın belirli bir eşiği aşması demektir. Altının nisabı yaklaşık seksen iki gram, gümüşün nisabı yaklaşık beş yüz doksan beş gramdır ve üzerinden bir yıl geçmesi gerekir. Hesaplarken borçlarınızı düşebilirsiniz. Namaz vakitleri ile tasbih sayacı ise hesaplamadan çok ibadeti takip etmeye yarar."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Hangi durumda hangi İslami aracı seçmeli"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Kıble yönü aracı, bulunduğunuz enlem ve boylam ile Kabe koordinatlarını kullanarak büyük daire hesabıyla kıble açısını bulur. Kıble kamera aracı aynı açıyı artırılmış gerçeklik katmanıyla gösterir, telefonu kaldırdığınızda kıble hizası ekranda işaretlenir. Kapalı alanda pusula sapması olabileceği için cihazı düz tutun ve mümkünse açık alanda kalibre edin. Yalnızca yön bulmak istiyorsanız basit kıble aracı yeterlidir, anlık görsel doğrulama istiyorsanız kamera sürümü daha uygundur."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Umre hesaplama, uçuş, konaklama, vize ve yemek gibi kalemleri toplayarak yaklaşık bir bütçe çıkarır. Fidye ve kaffarat aracı ise oruç bozma, yemin veya belirli ihlaller için verilen maddi karşılığı hesaplar. Fidye bir günlük orucun karşılığıdır, kaffarat ise ayrı bir yükümlülüktür ve ikisini karıştırmamak gerekir. Hicri dönüştürücü, ay takvimine dayalı tarihleri miladi takvime çevirir ve ibadet günlerini planlarken tarih farkını görmenizi sağlar."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Sıkça Sorulan Sorular</h2>
        {[
          { q: "Zekât Hesaplayıcı nakit ve altın üzerinden zekâtı nasıl hesaplar?", a: "Zekât, nisabı aşıp üzerinden bir kameri yıl geçen malın %2,5'idir. Nisab 85 gram altın veya 595 gram gümüştür. Zekâta tabi varlıklarınızı girin, vadesi gelen borçları çıkarın, net tutarı 0,025 ile çarpın." },
          { q: "Kıble Yönü aracı bulunduğum konumdan doğru açıyı nasıl bulur?", a: "Koordinatlarınız ile Kâbe (21,4225°K, 39,8262°D) arasındaki büyük daire yönünü Haversine formülüyle hesaplar ve gerçek kuzeyden sapmayı gösterir. Kıble Kamerası ile oku hizalayın; cihazı metalden uzakta kalibre edin." },
          { q: "Fidye ve Kefaret Hesaplayıcı'da fidye ile kefaret arasındaki fark nedir?", a: "Fidye, kronik hastalık gibi kalıcı mazeretle tutulan her oruç için bir yoksula bir müdd yiyecek vermektir. Kefaret, mazeretsiz Ramazan orucu bozmanın karşılığıdır: iki ay ard arda oruç, altmış yoksulu doyurma veya köle azadı. Hesaplayıcı sebebe göre sayar." },
          { q: "Hicri Dönüştürücü miladi tarihleri hicriye ne kadar doğru çevirir?", a: "Ortalama yılı 354,367 gün olan aritmetik Hicri takvimi (el-Harezmi) kullanır ve Jülyen Gün Sayısı üzerinden çevirir. Sonuç gözlemlenen kameri takvimden bir gün sapabilir; dini günler için yerel hilal gözlemini doğrulayın." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>Ücretsiz İslami Araçlar</h2>
        <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.7, marginBottom: "12px" }}>İbadet ve günlük planlama için pratik araçlar: Islamic Inheritance Calculator miras paylarını hesaplar, Zakat Calculator nisap üzerinden zekât tutarını bulur, Hijri Converter tarihleri çevirir, Age Calculator yaşı gün ve saatle verir, Qibla Direction ve Qibla Camera kıble yönünü gösterir.</p>
        <p style={{ fontSize: "0.95rem", color: "#475569", lineHeight: 1.7 }}>Namaz ve ibadet takibi kolaylaşır: Prayer Times bulunduğunuz konuma göre vakitleri listeler, Tasbeeh Counter zikir sayısını kaydeder, Umrah Calculator umre masraflarını tahmin eder. Tüm araçlar mobil uyumlu ve ücretsizdir; kurulum veya üyelik gerekmez.</p>
      </div>

    </div>
  );
}
