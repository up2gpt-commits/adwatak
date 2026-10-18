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

  title: "Calculatrices — Prêts, TVA, Salaires",
  description: "Calculateurs financiers : prêt immobilier, prêt, EMI, intérêts composés, marge bénéficiaire, salaire EAU et Arabie saoudite, prix de l'or et devises.",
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
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Calculatrices Financières", "item": "https://adwatak.cloud/fr/category/calculators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Calculatrices Financières",
    numberOfItems: 16,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Calculateur Hypothécaire",
              "url": "https://adwatak.cloud/fr/tools/mortgage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Calculateur de Prêt",
              "url": "https://adwatak.cloud/fr/tools/loan-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Calculateur EMI",
              "url": "https://adwatak.cloud/fr/tools/emi-calculator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Intérêts Composés",
              "url": "https://adwatak.cloud/fr/tools/compound-interest"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Marge Bénéficiaire",
              "url": "https://adwatak.cloud/fr/tools/profit-margin"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Calculateur de Salaire EAU",
              "url": "https://adwatak.cloud/fr/tools/uae-salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Calculateur de Salaire",
              "url": "https://adwatak.cloud/fr/tools/salary-calculator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Prix de l'Or et des Devises",
              "url": "https://adwatak.cloud/fr/tools/gold-and-currency-prices"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Calculateur d'Échéances",
              "url": "https://adwatak.cloud/fr/tools/installment-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Calculateur de TVA",
              "url": "https://adwatak.cloud/fr/tools/vat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 11,
              "name": "Calculateur d'Or",
              "url": "https://adwatak.cloud/fr/tools/gold-calculator"
        },
        {
              "@type": "ListItem",
              "position": 12,
              "name": "Calculateur Auto",
              "url": "https://adwatak.cloud/fr/tools/car-installment"
        },
        {
              "@type": "ListItem",
              "position": 13,
              "name": "Durée Entre Dates",
              "url": "https://adwatak.cloud/fr/tools/date-duration"
        },
        {
              "@type": "ListItem",
              "position": 14,
              "name": "Poids Idéal",
              "url": "https://adwatak.cloud/fr/tools/ideal-weight"
        },
        {
              "@type": "ListItem",
              "position": 15,
              "name": "Calculateur de Pourcentage",
              "url": "https://adwatak.cloud/fr/tools/percentage-calculator"
        },
        {
              "@type": "ListItem",
              "position": 16,
              "name": "Calculateur de Salaire Saoudien",
              "url": "https://adwatak.cloud/fr/tools/saudi-salary-calculator"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Comment le calculateur de prêt calcule-t-il ma mensualité ?",
        acceptedAnswer: { "@type": "Answer", text: "Il applique la formule d'amortissement : mensualité = capital × (taux mensuel ÷ (1 − (1 + taux mensuel)^−mois)). Saisissez le montant, la durée en années et le taux annuel pour obtenir la mensualité et le total des intérêts sur toute la période." },
      },
      {
        "@type": "Question",
        name: "Quelle différence entre les calculateurs de salaire Émirats et Arabie saoudite ?",
        acceptedAnswer: { "@type": "Answer", text: "Le calculateur émirati déduit l'assurance sociale GPSSA le cas échéant, tandis que le saoudien applique le GOSI à 9,75% pour les nationaux et inclut l'indemnité de logement. Saisissez salaire de base et indemnités pour voir le net réel." },
      },
      {
        "@type": "Question",
        name: "Comment calculer une TVA de 15% sur un montant ?",
        acceptedAnswer: { "@type": "Answer", text: "Pour ajouter la TVA, multipliez par 1,15 ; pour l'extraire d'un total TTC, divisez par 1,15. Le calculateur de TVA affiche instantanément le montant HT, la taxe et le total, avec les taux courants de 5% et 15% et un taux personnalisé." },
      },
      {
        "@type": "Question",
        name: "Comment le calculateur d'intérêts composés fait-il croître mon épargne ?",
        acceptedAnswer: { "@type": "Answer", text: "Il utilise A = P × (1 + r/n)^(n×t), où P est le capital, r le taux annuel, n la fréquence de capitalisation et t les années. Saisissez montant, taux, durée et fréquence pour comparer aux intérêts simples et voir l'effet d'une capitalisation mensuelle ou annuelle." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Calculatrices Financières</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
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
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Questions fréquentes</h2>
        {[
          { q: "Comment le calculateur de prêt calcule-t-il ma mensualité ?", a: "Il applique la formule d'amortissement : mensualité = capital × (taux mensuel ÷ (1 − (1 + taux mensuel)^−mois)). Saisissez le montant, la durée en années et le taux annuel pour obtenir la mensualité et le total des intérêts sur toute la période." },
          { q: "Quelle différence entre les calculateurs de salaire Émirats et Arabie saoudite ?", a: "Le calculateur émirati déduit l'assurance sociale GPSSA le cas échéant, tandis que le saoudien applique le GOSI à 9,75% pour les nationaux et inclut l'indemnité de logement. Saisissez salaire de base et indemnités pour voir le net réel." },
          { q: "Comment calculer une TVA de 15% sur un montant ?", a: "Pour ajouter la TVA, multipliez par 1,15 ; pour l'extraire d'un total TTC, divisez par 1,15. Le calculateur de TVA affiche instantanément le montant HT, la taxe et le total, avec les taux courants de 5% et 15% et un taux personnalisé." },
          { q: "Comment le calculateur d'intérêts composés fait-il croître mon épargne ?", a: "Il utilise A = P × (1 + r/n)^(n×t), où P est le capital, r le taux annuel, n la fréquence de capitalisation et t les années. Saisissez montant, taux, durée et fréquence pour comparer aux intérêts simples et voir l'effet d'une capitalisation mensuelle ou annuelle." },
        ].map((f, i) => (
          <div key={i} style={{ border: "1px solid #f1f5f9", borderRadius: "12px", marginBottom: "8px", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", background: "#f8fafc", fontWeight: 600, fontSize: "0.95rem" }}>{f.q}</div>
            <div style={{ padding: "12px 14px", fontSize: "0.9rem", color: "#475569", lineHeight: 1.6 }}>{f.a}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
