"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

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
    suggestions.push(`أضف هذه الكلمات المفتاحية إلى سيرتك الذاتية بشكل طبيعي: ${top5.join("، ")}.`);
    suggestions.push("راجع نقاط الخبرة في سيرتك الذاتية وأدرج هذه المصطلحات حيث تنطبق فعلياً.");
  }
  if (score < 40) {
    suggestions.push("فكر في إعادة كتابة الملخص الوظيفي ليشمل المصطلحات الرئيسية من الوصف الوظيفي.");
  } else if (score < 70) {
    suggestions.push("سيرتك الذاتية لديها تطابق جيد. ركز على وضع الكلمات المفتاحية المفقودة في قسم المهارات والخبرات.");
  } else {
    suggestions.push("تطابق ممتاز! تأكد من أن تنسيق سيرتك الذاتية مناسب لـ ATS (بدون جداول، خطوط بسيطة، عناوين أقسام قياسية).");
  }
  suggestions.push("تجنب حشو الكلمات المفتاحية — استخدم الكلمات في سياق طبيعي بدلاً من سردها.");
  if (matched.length > 0) {
    suggestions.push(`أقوى كلماتك المفتاحية: ${matched.slice(0, 5).join("، ")}. حافظ على ظهورها بشكل بارز.`);
  }

  return { score, matched, missing, suggestions };
}

const faqs = [
  { question: "ما هو نظام تتبع المتقدمين (ATS)؟", answer: "نظام تتبع المتقدمين (ATS) هو برنامج تستخدمه الشركات لفرز وإدارة السير الذاتية بشكل آلي. يقوم بتحليل المحتوى والبحث عن كلمات مفتاحية محددة لتحديد المرشحين الأكثر توافقاً مع الوظيفة." },
  { question: "كيف يتم حساب درجة المطابقة في الأداة؟", answer: "تعتمد درجة المطابقة على مقارنة الكلمات والعبارات المفتاحية بين سيرتك الذاتية والوصف الوظيفي. كلما زاد عدد الكلمات المتطابقة والمؤهلات المشتركة، ارتفعت النسبة المئوية للتوافق." },
  { question: "هل بياناتي آمنة عند استخدام أداة فحص السيرة الذاتية؟", answer: "نعم، خصوصيتك أولوية. الأداة لا ترفع ملفاتك إلى أي خادم، بل تتم عملية التحليل بالكامل داخل متصفحك. لا نقوم بتخزين أي من نصوصك أو نتائجك." },
  { question: "ما الكلمات المفتاحية التي يجب أن أضمنها في سيرتي الذاتية؟", answer: "يجب أن تركز على المهارات، المؤهلات، والخبرات المذكورة صراحة في الوصف الوظيفي. الأداة تظهر لك بالضبط الكلمات المفقودة التي يبحث عنها نظام ATS لتتمكن من إضافتها." },
  { question: "كيف أحسن درجة مطابقة منخفضة؟", answer: "راجع قسم الكلمات المفتاحية المفقودة وأضفها بشكل طبيعي إلى سيرتك الذاتية. تأكد أيضاً من استخدام عناوين وظيفية ومصطلحات مطابقة للوصف، وتجنب الاختصارات غير الشائعة." },
  { question: "ما هو حشو الكلمات المفتاحية وهل هو مفيد؟", answer: "حشو الكلمات المفتاحية هو تكرار مفرط وغير طبيعي للكلمات لخداع الأنظمة. هذه الممارسة تضر بجودة سيرتك الذاتية وقد تكتشفها الأنظمة المتقدمة، لذا ننصح بتضمين الكلمات بذكاء وسياق منطقي." },
  { question: "هل تعمل الأداة مع جميع المجالات والصناعات؟", answer: "نعم، الأداة مصممة للعمل مع أي مجال طالما أن النصين باللغة العربية أو الإنجليزية. تقوم بتحليل المهارات والمصطلحات الخاصة بكل صناعة بناءً على الوصف الوظيفي المقدم." },
];

const relatedTools = [
  { title: "كاتب المقالات AI", icon: "✍️", href: "/tools/ai-essay-writer" },
  { title: "مدقق الانتحال", icon: "🚫", href: "/tools/plagiarism-checker" },
  { title: "المدقق النحوي", icon: "📝", href: "/tools/grammar-checker" },
  { title: "إعادة الصياغة", icon: "✏️", href: "/tools/paraphrasing-tool" },
  { title: "مولد السيرة الذاتية", icon: "👤", href: "/tools/bio-generator" },
  { title: "أداة الكلمات المفتاحية", icon: "🔎", href: "/tools/keyword-research" },
];

const seoContent = [
  "أداة فحص السيرة الذاتية ATS من أدواتك كلاود تحلل مدى توافق سيرتك الذاتية مع الوصف الوظيفي بدقة. تقوم بمقارنة النصوص وتحديد الكلمات المفتاحية المتطابقة والمفقودة لتعطيك درجة مطابقة فورية.",
  "تعمل أنظمة تتبع المتقدمين (ATS) على فرز السير الذاتية تلقائياً قبل أن تصل إلى مسؤول التوظيف. لذا فإن تحسين سيرتك الذاتية لتتوافق مع هذه الأنظمة يزيد فرصك في اجتياز التصفية الأولى والحصول على مقابلة.",
  "استخدام الأداة بسيط: انسخ نص سيرتك الذاتية والوصف الوظيفي وألصقهما في الخانات المخصصة. خلال ثوانٍ تحصل على تقرير شامل يوضح درجة المطابقة والكلمات المفتاحية المشتركة والمفقودة مع اقتراحات للتحسين.",
  "من أبرز ميزات الأداة تحليل الكلمات المفتاحية وتحديد الفجوات، مع إعطاء درجة مطابقة مئوية واضحة. كما تقدم نصائح عملية لتحسين المحتوى مثل إضافة مهارات أو مؤهلات وردت في الوصف الوظيفي.",
  "تتميز أداة أدواتك كلاود بأنها مجانية تماماً ولا تتطلب رفع ملفات أو تسجيل دخول. تحافظ على خصوصيتك حيث تبقى بياناتك على جهازك ولا يتم تخزينها على أي خادم، مما يجعلها آمنة وسهلة الاستخدام.",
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

  const schemaName = "مدقق السيرة الذاتية ATS";
  const schemaDesc = "أداة فحص السيرة الذاتية ATS مجانية — حلل سيرتك الذاتية مقابل أي وصف وظيفي";
  const schemaCategory = "Text";
  const schemaUrl = "https://adwatak.cloud/tools/ats-resume-checker";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "ar", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "الرئيسية", url: "https://adwatak.cloud" }, { name: "أدوات نصية", url: "https://adwatak.cloud/category/text" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("كيفية استخدام مدقق السيرة الذاتية ATS", "أداة مجانية تعمل بالكامل في متصفحك. لا حاجة للتسجيل.", [
      { name: "الصق سيرتك الذاتية", text: "انسخ وألصق نص سيرتك الذاتية بالكامل في الحقل الأول" },
      { name: "الصق الوصف الوظيفي", text: "انسخ وألصق الوصف الوظيفي الذي تريد المقارنة معه" },
      { name: "تحليل", text: "اضغط تحليل لترى درجة المطابقة وتحليل الكلمات المفتاحية والاقتراحات" },
      { name: "حسّن سيرتك", text: "استخدم قائمة الكلمات المفقودة لتحسين سيرتك وإعادة التحليل" },
    ], "أقل من دقيقة", "ar")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="أدوات نصية" categorySlug="text" toolName="مدقق السيرة الذاتية ATS" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6" dir="rtl">
      <h1 className="text-2xl font-extrabold mb-1">📄 مدقق السيرة الذاتية ATS</h1>
      <p className="text-sm text-gray-500 mb-6">حلل سيرتك الذاتية مقابل أي وصف وظيفي — مطابقة الكلمات المفتاحية، درجة التوافق، واقتراحات التحسين</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 نص سيرتك الذاتية</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="الصق نص سيرتك الذاتية هنا..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">💼 الوصف الوظيفي</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="الصق الوصف الوظيفي هنا..."
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={analyzing || !resumeText.trim() || !jdText.trim()}
        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {analyzing ? "⏳ جاري التحليل..." : "🔍 تحليل المطابقة"}
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-xl border p-6 text-center ${getScoreBg(result.score)}`}>
            <p className="text-sm font-semibold mb-1">درجة مطابقة ATS</p>
            <p className={`text-5xl font-extrabold ${getScoreColor(result.score)}`}>
              {result.score}%
            </p>
            <p className="text-sm mt-2 text-gray-500">
              {result.score >= 80 ? "✅ تطابق ممتاز! سيرتك الذاتية محسّنة بشكل جيد." :
               result.score >= 50 ? "⚠️ تطابق جيد — بعض التحسينات مطلوبة." :
               "❌ تطابق ضعيف — تحتاج تحسينات كبيرة."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
              <p className="text-xs text-green-600 mb-1">الكلمات المتطابقة</p>
              <p className="text-2xl font-extrabold text-green-700">{result.matched.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-xs text-red-600 mb-1">الكلمات المفقودة</p>
              <p className="text-2xl font-extrabold text-red-700">{result.missing.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-blue-200 p-4 text-center">
              <p className="text-xs text-blue-600 mb-1">إجمالي كلمات الوصف</p>
              <p className="text-2xl font-extrabold text-blue-700">{result.jdKeywords.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">✅ الكلمات المتطابقة ({result.matched.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.matched.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.matched.length - 30} المزيد</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">❌ الكلمات المفقودة ({result.missing.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.missing.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.missing.length - 30} المزيد</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-amber-200 p-4">
            <h2 className="text-base font-bold mb-3">💡 اقتراحات التحسين</h2>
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
          سيرتك الذاتية والوصف الوظيفي يبقون على جهازك — لا يتم رفع أي بيانات إلى أي خادم.
        </p>
      )}
    </div>
    <SEOContent content={seoContent} lang="ar" />
    <FAQSection faqs={faqs} lang="ar" />
    <RelatedTools tools={relatedTools} lang="ar" />
    <ShareButtons url="https://adwatak.cloud/tools/ats-resume-checker" title="مدقق السيرة الذاتية ATS" />
  </>);
}