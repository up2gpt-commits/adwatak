import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Hakkında — Ücretsiz Çevrimiçi Araçlar",
  description:
    "Adwatak, 80+ interaktif araç sunan ücretsiz bir çevrimiçi araç platformudur — hesaplayıcılar, İslami araçlar, oluşturucular ve dönüştürücüler. Kayıt gerekmez, tamamen ücretsiz.",
  alternates: {
    canonical: "https://adwatak.cloud/tr/about",
    languages: {
      "ar": "https://adwatak.cloud/about",
      "en": "https://adwatak.cloud/en/about",
      "tr": "https://adwatak.cloud/tr/about",
      "id": "https://adwatak.cloud/id/about",
      "fr": "https://adwatak.cloud/fr/about",
      "x-default": "https://adwatak.cloud/about"
    },
  },
};

const faqs = [
  {
    q: "Bütün araçlar gerçekten ücretsiz mi?",
    a: "Evet. Adwatak'taki her araç tamamen ücretsizdir; ücretli paket yok ve günlük kullanım sınırı yok. Hiçbir özellik kayıt ya da abonelik arkasına saklanmaz; amacımız hesaplayıcı, dönüştürücü ve metin araçlarını herkes için her an açık tutmaktır.",
  },
  {
    q: "Araçları kullanmak için hesap açmam gerekiyor mu?",
    a: "Hayır. Herhangi bir aracı açıp e-posta ya da şifre olmadan hemen kullanabilirsiniz. Kimlik bilgisi istemiyoruz ve sizin adınıza bir hesap tutmuyoruz; dolayısıyla sonradan silmeniz gereken bir şey yok.",
  },
  {
    q: "Verilerim ve dosyalarım güvende mi?",
    a: "Araçların çoğu işlemi doğrudan tarayıcınızda yapar; üzerinde çalıştığınız metin, görsel ve PDF dosyaları sunucularımıza yüklenmez. Döviz kuru veya namaz vakitleri gibi canlı veri gereken araçlar yalnızca ilgili isteği herkese açık bir kaynağa gönderir, kişisel bilgi göndermez.",
  },
  {
    q: "Araçlar telefonda da çalışıyor mu?",
    a: "Evet. Site telefon, tablet ve masaüstünde aynı şekilde çalışacak biçimde tasarlandı. Arayüz ekran boyutuna uyum sağlar ve her araç ayrı bir uygulama kurmadan tek dokunuşla kullanılabilir.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "Adwatak Hakkında", "item": "https://adwatak.cloud/tr/about" },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-4xl mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/tr" className="hover:text-blue-600">Ana Sayfa</a>
        <span>›</span>
        <span className="text-gray-700">Adwatak Hakkında</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="bg-white rounded-2xl p-8 border border-gray-100 mb-6 shadow-sm">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Adwatak Hakkında</h1>
        <div className="w-16 h-1 bg-blue-600 rounded-full mb-6" />

        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            <strong>Adwatak</strong> (أدواتك — &quot;araçların&quot;), seksenin üzerinde
            etkileşimli aracı tek bir yerde toplayan ücretsiz bir platformdur: finansal
            hesaplayıcılar, dönüştürücüler, metin araçları, oluşturucular, İslami araçlar ve
            geliştirici yardımcıları. Basit bir fikirden doğdu: Arapça konuşan bir kullanıcı, bir
            dakikada halledilmesi gereken bir iş için hesap açmak, ücret ödemek ya da on ayrı web
            sitesi arasında gezinmek zorunda kalmadan kendi dilinde hızlı ve doğru araçlar
            bulabilmeli.
          </p>
          <p>
            Platform, belirli bir anda hızlı bir araca ihtiyaç duyan herkes için tasarlandı:
            not ortalamasını hesaplayan ya da göndermeden önce dosyasını sıkıştıran bir öğrenci,
            aylık taksiti veya net maaşı tahmin eden bir çalışan, fatura ya da QR kod hazırlayan
            küçük bir dükkân sahibi, namaz vakitlerini ve kıble yönünü kontrol eden bir yolcu ya da
            JSON biçimlendiren ve Base64 çözen bir geliştirici. Bu araçların hiçbiri teknik bilgi
            gerektirmez ve telefonda da masaüstünde de aynı şekilde çalışır.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Adwatak neden kuruldu?</h2>
          <p>
            Türkçe ve Arapça erişilebilen birçok aracın ya terimleri hatalı kaba makine
            çevirileri olduğunu ya da önce İngilizce için tasarlanıp diğer dilleri sonradan
            düşündüğünü fark ettik. Ayrıca pek çoğu kullanmadan önce kayıt istiyor, sayfayı
            okumayı engelleyen reklamlarla dolduruyor ya da kullanıcı dosyalarını nedenini
            açıklamadan kendi sunucularında saklıyordu. Biz de dili anlayan, mahremiyete saygı
            duyan ve işi mümkün olan en az adımda bitiren net bir alternatif istedik.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Burada neler bulacaksınız?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Hesaplayıcılar:</strong> konut kredisi, ihtiyaç kredisi, taksit, kâr marjı,
              KDV, net maaş, bileşik faiz, altın fiyatı ve EMI.
            </li>
            <li>
              <strong>Dönüştürücüler:</strong> Hicri ve Miladi tarihler, döviz kurları, birimler,
              renkler, PDF birleştirme ve görselden PDF&apos;e dönüştürme.
            </li>
            <li>
              <strong>Günlük araçlar:</strong> vücut kitle indeksi hesaplayıcısı, kronometre ve
              zamanlayıcı ile doğrudan tarayıcıda çalışan basit görsel araçları.
            </li>
            <li>
              <strong>İslami araçlar:</strong> miras hesaplayıcı, zekât hesaplayıcı, namaz
              vakitleri, kıble yönü, Hicri çevirici ve iki takvime göre yaş hesaplama.
            </li>
            <li>
              <strong>Metin araçları:</strong> kelime ve karakter sayacı, büyük/küçük harf
              dönüştürücü, sayıları yazıya çevirme, metin temizleyici, metin karşılaştırma ve
              Arapça metin oluşturucu.
            </li>
            <li>
              <strong>Oluşturucular:</strong> QR kod ve barkod, doğrudan WhatsApp bağlantısı, şifre
              oluşturucu, fatura oluşturucu ile rastgele sayı ve isim oluşturucuları.
            </li>
            <li>
              <strong>Geliştirici araçları:</strong> JSON biçimlendirici, Base64 kodlayıcı, hash
              oluşturucu ve metin kodlama/inceleme yardımcıları.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Araçlar nasıl çalışır, mahremiyetinizi nasıl koruruz?</h2>
          <p>
            Site <strong>Next.js</strong> ile geliştirildi ve yavaş bağlantılarda bile iyi çalışan
            hızlı sayfalar olarak sunuluyor. Araçların çoğu işlemi doğrudan kendi tarayıcınızda
            yapar: bir taksit hesapladığınızda, bir metnin kelimelerini saydığınızda, bir görseli
            sıkıştırdığınızda veya PDF dosyalarını birleştirdiğinizde içerik sunucularımıza hiç
            yüklenmez. Döviz kuru, altın fiyatı veya namaz vakitleri gibi değişen veriye ihtiyaç
            duyan araçlar yalnızca gerekli isteği herkese açık bir kaynağa gönderir ve sonucu
            döndürür; isteğe size ait hiçbir kişisel bilgi eklenmez.
          </p>
          <p>
            E-posta adresi istemiyoruz, hesap oluşturmuyoruz ve hiçbir veriyi kimseye satmıyoruz.
            Tarayıcınızda saklanan tek şey dil ayarınız ile açık veya koyu tema tercihinizdir;
            bunlar da yereldir ve tarayıcı verilerinizi temizleyerek dilediğiniz an
            kaldırılabilir. Çerezlerle ilgili daha ayrıntılı açıklama için sitedeki gizlilik
            sayfasına bakabilirsiniz.
          </p>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Hata bildirme ve yeni araç önerme</h2>
          <p>
            Siteyi iyileştiren her nota değer veriyoruz. Yanlış bir sayı, çalışmayı durduran bir
            araç ya da düzeltilmesi gereken bir çeviri fark ederseniz{" "}
            <strong>İletişim</strong> sayfasından bize bildirin; araç adını, sorunun açıklamasını,
            tarayıcınızı ve cihazınızı ekleyin. Yeni bir araç fikriniz varsa yalnızca tasarımı
            değil, başarmak istediğiniz işi anlatın; diğer kullanıcılara ne kadar faydalı olduğuna
            göre eklemeyi değerlendiririz.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Sıkça Sorulan Sorular</h2>
        {faqs.map((f, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{f.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{f.a}</div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link
          href="/tr"
          className="text-blue-600 hover:text-blue-700 font-semibold no-underline"
        >
          ← Ana Sayfa
        </Link>
      </div>
    </div>
  );
}
