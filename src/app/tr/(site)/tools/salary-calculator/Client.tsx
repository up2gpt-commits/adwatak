"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Maaş nasıl hesaplanır?",
    "answer": "Annual salary / pay periods = per-period pay. $60,000/year: biweekly ($2,307.69/check), semi-monthly ($2,500/check), monthly ($5,000/check). Hourly: hourly rate × hours worked. Overtime (1.5×) for hours over 40/week."
  },
  {
    "question": "Maaş mı saatlik ücret mi — hangisi daha iyi?",
    "answer": "Salary: stable income, paid time off, benefits, but no overtime pay. Hourly: overtime pay, flexible hours, but variable income and usually fewer benefits. Salary is better for stability. Hourly can earn more with overtime."
  },
  {
    "question": "Maaşımdan ne kadar vergi kesilir?",
    "answer": "Federal gelir vergisi (10-37% dilimler), FICA (7.65% = %6.2 Sosyal Güvenlik + %1.45 Medicare), eyalet gelir vergisi (eyalete göre 0-13.3%), yerel vergiler (bazı şehirler). Toplam: gelire ve konuma göre 15-40%."
  },
  {
    "question": "What is gross vs net pay?",
    "answer": "Brüt = kesintiler öncesi maaşınız. Net = hesabınıza yatan miktar. $75,000 maaş: brüt = $6,250/ay. Federal, FICA, eyalet, sağlık, 401(k) kesintileri sonrası: net ≈ $4,700-5,100/ay. ~%20-30 vergilere ve yan haklara gider."
  },
  {
    "question": "What deductions come from salary?",
    "answer": "Required: federal income tax, Social Security (6.2%), Medicare (1.45%), state/local tax. Optional: health insurance, 401(k) retirement, FSA/HSA, life insurance, union dues, wage garnishment. Your pay stub itemizes everything."
  },
  {
    "question": "How does 401(k) affect my paycheck?",
    "answer": "Vergi öncesi: vergilendirilebilir geliri azaltır. $75K maaş, %10 katkı ($7,500/yıl): vergilendirilebilir gelir $67,500'e düşer. Emeklilik için biriktirirken $1,650-$2,775 vergi tasarrufu yaparsınız. Birçok işveren katkınızı karşılar — bedava para."
  },
  {
    "question": "İşim için maaş aralığı nedir?",
    "answer": "Glassdoor, LinkedIn ve Bureau of Labor Statistics (BLS.gov) sitesini kontrol edin. Yazılım mühendisi: $80-200K. Kayıtlı hemşire: $60-120K. Öğretmen: $40-80K. Pazarlama müdürü: $60-130K. Konum, deneyim ve sektöre göre değişir."
  },
  {
    "question": "How to negotiate salary?",
    "answer": "Piyasa ücretini araştırın (3+ kaynak). Mevcut maaşınızın 10-20% üstünü talep edin. Bir aralık belirtin: 'Piyasa araştırmasına göre hedefim $85-95K.' İhtiyacınıza değil, kattığınız değere odaklanın. Her şey pazarlanabilir — temel maaş, prim, hisse, izin."
  },
  {
    "question": "İşverene toplam maliyet nedir?",
    "answer": "İşveren için toplam maliyetiniz: maaş + işveren FICA (7.65%) + sağlık sigortası ($500-1,500/ay) + 401(k) eşleşmesi (3-6%) + prim + diğer yan haklar. $75K maaşınız işverene fiilen $95-110K'a mal oluyor. Bu, ücret belirleyen freelancer'lar için önemli."
  },
  {
    "question": "Maaştan saatlik ücret nasıl hesaplanır?",
    "answer": "Annual salary / 2,080 (40h × 52 weeks). $60,000 / 2,080 = $28.85/hour. Freelancer rate: $28.85 × 2 (for overhead, taxes, benefits) = $57.70/hour. Adjust based on your specific costs and market rates."
  },
  {
    "question": "Yaşam maliyeti düzenlemesi (COLA) nedir?",
    "answer": "Enflasyona dayalı yıllık maaş artışı. 2023 COLA'si %8,7 (40 yılın en yüksek değeri). Tipik yıllık zam: %2-5. COLA almıyorsanız reel maaşınız düşüyor demektir. En azından enflasyon oranında zam isteyin."
  },
  {
    "question": "How do bonuses affect my salary?",
    "answer": "Bonuslar marjinal vergi oranınıza göre vergilendirilir (federal + eyalet toplamda %22-37 olabilir). $80K maaşa $10K bonus: vergilerden sonra yaklaşık $6.000-6.500. Bonusların garantili mi yoksa yönetim takdirine mi bağlı olduğunu sorun. Yıllık performans bonusları ortalama maaşın %5-15'idir."
  }
];const relatedTools = [  { title: "Kredi Hesaplama", icon: "💰", href: "/en/tools/loan-calculator" },  { title: "Bileşik Faiz", icon: "📈", href: "/en/tools/compound-interest" },  { title: "KDV Hesaplama", icon: "🏛️", href: "/en/tools/vat-calculator" },  { title: "Kar Marjı", icon: "📐", href: "/en/tools/profit-margin" },  { title: "EMI Hesaplama", icon: "🧮", href: "/en/tools/installment-calculator" },  { title: "Mortgage Hesaplama", icon: "🏠", href: "/en/tools/mortgage-calculator" },];const seoContent=[
  "Maaş Hesaplayıcımız yıllık maaş, aylık ücret, iki haftalık ücret, haftalık ücret ve saatlik ücret arasında dönüşüm yapar. Federal ve eyalet vergileri sonrası net tutarı da tahmin eder. İş tekliflerini karşılaştırmak, zam müzakeresi yapmak veya serbest meslek tarifesi belirlemek için kullanın.",
  "Example: $75,000 annual salary. Monthly: $6,250. Biweekly: $2,885. Weekly: $1,442. Hourly (40h/week): $36.06. After estimated taxes in Texas (no state income): ~$56,000 net. In California: ~$51,000 net. Location matters for take-home pay.",
  "2024 federal vergi dilimleri: %10 (0-11.600 $), %12 (11.601-47.150 $), %22 (47.151-100.525 $), %24 (100.526-191.950 $), üzeri %32+. Marjinal oranınız ikramiye ve zamlar için önemlidir. Efektif (ortalama) oranınızı tahmin etmek için hesaplayıcımızı kullanın.",
  "Yan haklar toplam kazancınıza %25-40 ekler. Sağlık sigortası (işveren maliyeti: $500-1,500/ay), 401(k) eşleşmesi (maaşın %3-6'si), ücretli izin (10-20 gün), hastalık izni, hayat sigortası, malullük sigortası. İşleri karşılaştırırken yan hakları da hesaba katın.",
  "İlgili: Maaşınıza göre alabileceğiniz evi görmek için Kredi Hesaplayıcımızı kullanın. Bileşik Faiz aracı emeklilik projeksiyonlarını gösterir. İşletme yürütüp kendinize maaş ödüyorsanız Kâr Marjı Hesaplayıcı size yardımcı olur.",
  "Maaşınız, finansal hayatınızın temeli. Hesabamızla gerçek saatlik değerinizi kavrayın, eyaletler arası net ücreti karşılaştırın ve bütçenizi planlayın. $5,000'lık bir zam, vergilerden sonra yalnızca $3,500 değerinde olabilir — ama 30 yılda %8 faizle $350K'ya çıkan yatırım."
];export default function Client() {  const [type, setType] = useState<"annual" | "hourly">("annual");  const [amount, setAmount] = useState("75000");  const [result, setResult] = useState<{ annual: number; monthly: number; biweekly: number; weekly: number; hourly: number } | null>(null);  const calculate = () => {    const a = parseFloat(amount);    if (a <= 0) return;    setResult(type === "annual" ? { annual: a, monthly: a / 12, biweekly: a / 26, weekly: a / 52, hourly: a / 2080 } : { annual: a * 2080, monthly: (a * 2080) / 12, biweekly: (a * 2080) / 26, weekly: a * 40, hourly: a });  };  const schemaName = "Maaş Hesaplayıcı";const schemaDesc = `Online Salary Calculator - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/salary-calculator";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Financial Calculators", url: "https://adwatak.cloud/tr/category/calculators" },  { name: "Maaş Hesaplama", url: "https://adwatak.cloud/tr/tools/salary-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Finansal Hesaplamalar" categorySlug="calculators" toolName="Maaş Hesaplayıcı" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">💵 Maaş Hesaplayıcı</h1>        <p className="text-sm text-gray-500 mb-6">Yıllık, aylık, haftalık ve saatlik maaş arasında dönüştürme yapın</p>        <div className="flex gap-2 mb-4">          <button onClick={() => { setType("annual"); setResult(null); }} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none ${type === "annual" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Yıllık Maaş</button>          <button onClick={() => { setType("hourly"); setResult(null); }} className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none ${type === "hourly" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-600"}`}>Saatlik Ücret</button>        </div>        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{type === "annual" ? "Yıllık Maaş ($)" : "Saatlik Ücret ($)"}</label>        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4" placeholder={type === "annual" ? "75000" : "36"} />        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Hesapla</button>      </div>      {result && (        <div className="grid grid-cols-3 gap-3 mb-6">          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200"><p className="text-xs text-blue-600 mb-1">Annual</p><p className="text-xl font-extrabold text-blue-900">${fmt(result.annual)}</p></div>          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200"><p className="text-xs text-green-600 mb-1">Monthly</p><p className="text-xl font-extrabold text-green-900">${fmt(result.monthly)}</p></div>          <div className="bg-yellow-50 rounded-xl p-5 text-center border border-yellow-300"><p className="text-xs text-yellow-700 mb-1">Biweekly</p><p className="text-xl font-extrabold text-yellow-900">${fmt(result.biweekly)}</p></div>          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200"><p className="text-xs text-red-600 mb-1">Weekly</p><p className="text-xl font-extrabold text-red-900">${fmt(result.weekly)}</p></div>          <div className="bg-purple-50 rounded-xl p-5 text-center border border-purple-300 col-span-2"><p className="text-xs text-purple-600 mb-1">Hourly</p><p className="text-xl font-extrabold text-purple-900">${fmt(result.hourly)}/hr</p></div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}