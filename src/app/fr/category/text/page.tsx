import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/text",
    languages: {
      "ar": "https://adwatak.cloud/category/text",
      "fr": "https://adwatak.cloud/fr/category/text",
      "tr": "https://adwatak.cloud/tr/category/text",
      "id": "https://adwatak.cloud/id/category/text",
      "x-default": "https://adwatak.cloud/category/text"
    },
  },
  title: "Compteur de Mots, Convertisseur de Cas et Correcteur — Outils Texte",
  description: "Comptez, convertissez, comparez et analysez du texte avec nos outils gratuits.",
};

const tools = [
  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter", desc: "Compter les mots, caractères, phrases" },
  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case", desc: "Majuscules, minuscules, titre, casse de phrase" },
  { title: "Nombre en Lettres", icon: "🔢", href: "/fr/tools/number-to-words", desc: "Convertir les nombres en lettres" },
  { title: "Générateur de Lorem Ipsum", icon: "📄", href: "/fr/tools/arabic-lorem", desc: "Générer du texte de remplissage" },
  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner", desc: "Supprimer les espaces, sauts de ligne, balises HTML" },
  { title: "Comparateur de Texte", icon: "⚖️", href: "/fr/tools/text-compare", desc: "Trouver les différences entre deux textes" },
  { title: "Vérificateur de Plagiat", icon: "🚫", href: "/fr/tools/plagiarism-checker", desc: "Vérifier l'originalité du texte" },
  { title: "Correcteur Grammatical", icon: "📝", href: "/fr/tools/grammar-checker", desc: "Vérifier l'orthographe et la ponctuation" },
  { title: "Outil de Paraphrase", icon: "✏️", href: "/fr/tools/paraphrasing-tool", desc: "Réécrire le texte dans un nouveau style" },
  { title: "Détecteur de Contenu IA", icon: "🤖", href: "/fr/tools/ai-content-detector", desc: "Détecter le texte écrit par IA ou humain" },
  { title: "Générateur Lorem Ipsum Anglais", icon: "📝", href: "/fr/tools/lorem-ipsum", desc: "Générez du texte Lorem Ipsum anglais — paragraphes aléatoires pour maquettes et prototypes" },
  { title: "Test de Frappe", icon: "📝", href: "/fr/tools/typing-test", desc: "Testez votre vitesse de frappe" },
  { title: "Compteur Réseaux", icon: "📝", href: "/fr/tools/social-character-counter", desc: "Compteur pour réseaux sociaux" },
  { title: "Générateur de Bio", icon: "📝", href: "/fr/tools/bio-generator", desc: "Générez des biographies" },
  { title: "Vérificateur de CV ATS", icon: "📝", href: "/fr/tools/ats-resume-checker", desc: "Analysez votre CV par rapport à une description de poste — correspondance de mots-clés, score et suggestions d'optimisation" },
];

export default function TextCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Outils Texte", "item": "https://adwatak.cloud/fr/category/text" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Outils Texte",
    numberOfItems: 15,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Compteur de Mots",
              "url": "https://adwatak.cloud/fr/tools/word-counter"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Convertisseur de Casse",
              "url": "https://adwatak.cloud/fr/tools/text-case"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Nombre en Lettres",
              "url": "https://adwatak.cloud/fr/tools/number-to-words"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Générateur de Lorem Ipsum",
              "url": "https://adwatak.cloud/fr/tools/arabic-lorem"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Nettoyeur de Texte",
              "url": "https://adwatak.cloud/fr/tools/text-cleaner"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Comparateur de Texte",
              "url": "https://adwatak.cloud/fr/tools/text-compare"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Vérificateur de Plagiat",
              "url": "https://adwatak.cloud/fr/tools/plagiarism-checker"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Correcteur Grammatical",
              "url": "https://adwatak.cloud/fr/tools/grammar-checker"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Outil de Paraphrase",
              "url": "https://adwatak.cloud/fr/tools/paraphrasing-tool"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Détecteur de Contenu IA",
              "url": "https://adwatak.cloud/fr/tools/ai-content-detector"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Générateur Lorem Ipsum Anglais",
              "url": "https://adwatak.cloud/fr/tools/lorem-ipsum"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Test de Frappe",
              "url": "https://adwatak.cloud/fr/tools/typing-test"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Compteur Réseaux",
              "url": "https://adwatak.cloud/fr/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Générateur de Bio",
              "url": "https://adwatak.cloud/fr/tools/bio-generator"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Vérificateur de CV ATS",
              "url": "https://adwatak.cloud/fr/tools/ats-resume-checker"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Outils Texte</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Outils Texte</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Comptez, convertissez, comparez et analysez du texte avec nos outils gratuits.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "16px" }}>
        {tools.map((t, i) => (
          <a key={i} href={t.href} style={{ background: "white", borderRadius: "16px", padding: "20px", border: "1px solid #f1f5f9", textDecoration: "none", color: "inherit" }}>
            <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
              <span style={{ fontSize: "2rem" }}>{t.icon}</span>
              <div><div style={{ fontWeight: 700, fontSize: "1rem" }}>{t.title}</div><div style={{ fontSize: "0.875rem", color: "#64748b" }}>{t.desc}</div></div>
            </div>
          </a>
        ))}
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Tout le traitement du texte se fait dans votre navigateur. Rien n'est envoyé à un serveur. Confidentialité garantie. <a href="/fr" style={{ color: "#2563eb" }}>← Retour à l'accueil</a></p>
      </div>
    </div>
  );
}
