"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
function fmtCurrency(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

const PENSION_RATE = 0.05;
const UI_LOW_CAP = 16000;
const UI_LOW_FEE = 5;
const UI_HIGH_FEE = 10;

const faqs = [
  { question: "BAE maaşlarından hangi kesintiler yapılır?", answer: "Emirati vatandaşları için: Temel maaşın %5'i emeklilik katkısı (GPSSA). Emirati olmayanlar için: Maaştan zorunlu emeklilik kesintisi yok. İşsizlik Sigortası (ILOE) 2023'ten beri: 16.000 AED altı maaşlar için ayda 5 AED, 16.000 AED ve üzeri için ayda 10 AED. BAE'de kişisel gelir vergisi yoktur — maaşlar tamamen vergisizdir." },
  { question: "BAE'de net maaş nasıl hesaplanır?", answer: "Net maaş = Brüt maaş (Temel + Konut + Ulaşım) - Emeklilik katkısı (sadece Emirati) - İşsizlik Sigortası ücreti. Örnek: Emirati vatandaşı 20.000 AED temel + 10.000 AED konut + 2.000 AED ulaşım = 32.000 AED brüt. Emeklilik = 20.000 × %5 = 1.000 AED. Sigorta = 10 AED. Net = 32.000 - 1.000 - 10 = 30.990 AED." },
  { question: "BAE'de Emirati vatandaşları için emeklilik sistemi nasıl işler?", answer: "BAE emeklilik sistemi (GPSSA), Emirati çalışanların temel maaşlarının %5'ini katkı olarak yatırmasını gerektirir. İşverenler %12,5 (artı kıdem tazminatı için %2,5) öder. Sistem, 49 yaşından sonra (20+ yıl hizmetle) emeklilik maaşı, malullük yardımları ve bakmakla yükümlü olunan kişilere ölüm yardımı sağlar." },
  { question: "İşsizlik Sigortası BAE'de zorunlu mu?", answer: "Evet, BAE İşsizlik Sigortası (ILOE) Ocak 2023'ten beri tüm çalışanlar için zorunludur. Aylık katkı: 16.000 AED altı maaşlar için 5 AED, 16.000 AED ve üzeri için 10 AED. Ortalama aylık maaşın %60'ına kadar, talep başına 3 aya kadar mali tazminat sağlar." },
  { question: "BAE'de konut ve ulaşım yardımları vergiye tabi mi?", answer: "BAE'de maaşın hiçbir bileşeni vergiye tabi değildir — temel maaş, konut yardımı, ulaşım yardımı ve diğer tüm yan haklar tamamen vergisizdir. BAE sıfır gelir vergisi sistemiyle çalışır. Konut yardımı genellikle temel maaşın %20-40'ı arasında değişir." },
  { question: "BAE'de asgari ücret nedir?", answer: "BAE'de tüm sektörleri kapsayan federal bir asgari ücret yoktur. İnsan Kaynakları ve Emiratileştirme Bakanlığı (MOHRE) belirli kategoriler için asgari ücret eşikleri belirler. Özel sektörde maaşlar iş sözleşmesine göre belirlenir. Çalışma vizesi için asgari maaş eşiği genellikle 4.000-8.000 AED arasındadır." },
  { question: "BAE maaşları diğer Körfez ülkeleriyle nasıl karşılaştırılır?", answer: "BAE maaşları diğer GCC ülkeleriyle rekabetçidir. Suudi Arabistan'da vatandaşlar için GOSI (%9,75) ve Saned (%1) kesintileri varken, BAE'de Emirati vatandaşları için daha düşük emeklilik oranı (%5) ve sabit düşük sigorta ücreti vardır. Her iki ülkede de gelir vergisi yoktur. Dubai ve Abu Dabi'de yaşam maliyeti genellikle daha yüksektir." },
];

const relatedTools = [
  { title: "Suudi Maaş Hesaplama", icon: "🇸🇦", href: "/tr/tools/saudi-salary-calculator" },
  { title: "Net Maaş Hesaplama", icon: "💵", href: "/tr/tools/salary-calculator" },
  { title: "KDV Hesaplama", icon: "🏛️", href: "/tr/tools/vat-calculator" },
  { title: "Altın Hesaplama", icon: "🥇", href: "/tr/tools/gold-calculator" },
  { title: "Kredi Hesaplama", icon: "💰", href: "/tr/tools/loan-calculator" },
  { title: "Döviz Çevirici", icon: "💱", href: "/tr/tools/currency-converter" },
];

const seoContent = [
  "BAE Maaş Hesaplama aracı, Birleşik Arap Emirlikleri'ndeki net maaşınızı doğru bir şekilde hesaplamanıza yardımcı olur. Temel maaşınızı, konut yardımınızı ve ulaşım yardımınızı girerek zorunlu kesintiler sonrası net maaşınızı anında görün. Hesap makinesi hem Emirati vatandaşlarını hem de yabancı çalışanları farklı kesinti kurallarıyla destekler.",
  "BAE, dünyanın en cazip vergisiz maaş yapılarından birine sahiptir. Başlıca kesintiler: Emirati vatandaşları için temel maaşın %5'i oranında zorunlu emeklilik katkısı (GPSSA) ve tüm çalışanlar için aylık 5-10 AED İşsizlik Sigortası (ILOE). Emirati olmayanlar emeklilik katkısı ödemez. Yedi emirliğin tamamında sıfır kişisel gelir vergisi vardır.",
  "Kullanım: Aylık temel maaşınızı AED cinsinden girin, konut yardımınızı ve ulaşım yardımınızı ekleyin. Vatandaşlığınızı seçin — Emirati veya Emirati değil — ve Hesapla'ya tıklayın. Araç anında brüt maaş, emeklilik kesintisi, sigorta ücreti ve net maaşınızı gösterir. Tüm hesaplamalar tarayıcınızda yapılır, hiçbir veri sunucuya yüklenmez.",
  "Örnek: Emirati vatandaşı 25.000 AED temel + 8.000 AED konut + 1.500 AED ulaşım: Brüt = 34.500 AED. Emeklilik = 25.000 × %5 = 1.250 AED. Sigorta = 10 AED. Net = 34.500 - 1.250 - 10 = 33.240 AED. Emirati olmayan aynı maaşla: Net = 34.500 - 10 = 34.490 AED.",
  "Neden Adwatak'ın BAE Maaş Hesaplama aracını kullanmalısınız? Tamamen ücretsizdir ve kayıt gerektirmez. Araç %100 tarayıcınızda çalışır — maaş verileriniz cihazınızdan asla ayrılmaz. Dubai veya Abu Dabi'de iş tekliflerini değerlendirirken, aylık bütçe planlarken veya maaş artışlarının etkisini hesaplarken idealdir.",
];

export default function Client() {
  const [basic, setBasic] = useState("");
  const [housing, setHousing] = useState("");
  const [transport, setTransport] = useState("");
  const [isEmirati, setIsEmirati] = useState(true);
  const [result, setResult] = useState<null | { gross: number; pension: number; uiFee: number; net: number; isEmirati: boolean }>(null);

  const calculate = () => {
    const b = parseFloat(basic) || 0;
    const h = parseFloat(housing) || 0;
    const t = parseFloat(transport) || 0;
    if (b <= 0) return;
    const gross = b + h + t;
    const pension = isEmirati ? b * PENSION_RATE : 0;
    const uiFee = gross >= UI_LOW_CAP ? UI_HIGH_FEE : UI_LOW_FEE;
    const net = gross - pension - uiFee;
    setResult({ gross, pension, uiFee, net, isEmirati });
  };

  const schemaName = "BAE Maaş Hesaplama";
  const schemaDesc = "Ücretsiz BAE maaş hesaplama aracı — emeklilik ve işsizlik sigortası kesintileriyle net maaşınızı hesaplayın";
  const schemaCategory = "Finance";
  const schemaUrl = "https://adwatak.cloud/tr/tools/uae-salary-calculator";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "tr", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Ana Sayfa", url: "https://adwatak.cloud/tr" }, { name: "Finansal Hesaplamalar", url: "https://adwatak.cloud/tr/category/calculators" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("BAE Maaş Hesaplama nasıl kullanılır", "Ücretsiz çevrimiçi araç. Tarayıcınızda çalışır. Kayıt gerekmez.", [
      { name: "Maaş bilgilerinizi girin", text: "Temel maaş, konut yardımı ve ulaşım yardımınızı AED cinsinden doldurun" },
      { name: "Vatandaşlığınızı seçin", text: "Doğru kesinti kurallarını uygulamak için Emirati veya Emirati değil seçin" },
      { name: "Hesapla", text: "Brüt maaş, kesintiler ve net maaşınızı görmek için Hesapla'ya tıklayın" },
      { name: "Sonuçları inceleyin", text: "Emeklilik ve sigorta kesintilerinin detaylı dökümünü görün" },
    ], "bir dakikadan az", "tr")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Finansal Hesaplamalar" categorySlug="calculators" toolName="BAE Maaş Hesaplama" lang="tr" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">🇦🇪 BAE Maaş Hesaplama</h1>
      <p className="text-sm text-gray-500 mb-6">Emeklilik ve işsizlik sigortası kesintileri sonrası net maaşınızı hesaplayın — BAE</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Temel Maaş (AED)</label>
          <input type="number" value={basic} onChange={(e) => setBasic(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="20000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Konut Yardımı (AED)</label>
          <input type="number" value={housing} onChange={(e) => setHousing(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="8000" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Ulaşım Yardımı (AED)</label>
          <input type="number" value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white" placeholder="1500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vatandaşlık</label>
          <div className="flex gap-2">
            <button onClick={() => setIsEmirati(true)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🇦🇪 Emirati</button>
            <button onClick={() => setIsEmirati(false)} className={`flex-1 px-4 py-3 rounded-xl text-sm font-semibold cursor-pointer border-2 ${!isEmirati ? "bg-amber-600 text-white border-amber-600" : "bg-white text-gray-600 border-[#D4C5A9]"}`}>🌍 Emirati Değil</button>
          </div>
        </div>
      </div>
      <button onClick={calculate} className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors">💰 Net Maaşı Hesapla</button>
      {result && (
        <div className="mt-6 bg-white rounded-xl border border-[#D4C5A9] p-4 sm:p-6">
          <h2 className="text-lg font-bold mb-4">📊 Maaş Dökümü</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <p className="text-xs text-green-600 mb-1">Brüt Maaş</p>
              <p className="text-xl font-extrabold text-green-900" dir="ltr">AED {fmtCurrency(result.gross)}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 text-center border border-blue-200">
              <p className="text-xs text-blue-600 mb-1">Net Maaş (Elden)</p>
              <p className="text-xl font-extrabold text-blue-900" dir="ltr">AED {fmtCurrency(result.net)}</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Emeklilik Katkısı (%5):</span>
              <span className={`font-semibold ${result.isEmirati ? "text-red-600" : "text-green-600"}`} dir="ltr">
                {result.isEmirati ? `- AED ${fmtCurrency(result.pension)}` : "AED 0 (muaf)"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">İşsizlik Sigortası:</span>
              <span className="font-semibold text-red-600" dir="ltr">- AED {fmtCurrency(result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-gray-200 pt-2">
              <span>Toplam Kesintiler:</span>
              <span className="text-red-600" dir="ltr">AED {fmtCurrency(result.pension + result.uiFee)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>Net Oranı:</span>
              <span>{result.gross > 0 ? ((result.net / result.gross) * 100).toFixed(1) : "0.0"}%</span>
            </div>
          </div>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4 text-center">Tüm hesaplamalar tahminidir. Emirati emeklilik: temel maaşın %5'i (GPSSA). Sigorta ücreti: ayda 5 AED (16.000 AED altı) veya 10 AED (16.000 AED+). BAE'de gelir vergisi yoktur.</p>
    </div>
    <SEOContent content={seoContent} lang="tr" />
    <FAQSection faqs={faqs} lang="tr" />
    <RelatedTools tools={relatedTools} lang="tr" />
    <ShareButtons url="https://adwatak.cloud/tr/tools/uae-salary-calculator" title="BAE Maaş Hesaplama" />
  </>);
}
