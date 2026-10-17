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
  title: "Convertisseurs de Date, Devise, Unités et Température — Gratuit",
  description: "Convertissez des fichiers et des unités — PDF, images, devises et mesures.",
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
    </div>
  );
}
