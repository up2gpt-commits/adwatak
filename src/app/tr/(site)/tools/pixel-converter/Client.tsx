"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

interface Result { pixels: number; inches: number; cm: number; mm: number; points: number; picas: number; }
function convertPixel(px: number, dpi: number): Result {
  return { pixels: px, inches: px / dpi, cm: (px / dpi) * 2.54, mm: (px / dpi) * 25.4, points: px * 72 / dpi, picas: px * 6 / dpi };
}

const seoContent = [
  "Piksel Dönüştürücümüz, pikseli santimetre, inç, milimetre, punto ve pikaya herhangi bir DPI değerinde anında dönüştürür. Web tasarımcıları, grafik sanatçıları ve baskı profesyonelleri için idealdir.",
  "Piksel değerini girin, DPI'ınızı ayarlayın — web için 72, baskı için 300 standarttır — ve tüm ana birimlerde anında hassas fiziksel boyutları elde edin.",
  "Piksel-fiziksel dönüşümü anlamak, duyarlı web tasarımı, görsel boyutlandırma, belge düzeni ve grafiklerinizin ekranlar ve baskı ortamlarında doğru görüntülenmesini sağlamak için kritiktir.",
  "DPI (inç başına nokta), bir inçe kaç piksel sığacağını belirler. 300 DPI'da, 900px'lik bir görüntü 3 inç basılır. 72 DPI'da (standart ekran), aynı 900px 12,5 inç görüntülenir.",
  "Tasarım maketleri, baskı düzenleri, simge boyutlandırma, CSS medya sorguları veya hassas piksel-fiziksel ölçüm dönüşümleri gerektiren herhangi bir proje için ücretsiz Piksel Dönüştürücümüzü kullanın.",
  "Araç nasıl çalışır: Girdiğiniz piksel değeri seçtiğiniz DPI ile ilişkilendirilir ve fiziksel uzunluk inç = piksel / DPI formülüyle hesaplanır. Bulunan inç değeri santimetre, milimetre, punto ve pikaya çevrilerek tüm birimler aynı anda gösterilir. Tüm hesaplama tarayıcınızda yapılır.",
  "Ne zaman gerekir: Bir görselin baskıda kaç santimetre çıkacağını öğrenmek, kartvizit veya broşür tasarlarken doğru ölçüyü hesaplamak, ekran ve baskı arasında tutarlı simge boyutları seçmek, CSS'te fiziksel birime bağlı bir ölçü belirlemek için kullanılır.",
  "Girdi ve çıktı: Girdi, piksel cinsinden bir sayı ve seçtiğiniz DPI değeridir (web için 72, baskı için 300 yaygındır). Çıktı, aynı uzunluğun inç, santimetre, milimetre, punto ve pika cinsinden karşılıklarıdır.",
  "Doğruluk sınırları: Dönüşüm, seçtiğiniz DPI'a göre birebir doğrudur; ancak gerçek baskı sonucu yazıcının çözünürlüğüne ve kâğıt boyutuna göre değişebilir. Ekran üreticileri DPI yerine genellikle PPI kullandığı için, tasarımı üretime göndermeden önce matbaanızın beklediği değeri doğrulamanız önerilir.",
];

const faqs = [
  { question: "DPI nedir ve neden önemlidir?", answer: "DPI (İnç Başına Nokta), piksellerin ne kadar yoğun paketlendiğini belirler. Yüksek DPI = daha keskin baskı. Web 72 DPI, baskı 300 DPI kullanır. DPI değiştirmek, piksel sayısını değiştirmeden fiziksel boyutu değiştirir." },
  { question: "Pikseli santimetreye nasıl çeviririm?", answer: "Pikselleri DPI'a bölerek inç elde edin, ardından 2,54 ile çarpın. Örnek: 900px ÷ 300 DPI × 2,54 = 7,62 cm. Dönüştürücümüz bunu herhangi bir DPI için anında yapar." },
  { question: "Web tasarımı için standart DPI nedir?", answer: "72 DPI web ekranları için geleneksel standarttır. Ancak modern yüksek DPI ekranlar (Retina) 144-300 DPI kullanır. Tasarımınızın farklı DPI ayarlarında nasıl ölçeklendiğini görmek için dönüştürücümüzü kullanın." },
  { question: "Baskı tasarımı için piksel dönüştürebilir miyim?", answer: "Evet! Baskı tipik olarak 300 DPI kullanır. Piksel boyutlarınızı girin ve DPI'ı 300'e ayarlayarak inç veya santimetre cinsinden tam baskı boyutunu görün. Broşürler, el ilanları ve posterler için mükemmeldir." },
  { question: "PPI ve DPI arasındaki fark nedir?", answer: "PPI (İnç Başına Piksel) ekranlar içindir, DPI (İnç Başına Nokta) baskı içindir. Genellikle birbirinin yerine kullanılırlar. Dönüştürücümüz her ikisi için de çalışır." },
  { question: "72 DPI ile 300 DPI arasındaki fark nedir?", answer: "DPI, bir inçe kaç piksel sığacağını belirler. 72 DPI ekranlar için geleneksel değerdir ve piksel başına daha büyük fiziksel boyut verir; 300 DPI ise baskıda keskin sonuç için kullanılır ve aynı piksel sayısını daha küçük bir alana sığdırır." },
  { question: "Santimetre dışında başka birimlerde de sonuç alabilir miyim?", answer: "Evet. Araç her dönüşümde inç, santimetre, milimetre, punto ve pika birimlerini birlikte gösterir, böylece tasarım ve baskı iş akışınıza uygun olanı seçebilirsiniz." },
];

export default function Client() {
  const [pixels, setPixels] = useState<string>("100");
  const [dpi, setDpi] = useState<string>("72");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);
  const handleConvert = () => {
    const px = parseFloat(pixels); const d = parseFloat(dpi);
    if (!px || px < 0 || !d || d < 1) return;
    setResults([convertPixel(px, d)]); setShow(true);
  };
  const presets = [[72, "Web (72)"], [96, "Windows (96)"], [144, "Retina (144)"], [300, "Baskı (300)"], [600, "Yüksek (600)"]];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("Piksel Dönüştürücü", "Pikselleri cm, inç, mm, punto ve pikaya dönüştürün — ücretsiz", "https://adwatak.cloud/tr/tools/pixel-converter", "tr", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "Ana Sayfa", url: "https://adwatak.cloud/tr" }, { name: "Dönüştürücüler", url: "https://adwatak.cloud/tr/tools" }, { name: "Piksel Dönüştürücü", url: "https://adwatak.cloud/tr/tools/pixel-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="tr" category="Dönüştürücüler" categorySlug="tools" toolName="Piksel Dönüştürücü" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🔲 Piksel Dönüştürücü</h1>
        <p className="text-gray-600 mb-6">Pikselleri fiziksel birimlere dönüştürün — cm, inç, mm, punto, pika</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Piksel</label><input type="number" value={pixels} onChange={(e) => setPixels(e.target.value)} min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">DPI</label><input type="number" value={dpi} onChange={(e) => setDpi(e.target.value)} min="1" max="2400" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" /></div>
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {presets.map(([val, label]) => (<button key={val} onClick={() => { setDpi(String(val)); }} className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${parseFloat(dpi) === val ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>{label}</button>))}
        </div>
        <button onClick={handleConvert} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">Dönüştür</button>
      </div>

      {show && results && (<div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">📏 Dönüşüm Sonuçları</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Piksel</div><div className="text-lg font-bold">{results[0].pixels}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">İnç</div><div className="text-lg font-bold">{results[0].inches.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Santimetre</div><div className="text-lg font-bold">{results[0].cm.toFixed(4)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Milimetre</div><div className="text-lg font-bold">{results[0].mm.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Punto</div><div className="text-lg font-bold">{results[0].points.toFixed(2)}</div></div>
          <div className="bg-gray-50 rounded-lg p-3 text-center"><div className="text-xs text-gray-500">Pika</div><div className="text-lg font-bold">{results[0].picas.toFixed(4)}</div></div>
        </div>
        <p className="text-xs text-gray-400 mt-2">{dpi} DPI: 1 inç = {dpi} piksel</p>
      </div>)}
      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
