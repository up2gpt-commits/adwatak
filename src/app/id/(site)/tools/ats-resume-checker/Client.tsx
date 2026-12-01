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
    suggestions.push(`Tambahkan kata kunci ini ke resume Anda secara alami: ${top5.join(", ")}.`);
    suggestions.push("Tinjau poin-poin pengalaman kerja Anda dan masukkan istilah-istilah ini di tempat yang relevan.");
  }
  if (score < 40) {
    suggestions.push("Pertimbangkan untuk menulis ulang ringkasan resume Anda dengan menyertakan istilah kunci dari deskripsi pekerjaan.");
  } else if (score < 70) {
    suggestions.push("Resume Anda memiliki kecocokan yang cukup baik. Fokus pada penempatan kata kunci yang hilang di bagian keterampilan dan pengalaman kerja.");
  } else {
    suggestions.push("Kecocokan luar biasa! Pastikan format resume Anda ramah ATS (tanpa tabel, font sederhana, header bagian standar).");
  }
  suggestions.push("Hindari keyword stuffing — gunakan kata kunci secara alami dalam konteks, bukan sekadar daftar.");
  if (matched.length > 0) {
    suggestions.push(`Kata kunci terkuat Anda: ${matched.slice(0, 5).join(", ")}. Pertahankan di posisi yang menonjol.`);
  }

  return { score, matched, missing, suggestions };
}

const faqs = [
  { question: "Apa itu ATS dan bagaimana cara kerjanya?", answer: "ATS (Applicant Tracking System) adalah perangkat lunak yang digunakan oleh perusahaan untuk mengelola proses rekrutmen secara otomatis. Sistem ini memindai resume dan mencocokkannya dengan deskripsi pekerjaan berdasarkan kata kunci, keterampilan, dan kualifikasi, kemudian memberikan peringkat untuk menentukan kandidat yang paling sesuai." },
  { question: "Bagaimana cara kerja skor kecocokan pada alat ini?", answer: "Alat kami menghitung persentase kecocokan dengan membandingkan kata kunci dari deskripsi pekerjaan dengan teks resume Anda. Semakin banyak kata kunci relevan yang ditemukan, semakin tinggi skornya." },
  { question: "Apakah data resume saya aman dan bersifat pribadi?", answer: "Ya, keamanan data adalah prioritas kami. Resume dan deskripsi pekerjaan yang Anda tempelkan tidak diunggah ke server mana pun; semua analisis dilakukan secara lokal di browser Anda. Tidak ada data yang disimpan atau dibagikan." },
  { question: "Kata kunci apa saja yang harus saya sertakan dalam resume?", answer: "Anda harus menyertakan kata kunci yang muncul dalam deskripsi pekerjaan, seperti keterampilan teknis, sertifikasi, pengalaman spesifik, dan istilah industri. Alat kami akan menampilkan daftar kata kunci yang hilang." },
  { question: "Bagaimana cara meningkatkan skor kecocokan yang rendah?", answer: "Untuk meningkatkan skor, tambahkan kata kunci yang hilang yang ditampilkan oleh alat ke dalam resume Anda, pastikan penempatannya alami dan relevan. Sesuaikan juga format resume agar mudah dibaca oleh ATS." },
  { question: "Apa itu keyword stuffing dan mengapa harus dihindari?", answer: "Keyword stuffing adalah praktik memasukkan terlalu banyak kata kunci secara tidak wajar ke dalam resume untuk mengelabui ATS. Ini harus dihindari karena selain membuat resume tidak enak dibaca, banyak ATS modern dapat mendeteksinya." },
  { question: "Apakah alat ini cocok untuk semua industri?", answer: "Ya, ATS Resume Checker kami dirancang untuk bekerja dengan deskripsi pekerjaan dari berbagai industri karena berbasis analisis teks dan kata kunci umum. Cocok untuk teknologi, kesehatan, keuangan, dan bidang lainnya." },
];

const relatedTools = [
  { title: "Penulis Esai AI", icon: "✍️", href: "/id/tools/ai-essay-writer" },
  { title: "Pemeriksa Plagiarisme", icon: "🚫", href: "/id/tools/plagiarism-checker" },
  { title: "Pemeriksa Tata Bahasa", icon: "📝", href: "/id/tools/grammar-checker" },
  { title: "Alat Parafrase", icon: "✏️", href: "/id/tools/paraphrasing-tool" },
  { title: "Pembuat Bio", icon: "👤", href: "/id/tools/bio-generator" },
  { title: "Alat Kata Kunci", icon: "🔎", href: "/id/tools/keyword-research" },
];

const seoContent = [
  "ATS Resume Checker dari Adwatak.cloud adalah alat untuk menganalisis kecocokan antara teks resume Anda dengan deskripsi pekerjaan. Alat ini memberikan skor kecocokan, daftar kata kunci yang cocok dan hilang, serta saran perbaikan agar resume lebih mudah lolos penyaringan otomatis.",
  "Sistem ATS (Applicant Tracking System) digunakan perusahaan untuk menyaring resume secara otomatis berdasarkan kata kunci dan relevansi dengan lowongan. Memahami cara kerja ATS sangat penting karena resume yang tidak mengandung kata kunci yang tepat seringkali langsung tereliminasi sebelum dilihat oleh perekrut manusia.",
  "Cara menggunakan alat ini sangat mudah: cukup salin teks resume Anda dan tempelkan ke kolom pertama, lalu tempelkan deskripsi pekerjaan di kolom kedua. Klik 'Analisis' dan dalam hitungan detik Anda akan mendapatkan skor kecocokan, daftar kata kunci yang cocok, kata kunci yang hilang, serta rekomendasi untuk meningkatkan kualitas resume.",
  "Fitur utama ATS Resume Checker meliputi pencocokan kata kunci secara mendalam, pemberian skor kecocokan berbasis persentase, dan saran spesifik untuk menambahkan kata kunci yang hilang. Selain itu, Anda juga dapat melihat kata kunci mana yang sudah ada di resume sehingga bisa mengoptimalkan penempatannya.",
  "Gunakan versi Adwatak.cloud karena sepenuhnya gratis, privasi Anda terjamin tanpa perlu mengunggah file, dan tidak ada data yang disimpan di server kami. Anda dapat langsung menganalisis resume dan deskripsi pekerjaan secara aman tanpa khawatir informasi pribadi bocor.",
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

  const schemaName = "Pemeriksa Resume ATS";
  const schemaDesc = "Pemeriksa resume ATS gratis — analisis resume Anda terhadap deskripsi pekerjaan";
  const schemaCategory = "Text";
  const schemaUrl = "https://adwatak.cloud/id/tools/ats-resume-checker";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "id", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Beranda", url: "https://adwatak.cloud/id" }, { name: "Alat Teks", url: "https://adwatak.cloud/id/category/text" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("Cara menggunakan Pemeriksa Resume ATS", "Alat online gratis. Bekerja sepenuhnya di browser Anda. Tidak perlu registrasi.", [
      { name: "Tempelkan resume Anda", text: "Salin dan tempelkan seluruh teks resume Anda ke kolom pertama" },
      { name: "Tempelkan deskripsi pekerjaan", text: "Salin dan tempelkan deskripsi pekerjaan yang ingin dicocokkan" },
      { name: "Analisis", text: "Klik Analisis untuk melihat skor kecocokan, analisis kata kunci, dan saran" },
      { name: "Optimalkan resume Anda", text: "Gunakan daftar kata kunci yang hilang untuk meningkatkan resume dan analisis ulang" },
    ], "kurang dari satu menit", "id")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Alat Teks" categorySlug="text" toolName="Pemeriksa Resume ATS" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">📄 Pemeriksa Resume ATS</h1>
      <p className="text-sm text-gray-500 mb-6">Analisis resume Anda terhadap deskripsi pekerjaan — pencocokan kata kunci, skor, dan saran optimasi</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 Teks Resume Anda</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Tempelkan teks resume Anda di sini..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">💼 Deskripsi Pekerjaan</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Tempelkan deskripsi pekerjaan di sini..."
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={analyzing || !resumeText.trim() || !jdText.trim()}
        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {analyzing ? "⏳ Menganalisis..." : "🔍 Analisis Kecocokan"}
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-xl border p-6 text-center ${getScoreBg(result.score)}`}>
            <p className="text-sm font-semibold mb-1">Skor Kecocokan ATS</p>
            <p className={`text-5xl font-extrabold ${getScoreColor(result.score)}`}>
              {result.score}%
            </p>
            <p className="text-sm mt-2 text-gray-500">
              {result.score >= 80 ? "✅ Kecocokan luar biasa! Resume Anda dioptimalkan dengan baik." :
               result.score >= 50 ? "⚠️ Kecocokan baik — beberapa perbaikan diperlukan." :
               "❌ Kecocokan rendah — optimasi signifikan diperlukan."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
              <p className="text-xs text-green-600 mb-1">Kata Kunci Cocok</p>
              <p className="text-2xl font-extrabold text-green-700">{result.matched.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-xs text-red-600 mb-1">Kata Kunci Hilang</p>
              <p className="text-2xl font-extrabold text-red-700">{result.missing.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-blue-200 p-4 text-center">
              <p className="text-xs text-blue-600 mb-1">Total Kata Kunci</p>
              <p className="text-2xl font-extrabold text-blue-700">{result.jdKeywords.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">✅ Kata Kunci Cocok ({result.matched.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.matched.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.matched.length - 30} lainnya</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">❌ Kata Kunci Hilang ({result.missing.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.missing.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.missing.length - 30} lainnya</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-amber-200 p-4">
            <h2 className="text-base font-bold mb-3">💡 Saran Optimasi</h2>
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
          Resume dan deskripsi pekerjaan Anda tetap di perangkat Anda — tidak ada data yang diunggah ke server.
        </p>
      )}
    </div>
    <SEOContent content={seoContent} lang="id" />
    <FAQSection faqs={faqs} lang="id" />
    <RelatedTools tools={relatedTools} lang="id" />
    <ShareButtons url="https://adwatak.cloud/id/tools/ats-resume-checker" title="Pemeriksa Resume ATS" />
  </>);
}