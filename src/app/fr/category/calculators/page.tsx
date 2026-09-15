import type { Metadata } from "next";

export const metadata: Metadata = {
    alternates: {
      canonical: "https://adwatak.cloud/fr/category/calculators",
      languages: {
        "ar": "https://adwatak.cloud/category/calculators",
        "en": "https://adwatak.cloud/en/category/calculators",
        "tr": "https://adwatak.cloud/tr/category/calculators",
        "id": "https://adwatak.cloud/id/category/calculators",
        "fr": "https://adwatak.cloud/fr/category/calculators",
        "x-default": "https://adwatak.cloud/category/calculators"
      },
    },

  title: "Calculatrices Financières",
  description: "Calculez prêts, hypothèques, salaires et intérêts avec nos calculatrices financières gratuites.",
};

const tools = [
  { title: "Calculateur Hypothécaire", icon: "🏠", href: "/fr/tools/mortgage-calculator", desc: "Paiements mensuels et calendrier d'amortissement" },
  { title: "Calculateur de Prêt", icon: "💰", href: "/fr/tools/loan-calculator", desc: "Paiement de prêt personnel et intérêts" },
  { title: "Calculateur EMI", icon: "🧮", href: "/fr/tools/emi-calculator", desc: "Calculateur de mensualités équivalentes (EMI)" },
  { title: "Intérêts Composés", icon: "📈", href: "/fr/tools/compound-interest", desc: "Croissance de l'investissement avec intérêts composés" },
  { title: "Marge Bénéficiaire", icon: "📐", href: "/fr/tools/profit-margin", desc: "Calculer la marge et la majoration" },
  { title: "Calculateur de Salaire EAU", icon: "🇦🇪", href: "/fr/tools/uae-salary-calculator", desc: "Salaire net après déductions retraite et assurance chômage" },
  { title: "Calculateur de Salaire", icon: "💵", href: "/fr/tools/salary-calculator", desc: "Salaire brut en net après déductions" },
  { title: "Prix de l'Or et des Devises", icon: "🧮", href: "/fr/tools/gold-and-currency-prices", desc: "Prix de l'or en direct en USD, SAR et EGP avec un tableau des taux de change arabes et mondiaux" },
  { title: "Calculateur d'Échéances", icon: "🧮", href: "/fr/tools/installment-calculator", desc: "Calculez les mensualités pour tout type de prêt" },
  { title: "Calculateur de TVA", icon: "🧮", href: "/fr/tools/vat-calculator", desc: "Calculez la TVA, prix HT et TTC" },
  { title: "Calculateur d'Or", icon: "🧮", href: "/fr/tools/gold-calculator", desc: "Calculez la valeur de l'or selon le poids et le carat" },
  { title: "Calculateur Auto", icon: "🧮", href: "/fr/tools/car-installment", desc: "Calculez les mensualités de financement automobile" },
  { title: "Durée Entre Dates", icon: "🧮", href: "/fr/tools/date-duration", desc: "Calculez la durée exacte entre deux dates" },
  { title: "Poids Idéal", icon: "🧮", href: "/fr/tools/ideal-weight", desc: "Calculez votre poids idéal selon votre taille" },
  { title: "Calculateur de Pourcentage", icon: "🧮", href: "/fr/tools/percentage-calculator", desc: "Calculez des pourcentages facilement" },
  { title: "Calculateur de Salaire Saoudien", icon: "🧮", href: "/fr/tools/saudi-salary-calculator", desc: "Calculez votre salaire net en Arabie Saoudite avec les déductions GOSI et Saned — gratuit, sans inscription" },
];

export default function CalculatorsCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Calculatrices Financières</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Calculez prêts, hypothèques, salaires et intérêts avec nos calculatrices financières gratuites.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Tous les calculs sont effectués dans votre navigateur. Rien n'est envoyé à un serveur. Confidentialité garantie. <a href="/fr" style={{ color: "#2563eb" }}>← Retour à l'accueil</a></p>
      </div>
    </div>
  );
}
