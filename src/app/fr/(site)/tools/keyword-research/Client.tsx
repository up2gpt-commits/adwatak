"use client";
import { useState } from "react";
import StructuredData, { toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import SEOContent from "../../../../components/SEOContent";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";

const T: Record<string, string> = {
  inputLabel: "Mot-clé de départ ou sujet",
  inputPlaceholder: "ex. marketing immobilier, calculatrice hypothécaire...",
  searchBtn: "🔍 Rechercher",
  searching: "⏳ Analyse en cours...",
  results: "Résultats des mots-clés",
  keyword: "Mot-clé",
  volume: "Volume mensuel",
  competition: "Concurrence",
  contentType: "Type de contenu",
  low: "Faible",
  medium: "Moyen",
  high: "Élevé",
  analysis: "Analyse rapide",
  totalKeywords: "Total des mots-clés",
  avgDifficulty: "Difficulté moyenne",
  easyWins: "Victoires faciles",
  topRec: "Meilleure recommandation",
  summary: "Résumé",
  share: "Partager",
  title: "Outil de Recherche de Mots-Clés",
  subtitle: "Obtenez des suggestions de mots-clés précises pour booster votre SEO",
  noResults: "Impossible de générer des mots-clés. Essayez un autre terme.",
  error: "Une erreur est survenue. Veuillez réessayer.",
  difficulty: "Difficulté",
};

const seoContent = [
  "Recherchez des mots-clés pour votre stratégie SEO avec notre outil de recherche de mots-clés gratuit alimenté par l'IA. Entrez un mot-clé de départ et obtenez des centaines de suggestions de mots-clés associés avec le volume de recherche mensuel, le niveau de concurrence et les scores de difficulté.",
  "Parfait pour les créateurs de contenu, les blogueurs et les professionnels du SEO. Trouvez des mots-clés à faible concurrence (victoires faciles) pour vous classer plus rapidement, découvrez des opportunités de mots-clés longue traîne et planifiez votre calendrier éditorial basé sur des données réelles.",
  "Chaque résultat de mot-clé affiche : Volume de recherche mensuel (combien de personnes recherchent ce terme), Niveau de concurrence (faible/moyen/élevé), Score de difficulté (0-100) et Type de contenu recommandé. Utilisez le tableau de bord d'analyse pour identifier rapidement les meilleures opportunités.",
  "Astuce : Concentrez-vous sur les mots-clés à faible concurrence (badge vert) et difficulté moyenne (30-60). Ceux-ci offrent le meilleur équilibre entre volume de recherche et difficulté de classement. Évitez les mots-clés avec une difficulté de 80+ sauf si vous avez un domaine solide.",
  "Commencez par des mots-clés de départ de votre niche (par ex., 'calculatrice hypothécaire' pour la finance). Notre outil génère des centaines de termes associés que vous auriez pu manquer. Créez des clusters de contenu autour de vos meilleurs mots-clés pour un impact SEO maximal.",
];

const faqs = [
  { question: "Qu'est-ce que la recherche de mots-clés ?", answer: "La recherche de mots-clés est le processus qui consiste à trouver les termes que les gens recherchent dans votre niche. Elle vous aide à créer du contenu qui se classe sur Google, attire un trafic ciblé et développe votre audience. Sans recherche de mots-clés, vous publiez du contenu à l'aveugle." },
  { question: "Pourquoi la recherche de mots-clés est-elle importante ?", answer: "93 % des expériences en ligne commencent par un moteur de recherche. Se classer pour les bons mots-clés signifie un trafic gratuit et constant. Sans cela, votre contenu est enterré. La recherche de mots-clés vous montre exactement ce que votre audience veut lire." },
  { question: "Mots-clés courte traîne vs longue traîne ?", answer: "Courte traîne = 1-2 mots, volume élevé, forte concurrence (ex. 'outils SEO'). Longue traîne = 3+ mots, volume plus faible, concurrence plus faible (ex. 'meilleurs outils gratuits de recherche de mots-clés SEO'). La longue traîne convertit mieux — 70 % du trafic de recherche provient de requêtes longue traîne." },
  { question: "Qu'est-ce que la difficulté des mots-clés ?", answer: "Un score (0-100) estimant la difficulté de se classer pour un mot-clé. 0-30 = Facile (les nouveaux sites peuvent se classer), 30-60 = Moyen (nécessite un contenu solide), 60-80 = Difficile (nécessite des backlinks), 80+ = Très difficile (domaines établis uniquement). Commencez par les victoires faciles." },
  { question: "Qu'est-ce que le volume de recherche ?", answer: "Le nombre estimé de recherches mensuelles pour un mot-clé. Volume élevé (1000+) = plus de potentiel de trafic mais plus difficile à classer. Volume faible (10-100) = plus facile à classer mais moins de trafic. Meilleure stratégie : mélange de mots-clés à volume élevé et faible." },
  { question: "Combien de mots-clés cibler par page ?", answer: "Commencez avec 1 à 3 mots-clés principaux par page et 5 à 10 mots-clés associés. Bonne stratégie : 30 % de mots-clés faciles (difficulté 0-30), 50 % moyens (30-60), 20 % difficiles (60+). Cela donne des victoires rapides tout en construisant une autorité à long terme." },
  { question: "Puis-je utiliser cela pour le SEO ?", answer: "Oui — la recherche de mots-clés est la base du SEO. Utilisez-la pour planifier des articles de blog, des pages produits, des pages de catégories et même du contenu vidéo. Google classe le contenu qui correspond à l'intention de recherche. La recherche de mots-clés révèle ce que les internautes veulent." },
  { question: "Cet outil est-il gratuit ?", answer: "Oui, 100 % gratuit. Pas d'inscription, pas de limites d'utilisation, pas de frais cachés. Adwatak fournit des outils SEO gratuits pour tous." },
  { question: "Quelle est la meilleure stratégie pour débutant ?", answer: "Étape 1 : Brainstormez 10 mots-clés de départ sur votre sujet. Étape 2 : Utilisez notre outil pour développer chacun en termes associés. Étape 3 : Filtrez pour les mots-clés à faible concurrence + volume moyen. Étape 4 : Créez un contenu par mot-clé. Étape 5 : Suivez les classements et misez sur ce qui fonctionne." },
  { question: "Combien de suggestions de mots-clés par recherche ?", answer: "Notre outil génère des centaines de suggestions de mots-clés associés par mot-clé de départ, avec des données de volume, de concurrence et de difficulté." },
];

const relatedTools = [
  { title: "Audit SEO", icon: "🔎", href: "/fr/tools/seo-audit" },
  { title: "Générateur de contenu SEO", icon: "✍️", href: "/fr/tools/seo-content-generator" },
  { title: "Détecteur de contenu IA", icon: "🤖", href: "/fr/tools/ai-content-detector" },
  { title: "Vérificateur de plagiat", icon: "🚫", href: "/fr/tools/plagiarism-checker" },
  { title: "Correcteur grammatical", icon: "📝", href: "/fr/tools/grammar-checker" },
  { title: "Outil de paraphrase", icon: "✏️", href: "/fr/tools/paraphrasing-tool" },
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
        body: JSON.stringify({ keyword: keyword.trim(), lang: "fr" }),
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
      <StructuredData data={toolSchema("keyword-research", "Outil de Recherche de Mots-Clés", "https://adwatak.cloud/fr/tools/keyword-research", "fr")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{"name":"Accueil","url":"https://adwatak.cloud/fr"},{"name":"Outils Développeur","url":"https://adwatak.cloud/fr/category/dev"},{"name":"Recherche de Mots-clés","url":"https://adwatak.cloud/fr/tools/keyword-research"}])} /><Breadcrumb lang="fr" category="Outils Développeur" categorySlug="seo" toolName="Outil de Recherche de Mots-Clés" />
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
            onKeyDown={(e) => e.key === "Entrée" && handleSearch()}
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
          <p className="text-gray-500">Analyse des mots-clés en français</p>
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

      <SEOContent content={seoContent} lang="fr" />
      <FAQSection faqs={faqs} lang="fr" />
      <RelatedTools tools={relatedTools} lang="fr" />
      <ShareButtons lang="fr" />
    </div>
  );
}