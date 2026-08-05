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
  title: "Daily Tools — Adawatak",
  description: "BMI calculator, stopwatch, social character counter. Useful everyday tools.",
};

const tools = [
  { title: "Calculateur IMC", icon: "⚖️", href: "/fr/tools/bmi-calculator", desc: "Indice de Masse Corporelle" },
  { title: "Chronomètre", icon: "⏱️", href: "/fr/tools/stopwatch", desc: "Chronomètre avec tours" },
  { title: "Répulsif Moustique", icon: "🦟", href: "/fr/tools/mosquito-repellent", desc: "Haute fréquence 15 kHz" },
  { title: "Suppresseur de Silence", icon: "🔇", href: "/fr/tools/silence-remover", desc: "Supprimez ou raccourcissez le silence des podcasts" },
  { title: "Suppresseur de Silence Vidéo", icon: "🎬", href: "/fr/tools/video-silence-remover", desc: "Supprimez les silences des vidéos — MP4 haute qualité" },
  { title: "Compteur Caractères", icon: "📱", href: "/fr/tools/social-character-counter", desc: "Twitter, Instagram, TikTok" },
  { title: "Calculateur d'Ovulation", icon: "💡", href: "/fr/tools/ovulation-calculator", desc: "Suivez votre fenêtre de fertilité" },
  { title: "Calculateur de Grossesse", icon: "🤰", href: "/fr/tools/pregnancy-calculator", desc: "Date d'accouchement et semaine" },
  { title: "Convertisseur Word en PDF", icon: "📄", href: "/fr/tools/word-to-pdf", desc: "Convertissez vos .docx en PDF" },
  { title: "Convertisseur PDF en JPG/PNG", icon: "🖼️", href: "/fr/tools/pdf-to-jpg", desc: "Convertissez vos pages PDF en images" },
];

export default function DailyCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>🌟 Daily Tools</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Simple and useful tools for your everyday needs.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>All tools run 100% in your browser — no uploads, no servers. Your data stays on your device. <a href="/en" style={{ color: "#2563eb" }}>← Back to Home</a></p>
      </div>
    </div>
  );
}
