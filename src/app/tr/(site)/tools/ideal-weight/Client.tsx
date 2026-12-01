"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import FAQSection from "../../../../components/FAQSection";
import SEOContent from "../../../../components/SEOContent";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";

type Gender = "male" | "female";
type Frame = "small" | "medium" | "large";

interface Result { formula: string; weight: number; range: string; }

function calculateIdealWeight(height: number, gender: Gender, frame: Frame, age: number): Result[] {
  const h = height; const base = h - 152.4;
  let devine: number; let robinson: number; let miller: number; let hamwi: number;
  if (gender === "male") { devine = 50 + 2.3 * base / 2.54; robinson = 52 + 1.9 * base / 2.54; miller = 56.2 + 1.41 * base / 2.54; hamwi = 48 + 2.7 * base / 2.54; }
  else { devine = 45.5 + 2.3 * base / 2.54; robinson = 49 + 1.7 * base / 2.54; miller = 53.1 + 1.36 * base / 2.54; hamwi = 45.5 + 2.2 * base / 2.54; }
  hamwi *= { small: 0.9, medium: 1.0, large: 1.1 }[frame];
  const ageAdj = age > 50 ? 1.02 : age > 30 ? 1.0 : 0.98;
  [devine, robinson, miller, hamwi] = [devine, robinson, miller, hamwi].map(v => v * ageAdj);
  return [
    { formula: "Devine (1974)", weight: Math.round(devine * 10) / 10, range: `${Math.round(devine * 0.9 * 10) / 10} - ${Math.round(devine * 1.1 * 10) / 10}` },
    { formula: "Robinson (1983)", weight: Math.round(robinson * 10) / 10, range: `${Math.round(robinson * 0.9 * 10) / 10} - ${Math.round(robinson * 1.1 * 10) / 10}` },
    { formula: "Miller (1983)", weight: Math.round(miller * 10) / 10, range: `${Math.round(miller * 0.9 * 10) / 10} - ${Math.round(miller * 1.1 * 10) / 10}` },
    { formula: "Hamwi (1964)", weight: Math.round(hamwi * 10) / 10, range: `${Math.round(hamwi * 0.9 * 10) / 10} - ${Math.round(hamwi * 1.1 * 10) / 10}` },
  ];
}

const seoContent = [
  "İdeal Kilo Hesaplayıcımız, cinsiyet, boy, yaş ve vücut yapısına göre sağlıklı kilo aralığınızı tahmin etmek için Devine, Robinson, Miller ve Hamwi olmak üzere dört güvenilir tıbbi formül kullanır.",
  "Bilgilerinizi girin: erkek veya kadın seçin, boyunuzu cm cinsinden girin, yaşınızı belirtin ve vücut yapınızı seçin (küçük, orta, büyük). Dört yöntem için anında sonuç alın.",
  "Devine formülü (1974) tıbbi ortamlarda ilaç dozlaması için yaygındır. Robinson (1983) ve Miller (1983) rafine hesaplamalar sunar. Hamwi (1964) vücut yapısını dikkate alarak kişiselleştirilmiş tahmin yapar.",
  "İdeal kilonuzu bilmek, gerçekçi fitness hedefleri belirlemenize, sağlık risklerini izlemenize ve dengeli bir yaşam tarzı sürdürmenize yardımcı olur. Bu bir rehberdir — mutlak bir hedef değil.",
  "Ücretsiz hesaplayıcımızı kullanarak sonuçları karşılaştırın. İdeal kilo kişiden kişiye değişir; kapsamlı bir sağlık değerlendirmesi için bir sağlık uzmanına danışın.",
  "Araç nasıl çalışır: Cinsiyet, boy (cm), yaş ve vücut yapısı bilgileriniz tarayıcınızda dört ayrı formüle uygulanır ve her formülün önerdiği ideal kilo ayrı ayrı gösterilir. Hiçbir veri sunucuya gönderilmez; sonuç anında hesaplanır.",
  "Ne zaman kullanılır: Fitness hedefi belirlerken, kilo alma veya verme sürecinde makul bir aralık görmek için ve beslenme ya da spor programına başlamadan önce kendinize bir referans noktası oluşturmak için kullanılır.",
  "Girdiler ve çıktılar: Girdi olarak cinsiyet, santimetre cinsinden boy, yaş ve kemik yapısı seçilir. Çıktı, kilogram cinsinden dört farklı ideal kilo değeri ve bunların oluşturduğu sağlıklı aralıktır.",
  "İpucu: Dört formülün verdiği değerlerin tek tek ortalamasını değil, oluşturduğu aralığı dikkate alın. Boyunuz 150 cm'nin altında veya 200 cm'nin üzerindeyse formüller ortalama boy için tasarlandığından sonuçlar daha az güvenilirdir; böyle durumlarda uzman görüşü almak daha doğru olur.",
  "Doğruluk sınırları: Bu formüller ortalama yetişkin popülasyonlarından türetilmiştir; kas kütlesi yüksek sporcular, hamileler, 18 yaşından küçükler ve çok kısa ya da çok uzun boylular için sonuçlar yanıltıcı olabilir. Sonuç tıbbi bir teşhis değil, genel bir kılavuzdur.",
];

const faqs = [
  { question: "İdeal vücut ağırlığı nedir?", answer: "İdeal vücut ağırlığı, boy, cinsiyet ve vücut yapısına göre sağlık için en uygun kabul edilen tahmini kilo aralığıdır. Kesin bir hedef değil, genel bir kılavuzdur." },
  { question: "Hangi formül en doğrudur?", answer: "Tek bir formül evrensel olarak en doğru değildir. Devine klinik ortamlarda yaygındır. Hamwi vücut yapısını ayarlar. Hesaplayıcımız dördünü de gösterir." },
  { question: "Vücut yapısı ideal kiloyu nasıl etkiler?", answer: "Vücut yapısı kemik yapısını yansıtır. Küçük yapılılar daha hafif, büyük yapılılar daha ağırdır. Hamwi formülü seçilen yapıya göre ±%10 ayar yapar." },
  { question: "Çocuklar veya sporcular için kullanabilir miyim?", answer: "Bu araç 18+ yetişkinler içindir. Yüksek kas kütlesine sahip sporcular yanıltıcı sonuçlar alabilir. Çocuklar için büyüme persentil tabloları kullanılmalıdır." },
  { question: "Sonuçlar neden formüller arasında farklılık gösteriyor?", answer: "Her formül farklı popülasyon çalışmalarından türetilmiştir. Farklılıklar normaldir — dört formülün aralığı, sağlıklı kilo hakkında daha geniş bir perspektif sağlar." },
  { question: "İdeal kilo ile vücut kitle indeksi (BMI) arasındaki fark nedir?", answer: "İdeal kilo formülleri boy ve cinsiyete göre tek bir aralık önerir. BMI ise kilonuzu boyunuzun karesine bölerek geniş bir sağlık kategorisi verir. İkisi farklı soruları yanıtlar ve birlikte değerlendirildiklerinde daha anlamlı olur." },
  { question: "Sonuca göre diyet veya spor programına başlayabilir miyim?", answer: "Hayır, tek başına bu sonuç yeterli değildir. Yaşam tarzı, kas oranı ve sağlık geçmişi de önemlidir. Ciddi bir kilo hedefi için önce bir doktora veya diyetisyene danışmanız önerilir." },
];

export default function Client() {
  const [gender, setGender] = useState<Gender>("male");
  const [height, setHeight] = useState<string>("175");
  const [age, setAge] = useState<string>("30");
  const [frame, setFrame] = useState<Frame>("medium");
  const [results, setResults] = useState<Result[] | null>(null);
  const [show, setShow] = useState(false);

  const handleCalc = () => {
    const h = parseFloat(height); const a = parseInt(age) || 30;
    if (!h || h < 100 || h > 250) return;
    setResults(calculateIdealWeight(h, gender, frame, a)); setShow(true);
  };

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("İdeal Kilo Hesaplayıcı", "Devine, Robinson, Miller ve Hamwi formülleri ile ideal kilonuzu hesaplayın — ücretsiz", "https://adwatak.cloud/tr/tools/ideal-weight", "tr", "Health")} />
      <StructuredData data={breadcrumbSchema([{ name: "Ana Sayfa", url: "https://adwatak.cloud/tr" }, { name: "Sağlık Araçları", url: "https://adwatak.cloud/tr/tools" }, { name: "İdeal Kilo Hesaplayıcı", url: "https://adwatak.cloud/tr/tools/ideal-weight" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="tr" category="Finansal Hesaplamalar" categorySlug="tools" toolName="İdeal Kilo Hesaplayıcı" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">⚖️ İdeal Kilo Hesaplayıcı</h1>
        <p className="text-gray-600 mb-6">4 güvenilir formül ile ideal kilonuzu hesaplayın</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cinsiyet</label>
            <div className="flex gap-2">
              <button onClick={() => setGender("male")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "male" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👨 Erkek</button>
              <button onClick={() => setGender("female")} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${gender === "female" ? "bg-pink-500 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>👩 Kadın</button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Vücut Yapısı</label>
            <div className="flex gap-2">
              {([["small", "Küçük"], ["medium", "Orta"], ["large", "Büyük"]] as [Frame, string][]).map(([f, label]) => (
                <button key={f} onClick={() => setFrame(f)} className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${frame === f ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}>{label}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Boy (cm)</label>
            <input type="number" value={height} onChange={(e) => setHeight(e.target.value)} min="100" max="250" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Yaş</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} min="18" max="120" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>
        </div>

        <button onClick={handleCalc} className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-xl transition-colors">İdeal Kiloyu Hesapla</button>
      </div>

      {show && results && (
        <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📊 Sonuçlar</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-2 font-medium text-gray-600">Formül</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">İdeal Kilo (kg)</th>
                  <th className="text-right py-3 px-2 font-medium text-gray-600">Sağlıklı Aralık (kg)</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 px-2 font-medium">{r.formula}</td>
                    <td className="py-3 px-2 text-right font-bold text-blue-600">{r.weight}</td>
                    <td className="py-3 px-2 text-right text-gray-600">{r.range}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-400 mt-4">* Sonuçlar tahminidir. Tıbbi tavsiye için bir sağlık uzmanına danışın.</p>
        </div>
      )}
      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}
