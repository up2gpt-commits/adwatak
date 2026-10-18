"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import SEOContent from "../../../components/SEOContent";
import FAQSection from "../../../components/FAQSection";
import ShareButtons from "../../../components/ShareButtons";

const LANG = "ar";
const T = {
  title: "أداة البحث عن الكلمات المفتاحية",
  subtitle: "احصل على كلمات مفتاحية دقيقة لتحسين محركات البحث (SEO)",
  inputLabel: "الكلمة المفتاحية أو الموضوع",
  inputPlaceholder: "مثال: تسويق عقاري، حاسبة القرض، ...",
  searchBtn: "🔍 بحث",
  searching: "⏳ جاري التحليل...",
  results: "نتائج الكلمات المفتاحية",
  noResults: "لم نتمكن من توليد كلمات مفتاحية. جرب كلمة أخرى.",
  error: "حدث خطأ. حاول مرة أخرى.",
  keyword: "الكلمة المفتاحية",
  volume: "البحث الشهري",
  competition: "المنافسة",
  difficulty: "الصعوبة",
  contentType: "نوع المحتوى",
  low: "منخفضة",
  medium: "متوسطة",
  high: "عالية",
  analysis: "تحليل سريع",
  totalKeywords: "إجمالي الكلمات",
  avgDifficulty: "متوسط الصعوبة",
  easyWins: "أسهل الكلمات للترتيب",
  topRec: "أفضل توصية",
  summary: "ملخص",
  share: "مشاركة",
};

function CompetitionBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    low: "bg-green-100 text-green-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[level] || "bg-gray-100"}`}>
      {T[level as keyof typeof T] || level}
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

const seoContent=[
  "ابحث عن الكلمات المفتاحية لاستراتيجية تحسين محركات البحث الخاصة بك باستخدام أداة البحث عن الكلمات المفتاحية المجانية المدعومة بالذكاء الاصطناعي. أدخل كلمة مفتاحية أساسية واحصل على مئات الاقتراحات للكلمات المفتاحية ذات الصلة مع حجم البحث الشهري ومستوى المنافسة ودرجات الصعوبة.",
  "مثالي لمنشئي المحتوى والمدونين ومتخصصي تحسين محركات البحث. اعثر على الكلمات المفتاحية منخفضة المنافسة (المكاسب السهلة) لتحتل المراتب بشكل أسرع، واكتشف فرص الكلمات المفتاحية الطويلة الذيل، وخطط لتقويم المحتوى الخاص بك بناءً على بيانات حقيقية.",
  "تُظهر كل نتيجة كلمة مفتاحية: حجم البحث الشهري (عدد الأشخاص الذين يبحثون عن هذا المصطلح)، ومستوى المنافسة (منخفض/متوسط/مرتفع)، ودرجة الصعوبة (0-100)، ونوع المحتوى الموصى به. استخدم لوحة تحليل البيانات لتحديد أفضل الفرص بسرعة.",
  "نصيحة: ركز على الكلمات المفتاحية ذات المنافسة المنخفضة (الشارة الخضراء) والصعوبة المتوسطة (30-60). فهي توفر أفضل توازن بين حجم البحث وصعوبة الترتيب. تجنب الكلمات المفتاحية التي تبلغ صعوبتها 80 أو أكثر ما لم يكن لديك نطاق قوي.",
  "ابدأ بالكلمات المفتاحية الأساسية من مجالك (مثل 'حاسبة الرهن العقاري' للتمويل). تولد أداتنا مئات المصطلحات ذات الصلة التي ربما فاتتك. أنشئ مجموعات محتوى حول أفضل كلماتك المفتاحية لتحقيق أقصى تأثير في تحسين محركات البحث.",
];

const faqs=[
  { question: "ما هو بحث الكلمات المفتاحية؟", answer: "بحث الكلمات المفتاحية هو عملية العثور على المصطلحات التي يبحث عنها الناس في مجالك. يساعدك على إنشاء محتوى يتصدر نتائج Google، ويجذب زيارات مستهدفة، وينمّي جمهورك. بدون بحث الكلمات المفتاحية، فإنك تنشر المحتوى بشكل عشوائي." },
  { question: "لماذا يُعدّ بحث الكلمات المفتاحية مهمًا؟", answer: "93% من التجارب عبر الإنترنت تبدأ من محرك بحث. التصدر للكلمات المفتاحية الصحيحة يعني زيارات مجانية ومستمرة. وبدونه، يُدفن محتواك. يُظهر لك بحث الكلمات المفتاحية بالضبط ما يريد جمهورك قراءته." },
  { question: "الكلمات المفتاحية القصيرة مقابل الطويلة؟", answer: "القصيرة = كلمة أو كلمتان، حجم بحث مرتفع، منافسة عالية (مثل: 'أدوات SEO'). الطويلة = 3 كلمات أو أكثر، حجم بحث أقل، منافسة أقل (مثل: 'أفضل أدوات بحث الكلمات المفتاحية المجانية لتحسين محركات البحث'). الكلمات الطويلة تحقق تحويلات أفضل — 70% من زيارات البحث تأتي من الاستعلامات الطويلة." },
  { question: "ما هي صعوبة الكلمة المفتاحية؟", answer: "درجة (0-100) تقدّر مدى صعوبة التصدر لكلمة مفتاحية. 0-30 = سهلة (يمكن للمواقع الجديدة التصدر)، 30-60 = متوسطة (تحتاج محتوى قويًا)، 60-80 = صعبة (تحتاج روابط خلفية)، 80+ = صعبة جدًا (للنطاقات الراسخة فقط). ابدأ بالانتصارات السهلة." },
  { question: "ما هو حجم البحث؟", answer: "العدد التقديري للعمليات البحثية الشهرية لكلمة مفتاحية. الحجم المرتفع (1000+) = إمكانات زيارات أكبر لكن التصدر أصعب. الحجم المنخفض (10-100) = التصدر أسهل لكن زيارات أقل. أفضل استراتيجية: مزيج من الكلمات المفتاحية عالية ومنخفضة الحجم." },
  { question: "كم عدد الكلمات المفتاحية المستهدفة لكل صفحة؟", answer: "ابدأ بـ 1-3 كلمات مفتاحية رئيسية لكل صفحة و5-10 كلمات مفتاحية ذات صلة. استراتيجية جيدة: 30% كلمات سهلة (صعوبة 0-30)، 50% متوسطة (30-60)، 20% صعبة (60+). هذا يمنحك انتصارات سريعة مع بناء السلطة على المدى الطويل." },
  { question: "هل يمكنني استخدام هذا لتحسين محركات البحث؟", answer: "نعم — بحث الكلمات المفتاحية هو أساس تحسين محركات البحث. استخدمه لتخطيط مقالات المدونة وصفحات المنتجات وصفحات الفئات وحتى محتوى الفيديو. تُرتّب Google المحتوى الذي يطابق نية البحث. يكشف بحث الكلمات المفتاحية عما يريده الباحثون." },
  { question: "هل هذه الأداة مجانية؟", answer: "نعم، مجانية 100%. لا تسجيل، لا حدود للاستخدام، لا رسوم خفية. توفّر أدواتك أدوات SEO مجانية للجميع." },
  { question: "ما هي أفضل استراتيجية للمبتدئين؟", answer: "الخطوة 1: اكتب 10 كلمات مفتاحية أولية حول موضوعك. الخطوة 2: استخدم أداتنا لتوسيع كل كلمة إلى مصطلحات ذات صلة. الخطوة 3: صفِّ النتائج للكلمات منخفضة المنافسة ومتوسطة الحجم. الخطوة 4: أنشئ قطعة محتوى واحدة لكل كلمة مفتاحية. الخطوة 5: تتبّع الترتيب وركّز على ما ينجح." },
  { question: "كم عدد اقتراحات الكلمات المفتاحية لكل بحث؟", answer: "تولّد أداتنا مئات من اقتراحات الكلمات المفتاحية ذات الصلة لكل كلمة مفتاحية أولية، مع بيانات حجم البحث والمنافسة والصعوبة." },
];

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
        body: JSON.stringify({ keyword: keyword.trim(), lang: "ar" }),
      });
      const data = await r.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch {
      setError(T.error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-[820px] mx-auto">
      <StructuredData data={toolSchema("keyword-research", "أداة البحث عن الكلمات المفتاحية", "https://adwatak.cloud/tools/keyword-research", "ar")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"أدوات المطورين","url":"https://adwatak.cloud/category/dev"},{"name":"أداة البحث عن الكلمات المفتاحية","url":"https://adwatak.cloud/tools/keyword-research"}])} /><Breadcrumb lang="ar" category="أدوات SEO" categorySlug="seo" toolName="أداة الكلمات المفتاحية" />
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
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder={T.inputPlaceholder}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            dir="rtl"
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
          <p className="text-gray-500">جاري تحليل الكلمات المفتاحية...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-6">
          <p className="text-red-700">{error}</p>
        </div>
      )}

      {result && result.keywords && (
        <>
          {/* Analysis summary */}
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
              {result.analysis.easyWins && result.analysis.easyWins.length > 0 && (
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

          {/* Keywords table */}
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

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
