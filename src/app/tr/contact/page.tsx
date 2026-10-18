import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bize Ulaşın — Destek ve Yardım",
  description:
    "Ücretsiz online araçlar için iletişim sayfası: soru sorun, hata bildirin veya yeni araç önerin. 80+ araç hakkında hızlı yanıt alın, geri bildiriminizi paylaşın.",
  alternates: {
    canonical: "https://adwatak.cloud/tr/contact",
    languages: {
      "ar": "https://adwatak.cloud/contact",
      "en": "https://adwatak.cloud/en/contact",
      "tr": "https://adwatak.cloud/tr/contact",
      "id": "https://adwatak.cloud/id/contact",
      "fr": "https://adwatak.cloud/fr/contact",
      "x-default": "https://adwatak.cloud/contact"
    },
  },
};

const faqs = [
  {
    q: "Ne kadar hızlı yanıt veriyorsunuz?",
    a: "İş günlerinde genellikle 24 ila 48 saat içinde yanıt veriyoruz. Karmaşık talepler biraz daha uzun sürebilir, ancak her mesaj okunur ve yanıtlanır. Üç iş günü içinde dönüş alamazsanız mesajı bir hatırlatma olduğunu belirterek yeniden gönderin.",
  },
  {
    q: "Bir araçtaki hatayı nasıl bildirebilirim?",
    a: "Araç adını, ne yapmaya çalıştığınızı, gördüğünüz sonucu ve beklediğiniz doğru sonucu yazın. Tarayıcınızı ve cihazınızı ekleyin; mümkünse ekran görüntüsü ya da sayfanın tam adresini paylaşın. Bu bilgiler sorunu yeniden oluşturmamızı çok hızlandırır.",
  },
  {
    q: "Yeni bir araç nasıl önerebilirim?",
    a: "Başarmak istediğiniz işi ve neden ihtiyaç duyduğunuzu, gireceğiniz veriler ve beklediğiniz çıktıdan bir örnekle anlatın. Geniş kitlelere fayda sağlayan tekrarlayan işlere öncelik veriyoruz; her bireysel isteği yapamayız ama her öneriyi okuyup kaydediyoruz.",
  },
  {
    q: "Reklam ve iş birliği kabul ediyor musunuz?",
    a: "Reklam veya iş birliği için formda reklam konusunu seçerek bize yazabilirsiniz. Faaliyetinizin niteliğini ve düşündüğünüz biçimi açıklayın; ekip, mevcut seçenekleri ve koşulları sizinle paylaşır.",
  },
  {
    q: "Araçlarınızı kendi siteme kopyalayabilir miyim?",
    a: "Sitenin tam kopyasına izin vermiyoruz; ancak kaynağı açıkça belirtmek ve araç sayfasına bağlantı vermek koşuluyla sınırlı alıntı yapabilirsiniz. Sitedeki yazılı içeriği kullanmak isterseniz önce bize yazın, uygun biçimi birlikte netleştirelim.",
  },
];

export default function ContactPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://adwatak.cloud/tr" },
      { "@type": "ListItem", "position": 2, "name": "İletişim", "item": "https://adwatak.cloud/tr/contact" },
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
        <span className="text-gray-700">İletişim</span>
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">İletişim</h1>
        <p className="text-gray-400 text-sm mb-6">Sizden haber almak isteriz</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Bize Ulaşın</h2>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Bir sorunuz, öneriniz veya bir araçla ilgili notunuz mu var? Mesajları ciddiye
                alıyoruz ve sitenin neyi eksik bıraktığını ya da neyin düzeltilmesi gerektiğini
                bilmek istiyoruz. İhtiyacımız olan tüm ayrıntıları içeren net bir mesaj gönderin;
                ekibimiz en kısa sürede size dönüş yapsın.
              </p>
              <p>
                Bize ulaşmanın en güvenilir yolu e-posta ya da bu sayfadaki mesaj formudur; ikisi
                de doğrudan ekibe ulaşır. X (Twitter) hesabı hızlı notlar için uygundur, ancak
                ayrıntı gerektiren teknik bir sorunu bildirmek için doğru yer değildir.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">📧</span>
                  <div>
                    <p className="font-semibold text-gray-900">E-posta</p>
                    <a href="mailto:contact@adwatak.cloud" className="text-blue-600 hover:text-blue-700 no-underline">contact@adwatak.cloud</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">🐦</span>
                  <div>
                    <p className="font-semibold text-gray-900">X (Twitter)</p>
                    <a href="https://twitter.com/adawatak" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 no-underline">@adawatak</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">💡</span>
                  <div>
                    <p className="font-semibold text-gray-900">Araç Öner</p>
                    <p className="text-sm text-gray-500">Yeni bir araç fikriniz mi var? Sizi dinliyoruz!</p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-6">
                <p className="text-sm text-blue-800"><strong>Yanıt süresi:</strong> İş günlerinde genellikle 24-48 saat içinde yanıtlıyoruz.</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Mesaj Gönder</h2>
            <form action="mailto:contact@adwatak.cloud" method="post" encType="text/plain" className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">Adınız</label>
                <input type="text" id="name" name="ad" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="Ad Soyad" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">E-posta</label>
                <input type="email" id="email" name="eposta" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors" placeholder="ornek@email.com" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-1">Konu</label>
                <select id="subject" name="konu" required className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors bg-white">
                  <option value="">Konu seçin...</option>
                  <option value="Genel Soru">Genel Soru</option>
                  <option value="Hata Bildirimi">Hata Bildirimi</option>
                  <option value="Araç Önerisi">Araç Önerisi</option>
                  <option value="Reklam / AdSense">Reklam / AdSense</option>
                  <option value="Diğer">Diğer</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">Mesaj</label>
                <textarea id="message" name="mesaj" required rows={5} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none focus:border-blue-500 transition-colors resize-vertical" placeholder="Size nasıl yardımcı olabiliriz?" />
              </div>
              <button type="submit" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-xl border-none text-base cursor-pointer hover:bg-blue-700 transition-colors w-full">Mesaj Gönder ✉️</button>
            </form>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Size nasıl yardımcı olabiliriz?</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <h3 className="font-semibold text-gray-900 pt-2">Hata bildirirken</h3>
          <p>
            Mesaj ne kadar açık olursa düzeltme o kadar hızlı olur. Araç adını, sırayla yaptığınız
            adımları, gördüğünüz sonucu ve beklediğiniz sonucu yazın. Sorun görüntüleme veya girişle
            ilgiliyse cihaz türünüzü ve tarayıcınızı ekleyin. Bu ayrıntılar belirsiz bir bildirimi,
            ek soru sormadan doğrudan çözülebilecek bir soruna dönüştürür.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">Yeni araç önerirken</h3>
          <p>
            Görünümü değil işin kendisini anlatın: hangi verileri gireceksiniz, hangi çıktıya
            ihtiyacınız var ve bunu ne sıklıkla kullanacaksınız. En çok kullanıcıya hizmet eden
            tekrarlayan işlere öncelik veriyoruz ve bireysel istekleri sonraki değerlendirme için
            kaydediyoruz. Her isteği hemen yapamayız ama bize ulaşan hiçbir öneriyi görmezden
            gelmeyiz.
          </p>
          <h3 className="font-semibold text-gray-900 pt-2">Reklam ve iş birlikleri</h3>
          <p>
            Formdaki &quot;Reklam / AdSense&quot; konusu üzerinden reklam ve iş birliği
            sorularınızı bekliyoruz. Faaliyetinizin niteliğini, istediğiniz biçimi ve öngörülen
            süreyi belirtin; herhangi bir anlaşmadan önce nelerin mümkün olduğunu ve koşulları
            açıklarız. Yanıltıcı içerik ya da araçların kullanımını engelleyen reklamlar
            yayınlamıyoruz.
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

      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">İletişim kurarken dikkat edilecekler</h2>
        <div className="text-gray-600 leading-relaxed space-y-4">
          <p>
            Mesajınızı göndermeden önce konunun doğru kategoride olduğundan emin olun; formdaki konu
            seçimi mesajın hangi ekibe yönlendirileceğini belirler. Genel soru, hata bildirimi, araç
            önerisi ve reklam konuları farklı kişiler tarafından okunur, bu yüzden yanlış kategori
            seçimi yanıtı geciktirir. Mesajınız birden fazla konuyu kapsıyorsa en baskın olanı seçin
            ve diğerlerini mesaj metninde açıklayın.
          </p>
          <p>
            Hata bildirirken yeniden oluşturma adımlarını sırayla yazın; hangi tarayıcıyı ve cihazı
            kullandığınızı, sayfanın tam adresini ve beklediğiniz sonucu ekleyin. Ekran görüntüsü
            eklemek sorunu tek seferde anlamamızı sağlar. Araç mobilde mi masaüstünde mi başarısız
            oldu, bağlantınız yavaş mıydı, bunları belirtmek de önemlidir.
          </p>
          <p>
            Öneri gönderirken iş akışınızı anlatın: hangi verileri gireceksiniz, hangi çıktıya
            ihtiyacınız var ve bunu ne sıklıkla kullanacaksınız. Genel talepler yerine somut örnekler
            öncelik alır. Tüm istekleri aynı anda yapamayız, ancak her öneriyi kaydedip düzenli
            olarak değerlendiririz.
          </p>
          <p>
            Yanıt süresi iş günlerinde genellikle yirmi dört ila kırk sekiz saattir; karmaşık talepler
            daha uzun sürebilir. Üç iş günü içinde dönüş alamazsanız mesajı yeniden gönderin. E-posta
            adresinizin doğru yazıldığından emin olun; yanlış bir adres yanıtı size ulaştırmaz. Spam
            klasörünü de kontrol etmeyi unutmayın.
          </p>
          <p>
            Reklam ve iş birliği sorularında faaliyetinizin niteliğini, istediğiniz biçimi ve
            öngörülen süreyi belirtin; herhangi bir anlaşmadan önce nelerin mümkün olduğunu ve
            koşulları açıklarız. Yanıltıcı içerik ya da araçların kullanımını engelleyen reklamlar
            yayınlamıyoruz.
          </p>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/tr" className="text-blue-600 hover:text-blue-700 font-semibold no-underline">← Ana Sayfa</Link>
      </div>
    </div>
  );
}
