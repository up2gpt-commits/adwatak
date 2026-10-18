import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/converters",
    languages: {
      "ar": "https://adwatak.cloud/category/converters",
      "fr": "https://adwatak.cloud/fr/category/converters",
      "tr": "https://adwatak.cloud/tr/category/converters",
      "id": "https://adwatak.cloud/id/category/converters",
      "x-default": "https://adwatak.cloud/category/converters"
    },
  },
  title: "Convertisseurs — Date, Devise, Unités",
  description: "Convertisseurs : fusionner PDF, image en PDF, unités, couleurs, hégirien-grégorien, devises, pixels, température et fuseaux horaires au même endroit.",
};

const tools = [
  { title: "Fusionneur PDF", icon: "📎", href: "/fr/tools/pdf-merger", desc: "Combiner plusieurs PDF en un seul" },
  { title: "Image en PDF", icon: "📄", href: "/fr/tools/image-to-pdf", desc: "Convertir des images en PDF" },
  { title: "Convertisseur d'Unités", icon: "📏", href: "/fr/tools/unit-converter", desc: "Longueur, poids, température, volume" },
  { title: "Convertisseur de Couleurs", icon: "🎨", href: "/fr/tools/color-converter", desc: "HEX ↔ RVB ↔ TSL avec aperçu" },
  { title: "Convertisseur Hijri", icon: "🔄", href: "/fr/tools/hijri-converter", desc: "Convertissez entre Hijri et Grégorien" },
  { title: "Convertisseur de Devises", icon: "🔄", href: "/fr/tools/currency-converter", desc: "Convertissez les devises en temps réel" },
  { title: "Convertisseur Pixel", icon: "🔄", href: "/fr/tools/pixel-converter", desc: "Convertissez pixels en centimètres" },
  { title: "Convertisseur Température", icon: "🔄", href: "/fr/tools/temperature-converter", desc: "Convertissez entre Celsius, Fahrenheit, Kelvin" },
  { title: "Convertisseur Fuseau Horaire", icon: "🔄", href: "/fr/tools/timezone-converter", desc: "Convertissez les fuseaux horaires" },
];

export default function ConvertersCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Convertisseurs", "item": "https://adwatak.cloud/fr/category/converters" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Convertisseurs",
    numberOfItems: 9,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Fusionneur PDF",
              "url": "https://adwatak.cloud/fr/tools/pdf-merger"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Image en PDF",
              "url": "https://adwatak.cloud/fr/tools/image-to-pdf"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Convertisseur d'Unités",
              "url": "https://adwatak.cloud/fr/tools/unit-converter"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Convertisseur de Couleurs",
              "url": "https://adwatak.cloud/fr/tools/color-converter"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Convertisseur Hijri",
              "url": "https://adwatak.cloud/fr/tools/hijri-converter"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Convertisseur de Devises",
              "url": "https://adwatak.cloud/fr/tools/currency-converter"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Convertisseur Pixel",
              "url": "https://adwatak.cloud/fr/tools/pixel-converter"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Convertisseur Température",
              "url": "https://adwatak.cloud/fr/tools/temperature-converter"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Convertisseur Fuseau Horaire",
              "url": "https://adwatak.cloud/fr/tools/timezone-converter"
        }
  ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Comment convertir avec précision entre dates hégirienne et grégorienne ?",
        acceptedAnswer: { "@type": "Answer", text: "Utilisez le convertisseur Hégire ↔ Grégorien basé sur le calendrier Umm al-Qura. Saisissez la date complète (jour/mois/année) pour obtenir l'équivalent instantanément. La conversion est arithmétique, non estimée, mais les différences d'observation lunaire peuvent décaler d'un jour (±1) ; vérifiez avant les dates officielles." },
      },
      {
        "@type": "Question",
        name: "Quelle formule est utilisée pour convertir les températures ?",
        acceptedAnswer: { "@type": "Answer", text: "Formules : Celsius vers Fahrenheit = (°C × 9/5) + 32 ; Fahrenheit vers Celsius = (°F − 32) × 5/9 ; Kelvin = °C + 273,15. L'outil les applique avec une précision décimale et gère la conversion à trois sens entre Celsius, Fahrenheit et Kelvin sans arrondi intermédiaire." },
      },
      {
        "@type": "Question",
        name: "Puis-je fusionner plusieurs images en un seul PDF ?",
        acceptedAnswer: { "@type": "Answer", text: "Oui. L'outil Image to PDF accepte JPG, PNG et WebP et transforme chaque image en une page selon l'ordre de téléversement. Ordonnez les fichiers avant la conversion, car l'ordre définit la séquence des pages, puis téléchargez un PDF unique prêt à imprimer." },
      },
      {
        "@type": "Question",
        name: "Comment convertir les fuseaux horaires avec l'heure d'été ?",
        acceptedAnswer: { "@type": "Answer", text: "Saisissez l'heure, choisissez les fuseaux source et cible ; l'outil utilise la base IANA et calcule automatiquement le décalage UTC, heure d'été incluse. Exemple : 12:00 à Riyad (UTC+3) = 09:00 à Londres en été (UTC+1). Vérifiez les dates proches des changements d'heure." },
      },
    ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Convertisseurs</span>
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
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Convertisseurs</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Convertissez des fichiers et des unités — PDF, images, devises et mesures.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Toutes les conversions sont effectuées dans votre navigateur. Rien n'est envoyé à un serveur. Confidentialité garantie. <a href="/fr" style={{ color: "#2563eb" }}>← Retour à l'accueil</a></p>
      </div>
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Quel convertisseur choisir pour chaque tâche"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Le Fusionneur PDF et Image en PDF traitent des fichiers : le premier assemble des documents existants, le second fabrique un document à partir de photos ou de scans. Si votre problème concerne un ordre de pages ou une taille d'impression, vous êtes dans cette famille documentaire. Le Convertisseur d'Unités et le Convertisseur Température, eux, répondent à une mesure : longueur, poids, volume ou degré, avec des facteurs fixes qu'il suffit d'appliquer."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Les convertisseurs de représentation travaillent sur des codes. Le Convertisseur de Couleurs traduit HEX, RVB et TSL avec aperçu ; le Convertisseur Pixel passe des pixels aux centimètres selon la résolution ; le Convertisseur Hijri et le Convertisseur Fuseau Horaire déplacent une date ou une heure sans changer l'instant. Le Convertisseur de Devises est le seul dont le résultat dépend d'un taux extérieur et daté, à vérifier au moment du paiement."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Erreurs fréquentes et vérifications utiles"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Avant de fusionner des PDF, vérifiez l'orientation et la taille des pages, sinon le document alternera portraits et paysages ; l'ordre d'ajout est celui du fichier final. Pour les images, convertir en PDF ne restaure ni les détails perdus par compression ni la netteté d'un scan. Le Convertisseur Pixel n'a de sens qu'avec une résolution connue : un pouce vaut 2,54 cm, donc 960 pixels donnent 25,4 cm à 96 ppp et 8,13 cm à 300 ppp."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"En couleur, HEX, RVB et TSL décrivent la même teinte à l'écran, mais aucune ne garantit le rendu en quadrichromie : pour un logo imprimé, demandez une valeur CMJN à l'imprimeur. Pour les devises, le taux affiché n'est pas le taux appliqué, car les banques prennent une marge ; conservez la date du taux pour justifier un budget. Pour les fuseaux, les changements d'heure ne tombent pas aux mêmes dates selon les pays, donc vérifiez la date convertie."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Questions fréquentes</h2>
        {[
          { q: "Comment convertir avec précision entre dates hégirienne et grégorienne ?", a: "Utilisez le convertisseur Hégire ↔ Grégorien basé sur le calendrier Umm al-Qura. Saisissez la date complète (jour/mois/année) pour obtenir l'équivalent instantanément. La conversion est arithmétique, non estimée, mais les différences d'observation lunaire peuvent décaler d'un jour (±1) ; vérifiez avant les dates officielles." },
          { q: "Quelle formule est utilisée pour convertir les températures ?", a: "Formules : Celsius vers Fahrenheit = (°C × 9/5) + 32 ; Fahrenheit vers Celsius = (°F − 32) × 5/9 ; Kelvin = °C + 273,15. L'outil les applique avec une précision décimale et gère la conversion à trois sens entre Celsius, Fahrenheit et Kelvin sans arrondi intermédiaire." },
          { q: "Puis-je fusionner plusieurs images en un seul PDF ?", a: "Oui. L'outil Image to PDF accepte JPG, PNG et WebP et transforme chaque image en une page selon l'ordre de téléversement. Ordonnez les fichiers avant la conversion, car l'ordre définit la séquence des pages, puis téléchargez un PDF unique prêt à imprimer." },
          { q: "Comment convertir les fuseaux horaires avec l'heure d'été ?", a: "Saisissez l'heure, choisissez les fuseaux source et cible ; l'outil utilise la base IANA et calcule automatiquement le décalage UTC, heure d'été incluse. Exemple : 12:00 à Riyad (UTC+3) = 09:00 à Londres en été (UTC+1). Vérifiez les dates proches des changements d'heure." },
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
