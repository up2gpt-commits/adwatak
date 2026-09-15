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
  title: "Autres",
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
];

export default function DailyCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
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
