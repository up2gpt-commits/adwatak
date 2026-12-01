"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "İntihal Denetleyici nedir?",
    "answer": "Kopyalanmış veya düzgün atıf verilmemiş metinleri tespit eden ücretsiz bir araç. Yapay zeka ile metin özgünlüğünü analiz eder, olası intihal durumlarını belirler ve iyileştirme önerileri sunar. Yazarlar, öğrenciler ve akademik çevreler için vazgeçilmezdir."
  },
  {
    "question": "İntihal tespiti ne kadar doğrudur?",
    "answer": "Yüksek doğruluk. Yapay zeka, tekrarlayan kalıpları, alışılmadık ifadeleri ve özgün olmayan yapıları tespit eder. Ancak hiçbir araç %100 doğru değildir — birincil referans olarak kullanın."
  },
  {
    "question": "Arapça ve İngilizce destekleniyor mu?",
    "answer": "Yes, fluently. Analyzes Arabic, English, and mixed-language texts with equal accuracy."
  },
  {
    "question": "Ne uzunlukta metin gerekir?",
    "answer": "En az 50 karakter. Daha uzun metinler daha doğru sonuçlar verir. Optimum doğruluk için 200-2000 kelime idealdir."
  },
  {
    "question": "Is my data safe?",
    "answer": "%100 gizlilik. Metin yalnızca analiz için gönderilir ve asla saklanmaz. Analiz edilen içeriklerin veri tabanını tutmuyoruz."
  },
  {
    "question": "Özgünlük Puanı nedir?",
    "answer": "A percentage reflecting content authenticity. 90-100% = highly original. 70-89% = good. Below 70% = needs review and proper citation."
  },
  {
    "question": "Akademik araştırmalar için uygun mu?",
    "answer": "Evet, öğrenciler ve araştırmacılar için idealdir. Sunumdan önce çalışmalarınızın özgünlüğünü doğrulayın. Uygun atıf araçlarıyla birlikte kullanımını öneririz."
  },
  {
    "question": "Sonuçlar nasıl kullanılır?",
    "answer": "Metninizi geliştirmek için önerilere odaklanın. İşaretlenen bölümleri yeniden yazın. Eksik alıntıları ekleyin. Yazı kalitenizi artırmak için düzenli olarak kullanın."
  },
  {
    "question": "Can translated content be detected?",
    "answer": "Kaynak gösterilmeden yapılan çeviri dolaylı intihal sayılır. Araç, bilinen kaynak kalıplarından yapılan kelime kelime çevirileri tespit eder."
  },
  {
    "question": "Tamamen ücretsiz mi?",
    "answer": "Evet, %100 ücretsiz. Kayıt yok, kullanım sınırı yok, ücretli plan yok. Sadece yapıştırın ve kontrol edin."
  },
  {
    "question": "Hangi tür intihalleri tespit eder?",
    "answer": "Direct copying, paraphrased uncredited content, mosaic plagiarism, self-plagiarism, and improperly cited translations."
  },
  {
    "question": "How can I avoid plagiarism?",
    "answer": "Kendi cümlelerinizle yeniden ifade edin, doğrudan alıntılarda tırnak işaretleri kullanın, tüm kaynaklara atıf yapın ve yayınlamadan önce bu aracı doğrulama amacıyla kullanın."
  }
];const relatedTools = [  { title: "AI İçerik Dedektörü", icon: "🤖", href: "/en/tools/ai-content-detector" },  { title: "Paraphrazlama Aracı", icon: "✏️", href: "/en/tools/paraphrasing-tool" },  { title: "Dilbilgisi Denetleyicisi", icon: "📝", href: "/en/tools/grammar-checker" },  { title: "Kelime Sayacı", icon: "📊", href: "/en/tools/word-counter" },  { title: "Metin Karşılaştırma", icon: "⚖️", href: "/en/tools/text-compare" },  { title: "Metin Temizleyici", icon: "🧹", href: "/en/tools/text-cleaner" },];const seoContent=[
  "Ücretsiz İntihal Kontrolü — kopya içeriği tespit edin ve metin özgünlüğünü değerlendirin. Metni yapıştırın ve kontrol edin; intihal yüzdesi, özgünlük puanı, alıntı sorunları ve iyileştirme önerileri dahil anında analiz alın.",
  "Öğrenciler, araştırmacılar, yazarlar ve içerik üreticiler için vazgeçilmezdir. Yayınlamadan önce içeriğin özgünlüğünü doğrulayın. İtibarınızı koruyun ve telif hakkı sorunlarından kaçının.",
  "AI-powered analysis detects direct copying, paraphrased uncredited content, and citation problems. Results include actionable suggestions for improvement.",
  "Araç, Arapça, İngilizce ve karma dilli metinleri destekler. Analiz hem hızlı hem de doğru. Yazarlık iş akışınızın bir parçası olarak kullanın.",
  "İpucu: Önemli bir içerik yayınlamadan önce bu aracı kullanın. Önerileri dikkatlice inceleyin. Kaynaklarınızı her zaman uygun şekilde gösterin."
];export default function Client() {  const [text, setText] = useState("");  const [result, setResult] = useState<any>(null);  const [loading, setLoading] = useState(false);  const [error, setError] = useState("");  const check = async () => {    if (text.trim().length < 50) { setError("Please enter at least 50 characters"); return; }    setError(""); setLoading(true); setResult(null);    try {      const res = await fetch("/api/plagiarism-checker", {        method: "POST", headers: { "Content-Type": "application/json" },        body: JSON.stringify({ text: text.trim(), lang: "tr" }),      });      if (!res.ok) throw new Error((await res.json()).error || "Analysis failed");      setResult(await res.json());    } catch (e: any) { setError(e.message || "Error occurred."); } finally { setLoading(false); }  };  const gc = (s: number) => s < 30 ? "text-green-600" : s < 60 ? "text-yellow-600" : "text-red-600";  const gb = (s: number) => s < 30 ? "bg-green-50 border-green-200" : s < 60 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200";  const ge = (s: number) => s < 30 ? "✅" : s < 60 ? "⚠️" : "🚫";  return (    <div className="max-w-[760px] mx-auto">      <StructuredData data={toolSchema("İntihal Denetleyicisi", "Check text originality and detect plagiarized content", "https://adwatak.cloud/tr/tools/plagiarism-checker", "tr", "Text Analysis")} />      <StructuredData data={faqSchema(faqs)} />      <StructuredData data={breadcrumbSchema([{name:"Home",url:"https://adwatak.cloud/en"},{name:"Metin Araçları",url:"https://adwatak.cloud/tr/category/text"},{name:"İntihal Denetleyicisi",url:"https://adwatak.cloud/tr/tools/plagiarism-checker"}])} />{/* GEO: HowTo — adim adim kullanim */}
      <StructuredData data={howToSchema("Bu aracı nasıl kullanırım", "Tarayıcınızda çalışan ücretsiz araç. Kayıt gerektirmez.", [{name:"Aracı açın",text:"Adwatak sitesinde bu araç sayfasına gidin"},{name:"Verilerinizi girin",text:"Gerekli alanları doldurun"},{name:"Sonuç alın",text:"Hesapla veya oluştur butonuna tıklayın"},{name:"Kullanın veya paylaşın",text:"Sonucu kopyalayın, indirin veya paylaşın"}],"bir dakikadan az","tr")} />
      {/* GEO: Speakable — AI/ses motorlari */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb lang="tr" category="Metin Araçları" categorySlug="text" toolName="İntihal Denetleyici" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🚫 İntihal Denetleyici</h1>        <p className="text-sm text-gray-500 mb-6">Detect copied content and assess text originality</p>        <textarea value={text} onChange={(e) => setText(e.target.value)}          className="w-full h-[200px] p-4 border-2 border-gray-200 rounded-xl text-base outline-none font-inherit resize-y"          placeholder="İntihal kontrolü için metninizi buraya yapıştırın..." />        <button onClick={check} disabled={loading}          className="mt-4 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-xl transition-all">          {loading ? "Checking..." : "🔍 Check"}        </button>        {error && <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>}        {result && (          <>            <div className={`mt-6 p-6 rounded-xl border ${gb(result.score)}`}>              <div className="text-center mb-4">                <span className="text-5xl">{ge(result.score)}</span>                <p className={`text-5xl font-extrabold mt-2 ${gc(result.score)}`}>{result.score}%</p>              </div>              <div className="w-full bg-gray-200 rounded-full h-3 mt-4">                <div className={`h-3 rounded-full transition-all ${result.score < 30 ? "bg-green-500" : result.score < 60 ? "bg-yellow-500" : "bg-red-500"}`} style={{width:`${result.score}%`}} />              </div>            </div>            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">              <div className="p-4 bg-white rounded-xl border border-gray-200">                <p className="text-xs text-gray-500 mb-1">Originality Score</p>                <p className={`text-2xl font-extrabold ${gc(100 - result.score)}`}>{result.originalScore ?? 100 - result.score}%</p>              </div>              {result.citationIssues?.length > 0 && (                <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-200">                  <p className="text-xs font-bold text-yellow-800 mb-2">Citation Issues</p>                  {result.citationIssues.map((i: string, idx: number) => <p key={idx} className="text-xs text-yellow-700">• {i}</p>)}                </div>              )}            </div>            <p className="mt-4 text-sm text-gray-700 leading-relaxed">{result.explanation}</p>            {result.suggestions?.length > 0 && (              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">                <h3 className="text-sm font-bold text-blue-800 mb-2">💡 Suggestions</h3>                <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">                  {result.suggestions.map((s: string, i: number) => <li key={i}>{s}</li>)}                </ol>              </div>            )}          </>        )}      </div>      <SEOContent content={seoContent} lang="tr" />      <FAQSection faqs={faqs} lang="tr" />      <RelatedTools tools={relatedTools} lang="tr" />      <ShareButtons lang="tr" />    </div>  );}