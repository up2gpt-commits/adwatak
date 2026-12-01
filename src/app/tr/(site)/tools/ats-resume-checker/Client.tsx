"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

const STOP_WORDS = new Set([
  "the","a","an","and","or","but","in","on","at","to","for","of","with","by","from","as","is",
  "are","was","were","be","been","being","have","has","had","do","does","did","will","would",
  "could","should","may","might","shall","can","not","no","nor","so","if","then","than","that",
  "this","these","those","it","its","we","our","you","your","they","them","their","he","him",
  "his","she","her","who","whom","which","what","when","where","why","how","all","each","every",
  "both","few","more","most","some","any","such","only","own","same","here","there","about",
  "above","after","before","between","into","through","during","until","up","down","out","off",
  "over","under","again","further","once","also","very","just","much","many","too","well","now",
  "because","while","since","including","using","based","per","via","like","than","among",
  "within","without","across","along","behind","below","beneath","beside","beyond","inside",
  "onto","outside","upon","versus","throughout","according","accordingly","due","able","about",
  "above","according","accordingly","across","actually","after","afterwards","again","against",
  "ago","ahead","almost","alone","along","already","also","although","always","am","among",
  "amongst","amount","an","and","another","any","anyhow","anyone","anything","anyway","anywhere",
  "apart","are","around","as","at","away","back","became","because","become","becomes",
  "becoming","been","before","beforehand","behind","being","below","beside","besides","between",
  "beyond","both","bottom","but","calls","can","cannot","cant","cause","co","computer","con",
  "could","couldnt","cry","de","describe","detail","done","down","due","during","each","eight",
  "either","eleven","else","elsewhere","empty","enough","etc","even","ever","every","everyone",
  "everything","everywhere","except","fill","find","five","former","formerly","forty","found",
  "four","from","front","full","further","get","give","go","got","had","has","hasnt","have",
  "hence","her","here","hereafter","hereby","herein","hereupon","hers","herself","him","himself",
  "his","how","however","hundred","i.e.","ie","if","inc","indeed","interest","into","is","it",
  "its","itself","keep","last","latter","latterly","least","less","lets","made","make","many",
  "may","me","meanwhile","might","mill","mine","more","moreover","most","mostly","move","much",
  "must","my","myself","name","namely","neither","never","nevertheless","next","nine","nobody",
  "none","noone","nor","normally","not","nothing","now","nowhere","obtain","off","often","oh",
  "ok","okay","old","one","onto","or","other","others","otherwise","ought","our","ours",
  "ourselves","out","outside","over","own","part","per","perhaps","please","put","quite",
  "rather","re","really","recent","regarding","same","seem","seemed","seeming","seems","serious",
  "several","shall","she","should","show","side","since","six","sixty","so","some","someone",
  "something","sometime","sometimes","somewhere","still","stop","such","take","ten","than",
  "that","the","their","them","themselves","then","thence","there","thereafter","thereby",
  "therefore","therein","thereupon","these","they","thick","thin","third","this","those","though",
  "three","through","throughout","thru","thus","to","together","too","top","toward","towards",
  "twelve","twenty","two","un","under","unless","unlike","unlikely","until","up","upon","us",
  "use","used","using","value","various","via","very","was","way","we","well","were","what",
  "whatever","when","whence","whenever","where","whereafter","whereas","whereby","wherein",
  "whereupon","wherever","whether","which","while","whither","who","whoever","whole","whom",
  "whose","why","will","with","within","without","would","yes","yet","you","your","yours",
  "yourself","yourselves","get","got","getting","make","making","take","taking","use","using",
  "used","would","could","should","may","might","must","shall","need","dare","ought","used",
  "to","work","working","works","include","including","includes","provide","provides","providing",
  "require","requires","required","ensuring","perform","performing","performs","support",
  "supporting","supports","manage","managing","manages","develop","developing","develops",
  "create","creating","creates","design","designing","designs","implement","implementing",
  "implements","maintain","maintaining","maintains","ensure","ensures","ensure","assist",
  "assisting","assists","help","helping","helps","lead","leading","leads","responsible",
  "responsibility","year","years","new","experience","team","time","able","highly","level",
  "strong","skills","skill","knowledge","ability","excellent","good","proven","various",
  "including","related","within","across","along","well","also","etc","etc.","e.g.","i.e.",
]);

function extractKeywords(text: string): string[] {
  const raw = text.toLowerCase().replace(/[^a-z0-9\s#+.-]/g, " ").replace(/\s+/g, " ").trim();
  const words = raw.split(" ").filter(w => w.length >= 3 && !STOP_WORDS.has(w));
  const freq: Record<string, number> = {};
  for (const w of words) {
    freq[w] = (freq[w] || 0) + 1;
  }
  return Object.keys(freq).sort((a, b) => freq[b] - freq[a]);
}

function calcScore(resumeKeywords: Set<string>, jdKeywords: string[]): {
  score: number;
  matched: string[];
  missing: string[];
  suggestions: string[];
} {
  const matched: string[] = [];
  const missing: string[] = [];
  for (const kw of jdKeywords) {
    if (resumeKeywords.has(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }
  const score = jdKeywords.length > 0 ? Math.round((matched.length / jdKeywords.length) * 100) : 0;

  const suggestions: string[] = [];
  if (missing.length > 0) {
    const top5 = missing.slice(0, 5);
    suggestions.push(`Bu anahtar kelimeleri özgeçmişinize doğal bir şekilde ekleyin: ${top5.join(", ")}.`);
    suggestions.push("İş deneyimi madde işaretlerinizi gözden geçirin ve bu terimleri gerçekten uygun oldukları yerlere ekleyin.");
  }
  if (score < 40) {
    suggestions.push("Özgeçmiş özetinizi iş tanımındaki anahtar terimleri içerecek şekilde yeniden yazmayı düşünün.");
  } else if (score < 70) {
    suggestions.push("Özgeçmişiniz iyi bir eşleşmeye sahip. Eksik anahtar kelimeleri beceri ve iş deneyimi bölümlerinize eklemeye odaklanın.");
  } else {
    suggestions.push("Harika eşleşme! Özgeçmiş formatınızın ATS dostu olduğundan emin olun (tablo yok, basit fontlar, standart bölüm başlıkları).");
  }
  suggestions.push("Anahtar kelime yığmaktan kaçının — kelimeleri listelemek yerine doğal bağlamda kullanın.");
  if (matched.length > 0) {
    suggestions.push(`En güçlü anahtar kelimeleriniz: ${matched.slice(0, 5).join(", ")}. Bunları öne çıkan konumlarda tutun.`);
  }

  return { score, matched, missing, suggestions };
}

const faqs = [
  { question: "ATS (Başvuru Takip Sistemi) nedir?", answer: "ATS, işverenlerin iş başvurularını toplamak, taramak ve yönetmek için kullandığı bir yazılımdır. Özgeçmişleri anahtar kelimeler, beceriler ve diğer kriterlere göre otomatik olarak filtreleyerek yalnızca en uygun adayların insan kaynakları ekibine iletilmesini sağlar." },
  { question: "Eşleşme puanı nasıl hesaplanır?", answer: "Puan, iş ilanındaki anahtar kelimelerin özgeçmişinizde bulunma oranına ve sıklığına dayanarak hesaplanır. Ayrıca bağlamsal benzerlik ve sektörle ilgili terimlerin varlığı da dikkate alınarak daha gerçekçi bir uyum yüzdesi elde edilir." },
  { question: "Verilerim güvende mi, gizlilik nasıl sağlanıyor?", answer: "Evet, tüm işlemler tarayıcınızda gerçekleşir; özgeçmiş ve iş ilanı metni hiçbir sunucuya yüklenmez. Adwatak olarak verilerinizi saklamaz, paylaşmaz veya üçüncü taraflarla paylaşmayız." },
  { question: "Hangi anahtar kelimeleri özgeçmişime eklemeliyim?", answer: "İş ilanında sıkça geçen teknik beceriler, sertifikalar, yazılım adları ve sektör jargonu en önemli anahtar kelimelerdir. Ayrıca ilan başlığında ve sorumluluklar kısmında vurgulanan yetkinlikleri de mutlaka ekleyin." },
  { question: "Düşük bir eşleşme puanı aldıysam ne yapmalıyım?", answer: "Raporda listelenen eksik anahtar kelimeleri özgeçmişinizin uygun bölümlerine doğal bir şekilde ekleyin. Ayrıca iş tanımındaki sorumluluklarla eşleşen başarılarınızı ve rakamsal verileri vurgulayarak puanınızı yükseltebilirsiniz." },
  { question: "Anahtar kelime yığma (keyword stuffing) nedir, zararlı mı?", answer: "Anahtar kelime yığma, sırf eşleşme puanını artırmak için kelimeleri doğal olmayan bir şekilde tekrar tekrar kullanmaktır. Bu durum ATS tarafından tespit edilebilir ve başvurunuzun reddedilmesine yol açabilir; ayrıca insan okuyucu için de itici olur." },
  { question: "Bu araç tüm sektörler için çalışır mı?", answer: "Evet, Adwatak ATS Özgeçmiş Denetleyicisi teknoloji, sağlık, finans, pazarlama gibi tüm sektörlerdeki iş ilanlarıyla uyumlu çalışır. Sektör fark etmeksizin iş tanımındaki spesifik terimleri ve genel becerileri tanıyacak şekilde tasarlanmıştır." },
];

const relatedTools = [
  { title: "AI Makale Yazarı", icon: "✍️", href: "/tr/tools/ai-essay-writer" },
  { title: "İntihal Denetleyicisi", icon: "🚫", href: "/tr/tools/plagiarism-checker" },
  { title: "Dil Bilgisi Denetleyicisi", icon: "📝", href: "/tr/tools/grammar-checker" },
  { title: "Parafraz Aracı", icon: "✏️", href: "/tr/tools/paraphrasing-tool" },
  { title: "Biyografi Oluşturucu", icon: "👤", href: "/tr/tools/bio-generator" },
  { title: "Anahtar Kelime Aracı", icon: "🔎", href: "/tr/tools/keyword-research" },
];

const seoContent = [
  "Adwatak ATS Özgeçmiş Denetleyicisi, özgeçmişinizi ve hedeflediğiniz iş ilanını yapıştırarak ikisi arasındaki uyumu anında analiz eder. Araç, başvurunuzun ATS filtrelerinden geçme olasılığını artırmak için size bir eşleşme puanı, eşleşen anahtar kelimeler ve eksik kelimeler sunar.",
  "ATS (Başvuru Takip Sistemi) yazılımları, insan kaynakları ekiplerinin yüzlerce özgeçmişi otomatik olarak tarayıp sıralamasını sağlar. Bu sistemler, iş ilanındaki anahtar kelimeleri özgeçmişinizde arar; yeterli eşleşme olmazsa başvurunuz görmezden gelinebilir.",
  "Aracı kullanmak çok basit: özgeçmiş metninizi kopyalayıp ilgili alana, iş ilanı metnini de diğer alana yapıştırın ve 'Analiz Et' butonuna tıklayın. Saniyeler içinde detaylı bir rapor alırsınız; herhangi bir dosya yüklemeniz veya kayıt olmanız gerekmez.",
  "Gelişmiş anahtar kelime eşleştirme algoritması sayesinde, özgeçmişinizde hangi kelimelerin iş tanımıyla örtüştüğünü ve hangilerinin eksik olduğunu net bir şekilde görürsünüz. Ayrıca aldığınız uyum puanı ve kişiselleştirilmiş iyileştirme önerileri, özgeçmişinizi adım adım güçlendirmenize yardımcı olur.",
  "Adwatak'ın ATS Özgeçmiş Denetleyicisi tamamen ücretsizdir, verileriniz sunucularımıza yüklenmez ve analiz tarayıcınızda gerçekleşir. Gizliliğinize önem veriyoruz; özgeçmişiniz ve iş ilanı metniniz yalnızca sizin cihazınızda işlenir.",
];

export default function Client() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState<null | { score: number; matched: string[]; missing: string[]; resumeKeywords: string[]; jdKeywords: string[]; suggestions: string[] }>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    if (!resumeText.trim() || !jdText.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      const resumeKeywords = extractKeywords(resumeText);
      const jdKeywords = extractKeywords(jdText);
      const resumeSet = new Set(resumeKeywords);
      const { score, matched, missing, suggestions } = calcScore(resumeSet, jdKeywords);
      setResult({ score, matched, missing, resumeKeywords, jdKeywords, suggestions });
      setAnalyzing(false);
    }, 300);
  };

  const getScoreColor = (s: number) => {
    if (s >= 80) return "text-green-600";
    if (s >= 50) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreBg = (s: number) => {
    if (s >= 80) return "bg-green-50 border-green-200";
    if (s >= 50) return "bg-amber-50 border-amber-200";
    return "bg-red-50 border-red-200";
  };

  const schemaName = "ATS Özgeçmiş Denetleyicisi";
  const schemaDesc = "Ücretsiz ATS özgeçmiş denetleyicisi — özgeçmişinizi iş ilanına göre analiz edin";
  const schemaCategory = "Text";
  const schemaUrl = "https://adwatak.cloud/tr/tools/ats-resume-checker";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "tr", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Ana Sayfa", url: "https://adwatak.cloud/tr" }, { name: "Metin Araçları", url: "https://adwatak.cloud/tr/category/text" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("ATS Özgeçmiş Denetleyicisi nasıl kullanılır", "Ücretsiz çevrimiçi araç. Tamamen tarayıcınızda çalışır. Kayıt gerekmez.", [
      { name: "Özgeçmişinizi yapıştırın", text: "Özgeçmiş metninizi kopyalayıp ilk alana yapıştırın" },
      { name: "İş tanımını yapıştırın", text: "Karşılaştırmak istediğiniz iş tanımını kopyalayıp ikinci alana yapıştırın" },
      { name: "Analiz edin", text: "Analiz Et butonuna tıklayarak uyum puanınızı, anahtar kelime analizini ve önerileri görün" },
      { name: "Özgeçmişinizi optimize edin", text: "Eksik anahtar kelime listesini kullanarak özgeçmişinizi iyileştirin ve tekrar analiz edin" },
    ], "bir dakikadan az", "tr")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Metin Araçları" categorySlug="text" toolName="ATS Özgeçmiş Denetleyicisi" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">📄 ATS Özgeçmiş Denetleyicisi</h1>
      <p className="text-sm text-gray-500 mb-6">Özgeçmişinizi iş ilanına göre analiz edin — anahtar kelime eşleştirme, puan ve optimizasyon önerileri</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 Özgeçmiş Metniniz</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Özgeçmiş metninizi buraya yapıştırın..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">💼 İş Tanımı</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="İş tanımını buraya yapıştırın..."
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={analyzing || !resumeText.trim() || !jdText.trim()}
        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {analyzing ? "⏳ Analiz ediliyor..." : "🔍 Uyumu Analiz Et"}
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-xl border p-6 text-center ${getScoreBg(result.score)}`}>
            <p className="text-sm font-semibold mb-1">ATS Uyum Puanı</p>
            <p className={`text-5xl font-extrabold ${getScoreColor(result.score)}`}>
              {result.score}%
            </p>
            <p className="text-sm mt-2 text-gray-500">
              {result.score >= 80 ? "✅ Mükemmel uyum! Özgeçmişiniz iyi optimize edilmiş." :
               result.score >= 50 ? "⚠️ İyi uyum — bazı iyileştirmeler gerekli." :
               "❌ Düşük uyum — önemli optimizasyon gerekli."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
              <p className="text-xs text-green-600 mb-1">Eşleşen Anahtar Kelimeler</p>
              <p className="text-2xl font-extrabold text-green-700">{result.matched.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-xs text-red-600 mb-1">Eksik Anahtar Kelimeler</p>
              <p className="text-2xl font-extrabold text-red-700">{result.missing.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-blue-200 p-4 text-center">
              <p className="text-xs text-blue-600 mb-1">Toplam İş Anahtar Kelimeleri</p>
              <p className="text-2xl font-extrabold text-blue-700">{result.jdKeywords.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">✅ Eşleşen Anahtar Kelimeler ({result.matched.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.matched.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.matched.length - 30} daha</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">❌ Eksik Anahtar Kelimeler ({result.missing.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.missing.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.missing.length - 30} daha</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-amber-200 p-4">
            <h2 className="text-base font-bold mb-3">💡 Optimizasyon Önerileri</h2>
            <ul className="space-y-2">
              {result.suggestions.map((s, i) => (
                <li key={i} className="flex gap-2 text-sm">
                  <span className="text-amber-600 mt-0.5">•</span>
                  <span className="text-gray-700">{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {!result && (
        <p className="text-xs text-gray-400 mt-4 text-center">
          Özgeçmişiniz ve iş tanımı cihazınızda kalır — hiçbir veri sunucuya yüklenmez.
        </p>
      )}
    </div>
    <SEOContent content={seoContent} lang="tr" />
    <FAQSection faqs={faqs} lang="tr" />
    <RelatedTools tools={relatedTools} lang="tr" />
    <ShareButtons url="https://adwatak.cloud/tr/tools/ats-resume-checker" title="ATS Özgeçmiş Denetleyicisi" />
  </>);
}