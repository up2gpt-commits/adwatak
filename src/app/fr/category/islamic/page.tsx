import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/islamic",
    languages: {
      "ar": "https://adwatak.cloud/category/islamic",
      "fr": "https://adwatak.cloud/fr/category/islamic",
      "tr": "https://adwatak.cloud/tr/category/islamic",
      "id": "https://adwatak.cloud/id/category/islamic",
      "x-default": "https://adwatak.cloud/category/islamic"
    },
  },
  title: "Outils Islamiques",
  description: "Outils islamiques — Zakat, héritage, horaires de prière, Qibla et calendrier Hijri.",
};

const tools = [
  { title: "Calculateur d'Héritage", icon: "📜", href: "/fr/tools/inheritance-calculator", desc: "Répartition de l'héritage islamique (Faraïd)" },
  { title: "Calculateur de Zakat", icon: "🕌", href: "/fr/tools/zakat-calculator", desc: "Obligation annuelle de zakat de 2,5%" },
  { title: "Convertisseur de Date Hijri", icon: "📅", href: "/fr/tools/hijri-converter", desc: "Conversion de date hijri en grégorien" },
  { title: "Calculateur d'Âge", icon: "🎂", href: "/fr/tools/age-calculator", desc: "Calculer l'âge exact et le signe du zodiaque" },
  { title: "Direction de la Qibla", icon: "🧭", href: "/fr/tools/qibla-direction", desc: "Trouver la direction de la Qibla depuis votre emplacement" },
  { title: "Caméra Qibla", icon: "🕋", href: "/fr/tools/qibla-camera", desc: "Trouvez la Qibla avec la réalité augmentée" },
  { title: "Horaires de Prière", icon: "🕐", href: "/fr/tools/prayer-times", desc: "Horaires de prière selon votre emplacement" },
  { title: "Compteur de Tasbih", icon: "📿", href: "/fr/tools/tasbeeh-counter", desc: "Tasbih numérique pour le dhikr quotidien" },
  { title: "Calculateur d'Omra", icon: "🕋", href: "/fr/tools/umrah-calculator", desc: "Calculer les coûts de l'Omra et guide étape par étape" },
  { title: "Fidyah et Kaffarah", icon: "⚖️", href: "/fr/tools/fidyah-kaffarah", desc: "Calculer la Fidyah et la Kaffarah pour serment, Ramadan, Zhihar" },
];

export default function IslamicCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Outils Islamiques</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Outils islamiques — Zakat, héritage, horaires de prière, Qibla et calendrier Hijri.</p>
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
