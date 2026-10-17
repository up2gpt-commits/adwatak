import type { Metadata } from "next";
import { categoryAlternates } from "@/lib/category-alternates";

export const metadata: Metadata = {
  title: "Outils Développeur — Développement Web et Coding",
  description: "Outils gratuits pour développeurs : formateur JSON, encodeur Base64, générateur de hash, minificateur CSS, éditeur Markdown, recherche IP, encodeur URL, audit SEO, recherche mots-clés, générateur de contenu SEO.",
  alternates: { canonical: "https://adwatak.cloud/fr/category/dev", languages: categoryAlternates("dev") },
};

const tools = [
  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter", desc: "Formater et valider le JSON avec coloration" },
  { title: "Encodeur Base64", icon: "🔄", href: "/fr/tools/base64-encoder", desc: "Encoder et décoder Base64 texte et images" },
  { title: "Générateur de Hash", icon: "#️⃣", href: "/fr/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512 instantanés" },
  { title: "Minificateur CSS", icon: "🗜️", href: "/fr/tools/css-minifier", desc: "Compresser et formatter le CSS en un clic" },
  { title: "Éditeur Markdown", icon: "✏️", href: "/fr/tools/markdown-editor", desc: "Écrire du Markdown avec aperçu direct" },
  { title: "Recherche IP", icon: "🌐", href: "/fr/tools/ip-lookup", desc: "Découvrir la localisation de n'importe quelle IP" },
  { title: "Encodeur URL", icon: "🔗", href: "/fr/tools/encoder", desc: "Encoder, décoder et échapper les URL" },
  { title: "Audit SEO", icon: "🔍", href: "/fr/tools/seo-audit", desc: "Analyse complète SEO et rapport d'erreurs" },
  { title: "Recherche mots-clés", icon: "🎯", href: "/fr/tools/keyword-research", desc: "Suggestions de mots-clés pour le SEO" },
  { title: "Générateur contenu SEO", icon: "✨", href: "/fr/tools/seo-content-generator", desc: "Contenu optimisé SEO généré par IA" },
  { title: "Générateur UUID", icon: "🔑", href: "/fr/tools/uuid-generator", desc: "Identifiants uniques v4/v7 pour bases et API" },
];

export default function DevCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://adwatak.cloud/fr" },
      { "@type": "ListItem", position: 2, name: "Outils Développeur", item: "https://adwatak.cloud/fr/category/dev" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Outils Développeur",
    numberOfItems: 11,
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.title,
      url: `https://adwatak.cloud${t.href}`,
    })),
  };
  return (
    <div className="max-w-[900px] mx-auto">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Outils Développeur</span>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-2">
        <a href="/fr" className="text-blue-600 no-underline">Accueil</a>
        <span>›</span>
        <span className="text-gray-500">Développeur</span>
      </nav>
      <div className="bg-white rounded-2xl p-8 border border-gray-200 mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">💻 Outils Développeur</h1>
        <p className="text-sm text-gray-500 leading-relaxed">
          Ensemble d'outils professionnels gratuits pour les développeurs web et ingénieurs. Formateur JSON pour nettoyer et valider vos réponses API, encodeur Base64 pour coder textes et images, générateur de hash MD5 et SHA-256 pour vérifier l'intégrité des fichiers. Minificateur CSS pour compresser les feuilles de style en production, éditeur Markdown avec prévisualisation en direct. Recherche IP pour révéler la localisation géographique de n'importe quelle adresse, encodeur URL pour le codage et le décodage. Sans oublier l'audit SEO pour l'analyse de site, la recherche de mots-clés pour la stratégie de contenu, le générateur de contenu SEO assisté par IA, et le générateur UUID pour les identifiants uniques dans les bases de données et API.
        </p>
      </div>
      <div className="tools-grid">
        {tools.map((tool) => (
          <a key={tool.href} href={tool.href} className="tool-card">
            <div className="tool-card-inner">
              <span className="tool-icon">{tool.icon}</span>
              <div>
                <h3 className="tool-title">{tool.title}</h3>
                <p className="tool-desc">{tool.desc}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Questions fréquentes</h2>
        {[
          { q: "Quelle est la différence entre le formateur JSON et le validateur JSON ?", a: "Le formateur JSON美化 le code avec indentation pour la lisibilité. Le validateur vérifie si votre syntaxe JSON est correcte et signale les erreurs. Notre outil combine les deux fonctionnalités dans une seule interface." },
          { q: "Ces outils sont-ils sûrs pour les données sensibles ?", a: "Oui — tous les outils s'exécutent entièrement dans votre navigateur. Aucune donnée n'est téléchargée sur un serveur, donc vos informations restent privées et sécurisées en tout temps." },
          { q: "Comment générer un hash pour un gros fichier ?", a: "Utilisez le générateur de hash : collez votre texte ou téléchargez un fichier, et il produira instantanément les hash MD5, SHA-1, SHA-256 ou SHA-512. Utile pour vérifier les téléchargements et comparer des fichiers." },
          { q: "Qu'est-ce qu'un audit SEO vérifie-t-il ?", a: "Un audit SEO analyse votre page pour détecter les problèmes de titres, métadescription, structure des titres et liens. Le rapport met en évidence forces, faiblesses et recommandations actionnables pour améliorer le classement." },
        ].map((faq, i) => (
          <div key={i} className="border border-gray-50 rounded-xl overflow-hidden mb-2">
            <div className="p-3.5 bg-gray-50 font-semibold text-sm text-gray-700">{faq.q}</div>
            <div className="p-3.5 text-sm text-gray-600 leading-relaxed bg-white">{faq.a}</div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <a href="/fr" className="text-blue-600 no-underline font-semibold">← Retour à tous les outils</a>
      </div>
    </div>
  );
}
