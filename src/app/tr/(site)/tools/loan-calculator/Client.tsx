"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";function fmt(n: number) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }const faqs = [
  {
    "question": "Bireysel kredi nedir?",
    "answer": "Bireysel kredi, bankadan alınan tek seferlik tutarın 1-7 yıl boyunca sabit aylık taksitlerle geri ödenmesidir. Teminat gerektirmez. Faiz oranları %6 ile %36 APR arasında değişir. 5 yıl boyunca %10 faizle $10,000 borçlanma = 60 adet $212 taksit, toplamda $12,748."
  },
  {
    "question": "Kredi verenler neye bakar?",
    "answer": "Credit score (700+ ideal), debt-to-income ratio (below 36%), employment stability (2+ years helps). Documentation: ID, pay stubs, bank statements, W-2s. Pre-approval checks your rate without a hard credit pull."
  },
  {
    "question": "How do I compare loan offers?",
    "answer": "APR (tüm ücretleri kapsar), toplam ödeme tutarı ve aylık ödemeyi bütçenizle karşılaştırın. Tahsis ücretlerine (%1-8) dikkat edin. %10 APR, %5 tahsis ücretiyle $10,000 = $9,500 alırsınız ancak faiz $10,000 üzerinden hesaplanır."
  },
  {
    "question": "Can I pay off early?",
    "answer": "Bireysel kredilerin çoğu cezai işlem olmadan erken ödemeye izin verir. %12 faizle $15,000'lık krediyi 2 yıl erken ödemek yaklaşık $1,800 tasarruf sağlar. Stratejiler: taksit tutarını yuvarlayın veya iki haftada bir ödeme yapın (yılda 13 kez, 12 yerine)."
  },
  {
    "question": "What affects my interest rate?",
    "answer": "Credit score (biggest factor), income, loan amount, loan term, and debt-to-income ratio. A 720+ score gets you 7-10% APR. Below 630, you might see 25-36% APR. Improve your score before applying."
  },
  {
    "question": "Secured vs unsecured personal loan?",
    "answer": "Teminatlı krediler için teminat (araç, tasarruf) gerekir — faiz oranları daha düşük (5-10%). Teminatsız krediler teminat gerektirmez — faiz oranları daha yüksek (7-36%). Teminatınız varsa teminatlı kredi daha ucuza mal olur. Teminatlı kredide ödemelerini yapamazsanız teminat elinizden çıkar."
  },
  {
    "question": "Kredi ne kadar sürede elinize ulaşır?",
    "answer": "Çevrimiçi kredi kuruluşları: onay sonrası 1-3 iş günü. Bankalar: 3-7 gün. Kredi birlikleri: 2-5 gün. Bazı kuruluşlar mevcut müşterilere aynı gün ödeme yapıyor. Süreci hızlandırmak için başvurudan önce ön değerlendirme yaptırın."
  },
  {
    "question": "What happens if I miss a payment?",
    "answer": "Gecikme cezası (genellikle $15-30). 30 gün sonrası kredi bilgi şirketlerine bildirilir — puanınız 60-110 puan düşer. 90 gün sonrası dosya tahsilat birimine devredilir. Bunu önlemek için otomatik ödeme talimatı verin."
  },
  {
    "question": "Kötü kredi siciliyle kredi alabilir miyim?",
    "answer": "Evet, ancak faiz oranları yüksek (20-36% APR). Seçenekler: teminatlı krediler, kredi birliği kredileri veya kefil. Mümkünse önce puanınızı yükseltin — 50 puan bile faizde binlerce lira tasarruf sağlayabilir."
  },
  {
    "question": "APR ile faiz oranı arasındaki fark nedir?",
    "answer": "Faiz oranı, borçlanma maliyetidir. APR, faiz + ücretleri (dosya masrafı, işlem ücreti) içerir. APR her zaman daha yüksektir. Kanunen kredi verenler APR'i açıklamakla yükümlüdür. Her zaman APR'i karşılaştırın, yalnızca faiz oranını değil."
  },
  {
    "question": "Ne kadar borç alabilirim?",
    "answer": "Kredi verenlerin çoğu $1,000-$50,000 arası tutar sunar. Maksimum tutar; gelir, kredi notu ve DTI oranına göre belirlenir. Genel kural: aylık ödeme, brüt aylık gelirin %10'unu aşmamalıdır. Senaryoları test etmek için hesaplayıcımızı kullanın."
  },
  {
    "question": "Bireysel kredi alternatifleri nelerdir?",
    "answer": "Balance transfer credit card (0% intro APR), home equity line of credit (HELOC, lower rates), 401(k) loan (borrow from yourself), peer-to-peer lending (LendingClub, Prosper), or borrowing from family."
  }
];const relatedTools = [  { title: "Mortgage Hesaplama", icon: "🏠", href: "/en/tools/mortgage-calculator" },  { title: "EMI Hesaplama", icon: "🧮", href: "/en/tools/installment-calculator" },  { title: "Taksit Hesaplama", icon: "📊", href: "/en/tools/installment-calculator" },  { title: "Bileşik Faiz", icon: "📈", href: "/en/tools/compound-interest" },  { title: "Maaş Hesaplama", icon: "💵", href: "/en/tools/salary-calculator" },  { title: "KDV Hesaplama", icon: "🏛️", href: "/en/tools/vat-calculator" },];const seoContent=[
  "Kişisel kredi hesaplama aracı, borçlanmanın gerçek maliyetini gösterir — yalnızca aylık ödemenizi değil, tüm vade boyunca ödeyeceğiniz toplam faiz miktarını da. Çoğu kişi yalnızca aylık ödemeye göre seçim yapar; bu da kredi kuruluşlarının tam olarak istediği düşünme biçimidir. Hesaplama aracımız tablonun tamamını ortaya koyar.",
  "Nasıl çalışır: Kredi tutarını (tipik olarak $5,000-$50,000), yıllık faiz oranını (önceden onay tekliflerinizi kontrol edin) ve kredi vadelerinin uzunluğunu (1-7 yıl) girin. Hesaplama aracı aylık ödemenizi, toplam geri ödeme miktarını ve toplam faiz maliyetini anında gösterir.",
  "Example: $15,000 loan at 10% APR over 5 years. Monthly payment = $319. Total paid = $19,140. Total interest = $4,140. Same loan over 3 years: $484/month, total = $17,421, interest = $2,421. You save $1,719 by choosing 3 years instead of 5.",
  "Kredi skorunuz doğrudan faiz oranınızı etkiler. 760+ skor 7% YİBO ($15K/5 yıl = $297/ay, $2,820 faiz) getirirken, 640 skor 18% YİBO ($15K/5 yıl = $381/ay, $7,860 faiz) getirebilir. Fark: Yalnızca kredi skorundan kaynaklanan $5,040 ekstra faiz.",
  "Gizli ücretlere dikkat edin: tahsis ücretleri (başlangıçta kesilen %1-8), erken ödeme cezaları (nadir olsa da kontrol edin), gecikme ücretleri ($15-30). Hesaplayıcımız temel kredi matematiğine odaklanır. Gerçek maliyetinizi görmek için tahmini ücretleri manuel olarak ekleyin.",
  "İç bağlantı: Borç birleştirme yapıyorsanız Loan Calculator'ı Mortgage Calculator ile birlikte kullanın. Alternatif ödeme yapıları için EMI Calculator ile karşılaştırın. Aynı parayı yatırıma yönlendirseydiniz nasıl büyüyeceğini görmek için Compound Interest aracını yer imi olarak ekleyin."
];export default function Client() {  const [amount, setAmount] = useState("");  const [rate, setRate] = useState("");  const [years, setYears] = useState("");  const [result, setResult] = useState<{ monthly: number; total: number; interest: number } | null>(null);  const calculate = () => {    const p = parseFloat(amount);    const r = parseFloat(rate) / 100 / 12;    const n = parseFloat(years) * 12;    if (p <= 0 || r <= 0 || n <= 0) return;    const monthly = p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);    setResult({ monthly, total: monthly * n, interest: monthly * n - p });  };  const schemaName = "Kredi Hesaplayıcı";const schemaDesc = `Online Loan Calculator - free tool`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/tr/tools/loan-calculator";const breadcrumbItems = [  { name: "Home", url: "https://adwatak.cloud/tr" },  { name: "Financial Calculators", url: "https://adwatak.cloud/tr/category/calculators" },  { name: "Kredi Hesaplama", url: "https://adwatak.cloud/tr/tools/loan-calculator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'tr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Finansal Hesaplamalar" categorySlug="calculators" toolName="Kredi Hesaplayıcı" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">💰 Kredi Hesaplayıcı</h1>        <p className="text-sm text-gray-500 mb-6">Hesapla monthly payments and total interest for any personal loan</p>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Kredi Tutarı ($)</label>          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="15,000" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Yıllık Faiz Oranı (%)</label>          <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} step="0.1" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="10" />        </div>        <div className="mb-4">          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Kredi Vadesi (Yıl)</label>          <input type="number" value={years} onChange={(e) => setYears(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="5" />        </div>        <button onClick={calculate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Hesapla</button>      </div>      {result && (        <div className="grid grid-cols-3 gap-3 mb-6">          <div className="bg-blue-50 rounded-xl p-5 text-center border border-blue-200">            <p className="text-xs text-blue-600 mb-1">Monthly Payment</p>            <p className="text-xl font-extrabold text-blue-900">${fmt(result.monthly)}</p>          </div>          <div className="bg-green-50 rounded-xl p-5 text-center border border-green-200">            <p className="text-xs text-green-600 mb-1">Total Paid</p>            <p className="text-xl font-extrabold text-green-900">${fmt(result.total)}</p>          </div>          <div className="bg-red-50 rounded-xl p-5 text-center border border-red-200">            <p className="text-xs text-red-600 mb-1">Total Interest</p>            <p className="text-xl font-extrabold text-red-900">${fmt(result.interest)}</p>          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="tr" />    </div>  );}