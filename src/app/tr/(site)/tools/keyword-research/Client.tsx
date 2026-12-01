"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";

const T: Record<string, string> = {
  inputLabel: "Anahtar kelime veya konu",
  inputPlaceholder: "örn: emlak pazarlama, konut kredisi...",
  searchBtn: "🔍 Ara",
  searching: "⏳ Analiz ediliyor...",
  results: "Anahtar Kelime Sonuçları",
  keyword: "Anahtar Kelime",
  volume: "Aylık Hacim",
  competition: "Rekabet",
  contentType: "İçerik Türü",
  low: "Düşük",
  medium: "Orta",
  high: "Yüksek",
  analysis: "Hızlı Analiz",
  totalKeywords: "Toplam Kelime",
  avgDifficulty: "Ort. Zorluk",
  easyWins: "Kolay Kazançlar",
  topRec: "En İyi Tavsiye",
  summary: "Özet",
  share: "Paylaş",
  title: "Anahtar Kelime Araştırma Aracı",
  subtitle: "SEO'nuzu geliştirmek için doğru anahtar kelimeleri bulun",
  noResults: "Anahtar kelime oluşturulamadı. Farklı bir terim deneyin.",
  error: "Bir hata oluştu. Lütfen tekrar deneyin.",
  difficulty: "Zorluk",
};

const seoContent = [
  "SEO stratejiniz için anahtar kelimeleri ücretsiz yapay zeka destekli anahtar kelime araştırma aracımızla araştırın. Bir başlangıç anahtar kelimesi girin ve aylık arama hacmi, rekabet düzeyi ve zorluk puanlarıyla birlikte yüzlerce ilgili anahtar kelime önerisi alın.",
  "İçerik üreticileri, blog yazarları ve SEO profesyonelleri için mükemmel. Daha hızlı sıralanmak için düşük rekabetli anahtar kelimeleri (kolay kazançlar) bulun, uzun kuyruklu anahtar kelime fırsatlarını keşfedin ve gerçek verilere dayalı içerik takviminizi planlayın.",
  "Her anahtar kelime sonucu şunları gösterir: Aylık arama hacmi (bu terimi kaç kişi arıyor), Rekabet düzeyi (düşük/orta/yüksek), Zorluk puanı (0-100) ve Önerilen içerik türü. En iyi fırsatları hızlıca belirlemek için analiz panelini kullanın.",
  "İpucu: Düşük rekabetli (yeşil rozet) ve orta zorlukta (30-60) anahtar kelimelere odaklanın. Bunlar, arama hacmi ile sıralama zorluğu arasında en iyi dengeyi sunar. Güçlü bir alan adınız yoksa 80+ zorluktaki anahtar kelimelerden kaçının.",
  "Nişinizden başlangıç anahtar kelimeleriyle başlayın (örneğin, finans için 'mortgage hesaplayıcı'). Aracımız, gözden kaçırmış olabileceğiniz yüzlerce ilgili terim üretir. Maksimum SEO etkisi için en iyi anahtar kelimelerinizin etrafında içerik kümeleri oluşturun.",
];

const faqs = [
  { question: "Anahtar kelime araştırması nedir?", answer: "Anahtar kelime araştırması, nişinizde insanların aradığı terimleri bulma sürecidir. Google'da sıralanan, hedefli trafik çeken ve kitlenizi büyüten içerik oluşturmanıza yardımcı olur. Anahtar kelime araştırması olmadan, içerik yayınlamak körlemesine yapılır." },
  { question: "Anahtar kelime araştırması neden önemlidir?", answer: "Çevrimiçi deneyimlerin %93'ü bir arama motoruyla başlar. Doğru anahtar kelimeler için sıralanmak, ücretsiz ve sürekli trafik demektir. Onsuz, içeriğiniz kaybolur. Anahtar kelime araştırması, kitlenizin tam olarak ne okumak istediğini gösterir." },
  { question: "Kısa kuyruklu ve uzun kuyruklu anahtar kelimeler arasındaki fark nedir?", answer: "Kısa kuyruklu = 1-2 kelime, yüksek hacim, yüksek rekabet (ör. 'SEO araçları'). Uzun kuyruklu = 3+ kelime, daha düşük hacim, daha düşük rekabet (ör. 'en iyi ücretsiz SEO anahtar kelime araştırma araçları'). Uzun kuyruklu daha iyi dönüşüm sağlar — arama trafiğinin %70'i uzun kuyruklu sorgulardan gelir." },
  { question: "Anahtar kelime zorluğu nedir?", answer: "Bir anahtar kelime için sıralanmanın ne kadar zor olduğunu tahmin eden bir puan (0-100). 0-30 = Kolay (yeni siteler sıralanabilir), 30-60 = Orta (sağlam içerik gerekir), 60-80 = Zor (geri bağlantı gerekir), 80+ = Çok Zor (sadece yerleşik alan adları). Kolay kazançlarla başlayın." },
  { question: "Arama hacmi nedir?", answer: "Bir anahtar kelime için tahmini aylık arama sayısı. Yüksek hacim (1000+) = daha fazla trafik potansiyeli ancak sıralanması daha zor. Düşük hacim (10-100) = sıralanması daha kolay ancak daha az trafik. En iyi strateji: yüksek ve düşük hacimli anahtar kelimelerin karışımı." },
  { question: "Sayfa başına kaç anahtar kelime hedeflenmeli?", answer: "Sayfa başına 1-3 ana anahtar kelime ve 5-10 ilgili anahtar kelime ile başlayın. İyi strateji: %30 kolay anahtar kelime (0-30 zorluk), %50 orta (30-60), %20 zor (60+). Bu, uzun vadeli otorite oluştururken hızlı kazançlar sağlar." },
  { question: "Bunu SEO için kullanabilir miyim?", answer: "Evet — anahtar kelime araştırması SEO'nun temelidir. Blog yazıları, ürün sayfaları, kategori sayfaları ve hatta video içeriği planlamak için kullanın. Google, arama amacına uyan içeriği sıralar. Anahtar kelime araştırması, arayanların ne istediğini ortaya çıkarır." },
  { question: "Bu araç ücretsiz mi?", answer: "Evet, %100 ücretsiz. Kayıt yok, kullanım sınırı yok, gizli ücret yok. Adwatak herkes için ücretsiz SEO araçları sunar." },
  { question: "En iyi başlangıç stratejisi nedir?", answer: "Adım 1: Konunuzla ilgili 10 başlangıç anahtar kelimesi beyin fırtınası yapın. Adım 2: Her birini ilgili terimlere genişletmek için aracımızı kullanın. Adım 3: Düşük rekabet + orta hacimli anahtar kelimeler için filtreleyin. Adım 4: Her anahtar kelime için bir içerik oluşturun. Adım 5: Sıralamaları takip edin ve işe yarayanlara odaklanın." },
  { question: "Arama başına kaç anahtar kelime önerisi?", answer: "Aracımız, başlangıç anahtar kelimesi başına hacim, rekabet ve zorluk verileriyle birlikte yüzlerce ilgili anahtar kelime önerisi üretir." },
];

const relatedTools = [
  { title: "SEO Denetimi", icon: "🔎", href: "/tr/tools/seo-audit" },
  { title: "SEO İçerik Üretici", icon: "✍️", href: "/tr/tools/seo-content-generator" },
  { title: "Yapay Zeka İçerik Dedektörü", icon: "🤖", href: "/tr/tools/ai-content-detector" },
  { title: "İntihal Denetleyici", icon: "🚫", href: "/tr/tools/plagiarism-checker" },
  { title: "Dilbilgisi Denetleyici", icon: "📝", href: "/tr/tools/grammar-checker" },
  { title: "Yeniden İfade Etme Aracı", icon: "✏️", href: "/tr/tools/paraphrasing-tool" },
];

function CompetitionBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[level] || "bg-gray-100"}`}>
      {T[level] || level}
    </span>
  );
}

function DifficultyBar({ score }: { score: number }) {
  const color = score < 30 ? "bg-green-500" : score < 60 ? "bg-yellow-500" : "bg-red-500";
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(score, 100)}%` }} />
      </div>
      <span className="text-xs text-gray-500">{score}/100</span>
    </div>
  );
}

export default function Client() {
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!keyword.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const r = await fetch("/api/keyword-research", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: keyword.trim(), lang: "tr" }),
      });
      const data = await r.json();
      if (data.error) setError(data.error);
      else setResult(data);
    } catch {
      setError(T.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-[820px] mx-auto">
      <StructuredData data={toolSchema("keyword-research", "Anahtar Kelime Araştırma Aracı", "https://adwatak.cloud/tr/tools/keyword-research", "tr")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{"name":"Ana Sayfa","url":"https://adwatak.cloud/tr"},{"name":"Geliştirici Araçları","url":"https://adwatak.cloud/tr/category/dev"},{"name":"Anahtar Kelime Araştırma Aracı","url":"https://adwatak.cloud/tr/tools/keyword-research"}])} /><Breadcrumb lang="tr" category="Geliştirici Araçları" categorySlug="seo" toolName="Anahtar Kelime Araştırma Aracı" />
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 mb-6">
        <div className="text-center mb-6">
          <span className="text-5xl">🔍</span>
          <h1 className="text-2xl font-extrabold mt-3 mb-1">{T.title}</h1>
          <p className="text-gray-500 text-sm">{T.subtitle}</p>
        </div>
        <div className="flex gap-2 max-w-[600px] mx-auto">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Girin" && handleSearch()}
            placeholder={T.inputPlaceholder}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSearch}
            disabled={loading || !keyword.trim()}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition whitespace-nowrap"
          >
            {loading ? T.searching : T.searchBtn}
          </button>
        </div>
      </div>

      {loading && (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center mb-6">
          <div className="animate-spin text-4xl mb-3 inline-block">⏳</div>
          <p className="text-gray-500">Türkçe anahtar kelimeler analiz ediliyor</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {result && result.keywords && (
        <>
          {result.analysis && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-6 mb-6">
              <h2 className="text-lg font-bold mb-4">{T.analysis}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-white rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600">{result.analysis.totalKeywords}</div>
                  <div className="text-xs text-gray-500">{T.totalKeywords}</div>
                </div>
                <div className="bg-white rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-indigo-600">{result.analysis.avgDifficulty}</div>
                  <div className="text-xs text-gray-500">{T.avgDifficulty}</div>
                </div>
              </div>
              {result.analysis.easyWins?.length > 0 && (
                <div className="mb-3">
                  <div className="text-sm font-semibold text-gray-700 mb-1">{T.easyWins}:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {result.analysis.easyWins.map((w: string, i: number) => (
                      <span key={i} className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">{w}</span>
                    ))}
                  </div>
                </div>
              )}
              {result.analysis.topRecommendation && (
                <div className="text-sm text-gray-600 mb-1">
                  <span className="font-semibold">{T.topRec}:</span> {result.analysis.topRecommendation}
                </div>
              )}
              {result.analysis.summary && (
                <div className="text-sm text-gray-500">
                  <span className="font-semibold">{T.summary}:</span> {result.analysis.summary}
                </div>
              )}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden mb-6">
            <div className="p-4 border-b border-gray-100 bg-gray-50">
              <h2 className="font-bold">{T.results}</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {result.keywords.map((kw: any, i: number) => (
                <div key={i} className="p-4 hover:bg-gray-50 transition">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                    <span className="font-semibold text-gray-800 text-sm">{kw.keyword}</span>
                    <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{kw.volume}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <CompetitionBadge level={kw.competition} />
                    <DifficultyBar score={kw.difficulty} />
                    <span className="text-gray-400">{kw.contentType}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <SEOContent content={seoContent} lang="tr" />
      <FAQSection faqs={faqs} lang="tr" />
      <RelatedTools tools={relatedTools} lang="tr" />
      <ShareButtons lang="tr" />
    </div>
  );
}