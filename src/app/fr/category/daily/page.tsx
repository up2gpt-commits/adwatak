import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/daily",
    languages: {
      "ar": "https://adwatak.cloud/category/daily",
      "fr": "https://adwatak.cloud/fr/category/daily",
      "tr": "https://adwatak.cloud/tr/category/daily",
      "id": "https://adwatak.cloud/id/category/daily",
      "x-default": "https://adwatak.cloud/category/daily"
    },
  },
  title: "Outils PDF, Images et Calculatrices — Utilitaires Quotidiens Gratuits",
  description: "Outils pratiques du quotidien — santé, cuisine, productivité et plus encore.",
};

const tools = [
  { title: "Calculateur d'IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator", desc: "Indice de Masse Corporelle avec système métrique/impérial" },
  { title: "Chronomètre et Minuteur", icon: "⏱️", href: "/fr/tools/stopwatch", desc: "Chronomètre avec suivi des tours" },
  { title: "Répulsif Anti-Moustiques", icon: "🦟", href: "/fr/tools/mosquito-repellent", desc: "Son haute fréquence pour éloigner les moustiques" },
  { title: "Suppresseur de Silence", icon: "🔇", href: "/fr/tools/silence-remover", desc: "Supprimez ou raccourcissez le silence des podcasts et enregistrements" },
  { title: "Suppresseur de Silence Vidéo", icon: "🎬", href: "/fr/tools/video-silence-remover", desc: "Supprimez les silences des vidéos, export MP4 haute qualité" },
  { title: "Compteur de Caractères Sociaux", icon: "📱", href: "/fr/tools/social-character-counter", desc: "Compter les caractères pour Twitter, Instagram, etc" },
  { title: "Calculateur d'Ovulation", icon: "💡", href: "/fr/tools/ovulation-calculator", desc: "Suivez votre fenêtre de fertilité et vos jours d'ovulation" },
  { title: "Calculateur de Grossesse", icon: "🤰", href: "/fr/tools/pregnancy-calculator", desc: "Calculer la date d'accouchement et la semaine" },
  { title: "Convertisseur Word en PDF", icon: "📄", href: "/fr/tools/word-to-pdf", desc: "Convertissez vos .docx en PDF — gratuit et privé" },
  { title: "Convertisseur PDF en JPG/PNG", icon: "🖼️", href: "/fr/tools/pdf-to-jpg", desc: "Convertissez vos pages PDF en images — gratuit et privé" },
  { title: "Suppression Arrière-plan", icon: "🧰", href: "/fr/tools/background-remover", desc: "Supprimez l'arrière-plan des images" },
  { title: "Image vers Texte (OCR)", icon: "🧰", href: "/fr/tools/image-to-text", desc: "Extrayez le texte des images (OCR)" },
  { title: "Redimensionneur Image", icon: "🧰", href: "/fr/tools/image-resizer", desc: "Redimensionnez vos images" },
  { title: "Compresseur Image", icon: "🧰", href: "/fr/tools/image-compressor", desc: "Compressez vos images" },
  { title: "Image vers PDF", icon: "🧰", href: "/fr/tools/image-to-pdf", desc: "Convertissez des images en PDF" },
  { title: "Miniatures YouTube", icon: "🧰", href: "/fr/tools/youtube-thumbnail-downloader", desc: "Téléchargez les miniatures YouTube" },
  { title: "Fusionneur PDF", icon: "🧰", href: "/fr/tools/pdf-merger", desc: "Fusionnez plusieurs PDF" },
  { title: "Diviseur PDF", icon: "🧰", href: "/fr/tools/pdf-splitter", desc: "Divisez un PDF en fichiers" },
  { title: "Compresseur PDF", icon: "🧰", href: "/fr/tools/pdf-compressor", desc: "Compressez les fichiers PDF" },
  { title: "PDF vers Word", icon: "🧰", href: "/fr/tools/pdf-to-word", desc: "Convertissez PDF en Word" },
  { title: "Calculateur d'Âge", icon: "🧰", href: "/fr/tools/age-calculator", desc: "Calculez votre âge exact en années, mois, jours" },
  { title: "Calculateur de Calories", icon: "🧰", href: "/fr/tools/calorie-calculator", desc: "Calculez vos besoins caloriques quotidiens" },
  { title: "Analyseur Alimentaire", icon: "🧰", href: "/fr/tools/food-calorie-analyzer", desc: "Analyse calorique par photo" },
  { title: "Matchs du Jour", icon: "⚽", href: "/fr/tools/today-matches", desc: "Programme du jour et scores en direct" },
];

export default function DailyCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Autres", "item": "https://adwatak.cloud/fr/category/daily" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Autres",
    numberOfItems: 23,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Calculateur d'IMC",
              "url": "https://adwatak.cloud/fr/tools/bmi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Chronomètre et Minuteur",
              "url": "https://adwatak.cloud/fr/tools/stopwatch"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Répulsif Anti-Moustiques",
              "url": "https://adwatak.cloud/fr/tools/mosquito-repellent"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Suppresseur de Silence",
              "url": "https://adwatak.cloud/fr/tools/silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Suppresseur de Silence Vidéo",
              "url": "https://adwatak.cloud/fr/tools/video-silence-remover"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Compteur de Caractères Sociaux",
              "url": "https://adwatak.cloud/fr/tools/social-character-counter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Calculateur d'Ovulation",
              "url": "https://adwatak.cloud/fr/tools/ovulation-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Calculateur de Grossesse",
              "url": "https://adwatak.cloud/fr/tools/pregnancy-calculator"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Convertisseur Word en PDF",
              "url": "https://adwatak.cloud/fr/tools/word-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Convertisseur PDF en JPG/PNG",
              "url": "https://adwatak.cloud/fr/tools/pdf-to-jpg"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Suppression Arrière-plan",
              "url": "https://adwatak.cloud/fr/tools/background-remover"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Image vers Texte (OCR)",
              "url": "https://adwatak.cloud/fr/tools/image-to-text"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Redimensionneur Image",
              "url": "https://adwatak.cloud/fr/tools/image-resizer"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Compresseur Image",
              "url": "https://adwatak.cloud/fr/tools/image-compressor"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Image vers PDF",
              "url": "https://adwatak.cloud/fr/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Miniatures YouTube",
              "url": "https://adwatak.cloud/fr/tools/youtube-thumbnail-downloader"
        },
        {
              "@type": "ListItem",
              "position": 17,
              "name": "Fusionneur PDF",
              "url": "https://adwatak.cloud/fr/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 18,
              "name": "Diviseur PDF",
              "url": "https://adwatak.cloud/fr/tools/pdf-splitter"
        },
        {
              "@type": "ListItem",
              "position": 19,
              "name": "Compresseur PDF",
              "url": "https://adwatak.cloud/fr/tools/pdf-compressor"
        },
        {
              "@type": "ListItem",
              "position": 20,
              "name": "PDF vers Word",
              "url": "https://adwatak.cloud/fr/tools/pdf-to-word"
        },
        {
              "@type": "ListItem",
              "position": 21,
              "name": "Calculateur d'Âge",
              "url": "https://adwatak.cloud/fr/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 22,
              "name": "Calculateur de Calories",
              "url": "https://adwatak.cloud/fr/tools/calorie-calculator"
        },
        {
              "@type": "ListItem",
              "position": 23,
              "name": "Analyseur Alimentaire",
              "url": "https://adwatak.cloud/fr/tools/food-calorie-analyzer"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Autres</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Autres</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Outils pratiques du quotidien — santé, cuisine, productivité et plus encore.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Tous les outils fonctionnent dans votre navigateur. Rien n'est envoyé à un serveur. Confidentialité garantie. <a href="/fr" style={{ color: "#2563eb" }}>← Retour à l'accueil</a></p>
      </div>
    </div>
  );
}
