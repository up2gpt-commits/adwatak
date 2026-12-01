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
    suggestions.push(`Ajoutez naturellement ces mots-clés à votre CV : ${top5.join(", ")}.`);
    suggestions.push("Revoyez les points de votre expérience professionnelle et intégrez ces termes là où ils s'appliquent réellement.");
  }
  if (score < 40) {
    suggestions.push("Envisagez de réécrire votre résumé de carrière pour inclure les termes clés de la description de poste.");
  } else if (score < 70) {
    suggestions.push("Votre CV a une correspondance décente. Concentrez-vous sur l'ajout des mots-clés manquants dans vos sections compétences et expérience.");
  } else {
    suggestions.push("Excellente correspondance ! Assurez-vous que le format de votre CV est compatible ATS (pas de tableaux, polices simples, en-têtes standard).");
  }
  suggestions.push("Évitez le keyword stuffing — utilisez les mots-clés naturellement dans leur contexte plutôt que de les énumérer.");
  if (matched.length > 0) {
    suggestions.push(`Vos mots-clés les plus forts : ${matched.slice(0, 5).join(", ")}. Gardez-les bien en évidence.`);
  }

  return { score, matched, missing, suggestions };
}

const faqs = [
  { question: "Qu'est-ce qu'un ATS ?", answer: "Un ATS (Applicant Tracking System) est un logiciel de gestion des candidatures utilisé par les recruteurs pour trier et classer automatiquement les CV. Il analyse le contenu à la recherche de mots-clés pertinents, d'expériences et de compétences afin de ne retenir que les profils les plus adaptés à l'offre." },
  { question: "Comment fonctionne le score de correspondance ?", answer: "Le score est calculé en comparant les mots-clés et expressions de la description de poste avec ceux présents dans votre CV. Plus votre CV contient de termes pertinents et les utilise de manière naturelle, plus le score est élevé." },
  { question: "Mes données sont-elles privées ?", answer: "Oui, absolument. L'outil Adwatak fonctionne entièrement dans votre navigateur : aucun CV ni description de poste n'est envoyé sur nos serveurs. Aucune donnée n'est stockée, partagée ou utilisée à d'autres fins." },
  { question: "Quels mots-clés dois-je inclure dans mon CV ?", answer: "Les mots-clés essentiels sont ceux qui apparaissent dans la description du poste : compétences techniques, outils, certifications, titres de poste et verbes d'action spécifiques au secteur. L'analyse vous montre exactement quels termes sont présents et lesquels sont manquants." },
  { question: "Comment améliorer un score faible ?", answer: "Intégrez naturellement les mots-clés manquants identifiés par l'outil dans vos sections expérience, compétences ou formation. Reformulez certaines missions pour refléter le langage de l'offre, sans copier-coller." },
  { question: "Qu'est-ce que le keyword stuffing ?", answer: "Le keyword stuffing consiste à surcharger artificiellement le CV de mots-clés, souvent de manière répétitive ou hors contexte, dans l'espoir de tromper l'ATS. Cette pratique est pénalisée par les recruteurs et peut donner une impression négative." },
  { question: "L'outil fonctionne-t-il pour tous les secteurs ?", answer: "Oui, il est conçu pour analyser tout type de CV et de description de poste, quel que soit le secteur d'activité ou le niveau de poste. Il identifie les mots-clés spécifiques à chaque offre, qu'il s'agisse de technologie, marketing, santé ou autres domaines." },
];

const relatedTools = [
  { title: "Rédacteur d'Articles AI", icon: "✍️", href: "/fr/tools/ai-essay-writer" },
  { title: "Vérificateur de Plagiat", icon: "🚫", href: "/fr/tools/plagiarism-checker" },
  { title: "Correcteur Grammatical", icon: "📝", href: "/fr/tools/grammar-checker" },
  { title: "Outil de Paraphrase", icon: "✏️", href: "/fr/tools/paraphrasing-tool" },
  { title: "Générateur de Bio", icon: "👤", href: "/fr/tools/bio-generator" },
  { title: "Outil de Mots-clés", icon: "🔎", href: "/fr/tools/keyword-research" },
];

const seoContent = [
  "L'outil ATS Resume Checker d'Adwatak compare instantanément votre CV et une description de poste pour évaluer leur compatibilité. Il identifie les mots-clés présents et manquants, fournit un score de correspondance et propose des améliorations ciblées.",
  "Les systèmes ATS (Applicant Tracking Systems) filtrent les CV en analysant les mots-clés et la pertinence avant qu'un recruteur ne les voie. Un bon alignement avec l'offre d'emploi augmente considérablement vos chances de passer cette première sélection automatisée.",
  "Utilisez l'outil simplement : collez le texte de votre CV et la description du poste dans les champs dédiés. L'analyse se lance en un clic, sans inscription ni téléchargement, et vous obtenez un rapport détaillé en quelques secondes.",
  "Fonctionnalités clés : extraction automatique des mots-clés correspondants et manquants, score de compatibilité global et suggestions personnalisées pour enrichir votre CV. Chaque recommandation vise à optimiser votre profil pour l'ATS ciblé.",
  "La version Adwatak est gratuite, respecte votre vie privée : aucune donnée n'est stockée ni partagée. L'analyse se fait localement dans votre navigateur, sans téléversement, pour une confidentialité totale et une utilisation illimitée.",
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

  const schemaName = "Vérificateur de CV ATS";
  const schemaDesc = "Vérificateur de CV ATS gratuit — analysez votre CV par rapport à une description de poste";
  const schemaCategory = "Text";
  const schemaUrl = "https://adwatak.cloud/fr/tools/ats-resume-checker";

  return (<>
    <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "fr", schemaCategory)} />
    <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Outils de Texte", url: "https://adwatak.cloud/fr/category/text" }, { name: schemaName, url: schemaUrl }])} />
    <StructuredData data={faqSchema(faqs.map(f => ({ question: f.question, answer: f.answer })))} />
    <StructuredData data={howToSchema("Comment utiliser le Vérificateur de CV ATS", "Outil en ligne gratuit. Fonctionne entièrement dans votre navigateur. Aucune inscription nécessaire.", [
      { name: "Collez votre CV", text: "Copiez et collez le texte de votre CV dans le premier champ" },
      { name: "Collez la description de poste", text: "Copiez et collez la description du poste à analyser" },
      { name: "Analysez", text: "Cliquez sur Analyser pour voir votre score, l'analyse des mots-clés et les suggestions" },
      { name: "Optimisez votre CV", text: "Utilisez la liste des mots-clés manquants pour améliorer votre CV et ré-analyser" },
    ], "moins d'une minute", "fr")} />
    <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
    <Breadcrumb category="Outils Texte" categorySlug="text" toolName="Vérificateur de CV ATS" />
    <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
      <h1 className="text-2xl font-extrabold mb-1">📄 Vérificateur de CV ATS</h1>
      <p className="text-sm text-gray-500 mb-6">Analysez votre CV par rapport à une description de poste — correspondance de mots-clés, score et suggestions d'optimisation</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">📝 Texte de votre CV</label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Collez le texte de votre CV ici..."
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">💼 Description de poste</label>
          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            className="w-full h-48 p-3 border-2 border-[#D4C5A9] rounded-xl text-sm outline-none bg-white resize-y font-mono"
            placeholder="Collez la description du poste ici..."
          />
        </div>
      </div>

      <button
        onClick={analyze}
        disabled={analyzing || !resumeText.trim() || !jdText.trim()}
        className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold p-3.5 rounded-xl border-none text-lg cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {analyzing ? "⏳ Analyse en cours..." : "🔍 Analyser la Correspondance"}
      </button>

      {result && (
        <div className="mt-6 space-y-4">
          <div className={`rounded-xl border p-6 text-center ${getScoreBg(result.score)}`}>
            <p className="text-sm font-semibold mb-1">Score de Correspondance ATS</p>
            <p className={`text-5xl font-extrabold ${getScoreColor(result.score)}`}>
              {result.score}%
            </p>
            <p className="text-sm mt-2 text-gray-500">
              {result.score >= 80 ? "✅ Excellente correspondance ! Votre CV est bien optimisé." :
               result.score >= 50 ? "⚠️ Bonne correspondance — quelques améliorations nécessaires." :
               "❌ Faible correspondance — une optimisation significative est nécessaire."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-white rounded-xl border border-green-200 p-4 text-center">
              <p className="text-xs text-green-600 mb-1">Mots-clés Correspondants</p>
              <p className="text-2xl font-extrabold text-green-700">{result.matched.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-red-200 p-4 text-center">
              <p className="text-xs text-red-600 mb-1">Mots-clés Manquants</p>
              <p className="text-2xl font-extrabold text-red-700">{result.missing.length}</p>
            </div>
            <div className="bg-white rounded-xl border border-blue-200 p-4 text-center">
              <p className="text-xs text-blue-600 mb-1">Total Mots-clés</p>
              <p className="text-2xl font-extrabold text-blue-700">{result.jdKeywords.length}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">✅ Mots-clés Correspondants ({result.matched.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.matched.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.matched.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.matched.length - 30} autres</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="text-base font-bold mb-3">❌ Mots-clés Manquants ({result.missing.length})</h2>
            <div className="flex flex-wrap gap-1.5">
              {result.missing.slice(0, 30).map((kw, i) => (
                <span key={i} className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-1 rounded-full">{kw}</span>
              ))}
              {result.missing.length > 30 && (
                <span className="text-xs text-gray-400 py-1">+{result.missing.length - 30} autres</span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-amber-200 p-4">
            <h2 className="text-base font-bold mb-3">💡 Suggestions d'Optimisation</h2>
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
          Votre CV et la description de poste restent sur votre appareil — aucune donnée n'est téléchargée sur un serveur.
        </p>
      )}
    </div>
    <SEOContent content={seoContent} lang="fr" />
    <FAQSection faqs={faqs} lang="fr" />
    <RelatedTools tools={relatedTools} lang="fr" />
    <ShareButtons url="https://adwatak.cloud/fr/tools/ats-resume-checker" title="Vérificateur de CV ATS" />
  </>);
}