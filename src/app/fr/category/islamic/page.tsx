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
  title: "Outils Islamiques — Prière, Qibla, Zakat",
  description: "Outils islamiques : calculateur d'héritage, zakat, convertisseur hégirien, calcul d'âge, direction et caméra Qibla, horaires de prière, tasbih et Omra.",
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
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Outils Islamiques", "item": "https://adwatak.cloud/fr/category/islamic" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Outils Islamiques",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Calculateur d'Héritage",
              "url": "https://adwatak.cloud/fr/tools/inheritance-calculator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Calculateur de Zakat",
              "url": "https://adwatak.cloud/fr/tools/zakat-calculator"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Convertisseur de Date Hijri",
              "url": "https://adwatak.cloud/fr/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Calculateur d'Âge",
              "url": "https://adwatak.cloud/fr/tools/age-calculator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Direction de la Qibla",
              "url": "https://adwatak.cloud/fr/tools/qibla-direction"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Caméra Qibla",
              "url": "https://adwatak.cloud/fr/tools/qibla-camera"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Horaires de Prière",
              "url": "https://adwatak.cloud/fr/tools/prayer-times"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Compteur de Tasbih",
              "url": "https://adwatak.cloud/fr/tools/tasbeeh-counter"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Calculateur d'Omra",
              "url": "https://adwatak.cloud/fr/tools/umrah-calculator"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Fidyah et Kaffarah",
              "url": "https://adwatak.cloud/fr/tools/fidyah-kaffarah"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Comment le calculateur de Zakat calcule-t-il la zakat sur l'argent et l'or ?",
        acceptedAnswer: { "@type": "Answer", text: "La zakat est de 2,5 % des biens atteignant le nisab et ayant accompli une année lunaire. Le nisab équivaut à 85 g d'or ou 595 g d'argent. Saisissez vos actifs zakataires, déduisez les dettes exigibles, puis multipliez le net par 0,025." },
      },
      {
        "@type": "Question",
        name: "Comment l'outil Direction de la Qibla trouve-t-il l'angle correct depuis ma position ?",
        acceptedAnswer: { "@type": "Answer", text: "Il calcule le cap orthodromique entre vos coordonnées et la Kaaba (21,4225°N, 39,8262°E) via la formule de Haversine, puis affiche l'écart au nord vrai. Utilisez la Caméra Qibla pour aligner la flèche, en calibrant l'appareil loin du métal." },
      },
      {
        "@type": "Question",
        name: "Quelle est la différence entre Fidya et Kaffara dans le calculateur Fidya & Kaffara ?",
        acceptedAnswer: { "@type": "Answer", text: "La Fidya s'applique par jeûne manqué avec excuse permanente comme une maladie chronique : nourrir un pauvre d'un mudd de nourriture. La Kaffara pour rupture du Ramadan sans excuse : jeûner deux mois consécutifs, nourrir soixante pauvres ou affranchir un esclave. Le calculateur compte selon la cause." },
      },
      {
        "@type": "Question",
        name: "Quelle est la précision du convertisseur hégirien pour les dates grégoriennes ?",
        acceptedAnswer: { "@type": "Answer", text: "Il utilise le calendrier hégirien arithmétique (al-Khwarizmi) de 354,367 jours en moyenne, via le numéro de jour julien. Le résultat peut différer d'un jour du calendrier lunaire observé ; vérifiez l'observation locale du croissant pour les fêtes religieuses." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Outils Islamiques</span>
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Comment choisir le bon outil islamique selon votre besoin"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Chaque situation appelle une réponse différente. Pour savoir quel impôt religieux s'applique à votre épargne, le calculateur de zakat retient le taux de 2,5 % dès que le patrimoine dépasse le nisab, soit l'équivalent de 85 grammes d'or. Pour répartir une succession entre héritiers, le calculateur de Faraïd applique les parts fixées par la loi coranique, puis ajuste le reste au moyen des droits des proches. Identifier d'abord la question juridique évite de confondre deux calculs voisins."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Les outils de temps et d'orientation forment une seconde famille. La direction de la Qibla donne un angle par rapport au nord vrai à partir de vos coordonnées, tandis que la caméra superpose une flèche à l'image captée par l'appareil. Le convertisseur de date hijri et les horaires de prière servent au quotidien, et le compteur de tasbih accompagne le dhikr sans détour par une connexion. Les calculateurs d'Omra et de Fidyah relèvent, eux, de la préparation d'un voyage ou d'une compensation."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Précision des résultats et précautions d'usage"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Ces outils appliquent des formules arithmétiques reproductibles : le convertisseur hijri repose sur l'année lunaire moyenne de 354,367 jours et le calcul de Qibla sur la distance orthodromique jusqu'à la Kaaba. Un résultat est donc vérifiable, mais il ne remplace pas l'avis d'un savant ou d'un spécialiste pour le partage successoral, la zakat sur des biens complexes ou les questions de divorce."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Vérifiez toujours les valeurs saisies avant d'interpréter un total : une dette oubliée fausse la base imposable, une date approximative décale un horaire, et une autorisation de localisation refusée empêche le calcul de la Qibla. Pour les fêtes religieuses, fiez-vous à l'observation locale du croissant plutôt qu'à la seule conversion, car le calendrier observé peut différer d'un jour du calendrier arithmétique."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Questions fréquentes</h2>
        {[
          { q: "Comment le calculateur de Zakat calcule-t-il la zakat sur l'argent et l'or ?", a: "La zakat est de 2,5 % des biens atteignant le nisab et ayant accompli une année lunaire. Le nisab équivaut à 85 g d'or ou 595 g d'argent. Saisissez vos actifs zakataires, déduisez les dettes exigibles, puis multipliez le net par 0,025." },
          { q: "Comment l'outil Direction de la Qibla trouve-t-il l'angle correct depuis ma position ?", a: "Il calcule le cap orthodromique entre vos coordonnées et la Kaaba (21,4225°N, 39,8262°E) via la formule de Haversine, puis affiche l'écart au nord vrai. Utilisez la Caméra Qibla pour aligner la flèche, en calibrant l'appareil loin du métal." },
          { q: "Quelle est la différence entre Fidya et Kaffara dans le calculateur Fidya & Kaffara ?", a: "La Fidya s'applique par jeûne manqué avec excuse permanente comme une maladie chronique : nourrir un pauvre d'un mudd de nourriture. La Kaffara pour rupture du Ramadan sans excuse : jeûner deux mois consécutifs, nourrir soixante pauvres ou affranchir un esclave. Le calculateur compte selon la cause." },
          { q: "Quelle est la précision du convertisseur hégirien pour les dates grégoriennes ?", a: "Il utilise le calendrier hégirien arithmétique (al-Khwarizmi) de 354,367 jours en moyenne, via le numéro de jour julien. Le résultat peut différer d'un jour du calendrier lunaire observé ; vérifiez l'observation locale du croissant pour les fêtes religieuses." },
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
