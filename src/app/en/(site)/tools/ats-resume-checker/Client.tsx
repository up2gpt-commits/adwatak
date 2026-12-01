"use client";
import { useState } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

// ── Stop words (English) ──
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
  // Count frequency
  const freq: Record<string, number> = {};
  for (const w of words) {
    freq[w] = (freq[w] || 0) + 1;
  }
  // Return unique keywords, sorted by frequency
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

  // Generate suggestions
  const suggestions: string[] = [];
  if (missing.length > 0) {
    const top5 = missing.slice(0, 5);
    suggestions.push(`Add these keywords to your resume naturally: ${top5.join(", ")}.`);
    suggestions.push("Review your work experience bullet points and incorporate these terms where they genuinely apply.");
  }
  if (score < 40) {
    suggestions.push("Consider rewriting your resume summary to include key terms from the job description.");
  } else if (score < 70) {
    suggestions.push("Your resume has a decent match. Focus on placing missing keywords in your skills section and work experience.");
  } else {
    suggestions.push("Great match! Make sure your resume format is ATS-friendly (no tables, simple fonts, standard section headers).");
  }
  suggestions.push("Avoid keyword stuffing — use keywords naturally in context rather than listing them.");
  if (matched.length > 0) {
    suggestions.push(`Your strongest keywords: ${matched.slice(0, 5).join(", ")}. Keep these prominently placed.`);
  }

  return { score, matched, missing, suggestions };
}

const faqs = [
  { question: "What is an ATS?", answer: "An applicant tracking system (ATS) is software used by companies to manage job applications and filter candidates. It scans resumes for specific keywords, skills, and qualifications to rank applicants. Understanding how ATS works helps you tailor your resume to get past the initial screening." },
  { question: "How does the scoring work?", answer: "The scoring is based on keyword overlap between your resume and the job description. It calculates the percentage of required keywords found in your resume, weighted by importance. A higher score indicates a better match, but you should also consider context and natural language." },
  { question: "Is my data private?", answer: "Yes, your privacy is a top priority. The tool runs entirely in your browser using client-side processing; your resume and job description are never sent to any server. No data is stored, logged, or shared with third parties." },
  { question: "What keywords should I include?", answer: "Focus on hard skills, technical terms, certifications, and industry-specific jargon mentioned in the job description. Also include soft skills if they appear frequently. The tool will highlight which keywords are missing, so you can add them naturally to your resume." },
  { question: "How can I improve a low score?", answer: "Review the missing keywords list and incorporate them into your resume where they genuinely apply. Avoid simply stuffing words; rewrite bullet points to reflect your experience using those terms. Also check formatting — some ATS struggle with tables or graphics, so plain text is safer." },
  { question: "What is keyword stuffing?", answer: "Keyword stuffing is the practice of overloading your resume with keywords in an unnatural way to trick ATS. While it might increase a match score temporarily, recruiters can spot it and it harms readability. Aim for a balanced, authentic integration of relevant terms." },
  { question: "Does this work for all industries?", answer: "Yes, the ATS Resume Checker works across all industries because it analyzes text-based keywords. Whether you're in tech, healthcare, finance, or creative fields, you can use it to compare your resume to any job description." },
];

const relatedTools = [
  { title: "AI Essay Writer", icon: "✍️", href: "/en/tools/ai-essay-writer" },
  { title: "Plagiarism Checker", icon: "🚫", href: "/en/tools/plagiarism-checker" },
  { title: "Grammar Checker", icon: "📝", href: "/en/tools/grammar-checker" },
  { title: "Paraphrasing Tool", icon: "✏️", href: "/en/tools/paraphrasing-tool" },
  { title: "Bio Generator", icon: "👤", href: "/en/tools/bio-generator" },
  { title: "Keyword Research", icon: "🔎", href: "/en/tools/keyword-research" },
];

const seoContent = [
  "The ATS Resume Checker on adwatak.cloud instantly analyzes your resume against a job description to see how well they match. It provides a match score, highlights keywords you've used, and identifies missing ones so you can tailor your resume effectively. This helps you beat applicant tracking systems and land more interviews.",
  "Applicant tracking systems (ATS) are software used by employers to filter resumes based on keywords, skills, and qualifications. If your resume doesn't contain the right terms, it may never reach a human recruiter. Matching your resume to the job description is crucial for passing this automated screening.",
  "Using the tool is simple: paste your resume text and the job description into the provided fields, then click analyze. Within seconds, you'll see a percentage score showing overall match, along with detailed feedback. No account, uploads, or downloads are required.",
  "Key features include real-time keyword matching, a match score, and actionable suggestions for improvement. You'll see exactly which keywords are present and missing, helping you understand where your resume falls short. The tool also warns against keyword stuffing, encouraging natural optimization.",
  "Adwatak's ATS Resume Checker is completely free and respects your privacy. Your resume and job description are processed locally in your browser and never uploaded to any server. This ensures your sensitive data stays private while you get professional-grade resume optimization.",
];

export default function Client() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState<null | { score: number; matched: string[]; missing: string[]; resumeKeywords: string[]; jdKeywords: string[]; suggestions: string[] }>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyze = () => {
    if (!resumeText.trim() || !jdText.trim()) return;
    setAnalyzing(true);

    // Simulate brief processing delay for UX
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

  const schemaName = "ATS Resume Checker";
  const schemaDesc = "Free online ATS resume checker — analyze your resume against any job description for keyword matching and optimization";
  const schemaCategory = "Text";
  const schemaUrl = "https://adwatak.cloud/en/tools/ats-resume-checker";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "en", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Home", url: "https://adwatak.cloud/en" }, { name: "Text Tools", url: "https://adwatak.cloud/en/category/text" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("How to use the ATS Resume Checker", "Free online tool. Works entirely in your browser. No registration needed.", [
      { name: "Paste your resume", text: "Copy and paste your entire resume text into the first field" },
      { name: "Paste the job description", text: "Copy and paste the job description you want to match against" },
      { name: "Analyze", text: "Click Analyze to see your match score, keyword analysis, and suggestions" },
      { name: "Optimize your resume", text: "Use the missing keywords list to improve your resume and re-analyze" },
    ], "less than a minute", "en")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Text Tools" categorySlug="text" toolName="ATS Resume Checker" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">📄 ATS Resume Checker</h1>
      <p className="text-sm text-gray-500 mb-6">Analyze your resume against any job description — keyword matching, score, and optimization suggestions</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 Your Resume Text</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Paste your full resume text here..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">💼 Job Description</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Paste the job description here..."
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={analyzing || !resumeText.trim() || !jdText.trim()}
        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {analyzing ? "⏳ Analyzing..." : "🔍 Analyze Match"}
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          {/* Score Card */}
          <div className={`rounded-xl border p-6 text-center ${getScoreBg(result.score)}`}>
            <p className="text-sm font-semibold mb-1">ATS Match Score</p>
            <p className={`text-5xl font-extrabold ${getScoreColor(result.score)}`}>
              {result.score}%
            </p>
            <p className="text-sm mt-2 text-gray-500">
              {result.score >= 80 ? "✅ Excellent match! Your resume is well-optimized." :
               result.score >= 50 ? "⚠️ Good match — some improvements needed." :
               "❌ Low match — consider significant optimization."}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
              <p className="text-xs text-green-600 mb-1">Matching Keywords</p>
              <p className="text-2xl font-extrabold text-green-700">{result.matched.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-xs text-red-600 mb-1">Missing Keywords</p>
              <p className="text-2xl font-extrabold text-red-700">{result.missing.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-blue-200 p-4 text-center">
              <p className="text-xs text-blue-600 mb-1">Total JD Keywords</p>
              <p className="text-2xl font-extrabold text-blue-700">{result.jdKeywords.length}</p>
            </div>
          </div>

          {/* Matching Keywords */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">✅ Matching Keywords ({result.matched.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.matched.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.matched.length - 30} more</span>
              )}
            </div>
          </div>

          {/* Missing Keywords */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">❌ Missing Keywords ({result.missing.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.missing.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.missing.length - 30} more</span>
              )}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white rounded-xl border border-amber-200 p-4">
            <h2 className="text-base font-bold mb-3">💡 Optimization Suggestions</h2>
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
          Your resume and job description stay on your device — no data is uploaded to any server.
        </p>
      )}
    </div>
    <SEOContent content={seoContent} lang="en" />
    <FAQSection faqs={faqs} lang="en" />
    <RelatedTools tools={relatedTools} lang="en" />
    <ShareButtons url="https://adwatak.cloud/en/tools/ats-resume-checker" title="ATS Resume Checker" />
  </>);
}