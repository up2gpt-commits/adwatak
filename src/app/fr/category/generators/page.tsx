import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/generators",
    languages: {
      "ar": "https://adwatak.cloud/category/generators",
      "fr": "https://adwatak.cloud/fr/category/generators",
      "tr": "https://adwatak.cloud/tr/category/generators",
      "id": "https://adwatak.cloud/id/category/generators",
      "x-default": "https://adwatak.cloud/category/generators"
    },
  },
  title: "Générateurs QR Code, Codes-barres, Mots de Passe et Factures",
  description: "Générez codes QR, mots de passe, factures, codes-barres et nombres aléatoires.",
};

const tools = [
  { title: "Générateur de Code QR", icon: "🔳", href: "/fr/tools/qr-generator", desc: "Générer des codes QR à partir d'URL ou de texte" },
  { title: "Lien WhatsApp", icon: "💬", href: "/fr/tools/whatsapp-link", desc: "Liens de discussion directs avec message pré-rempli" },
  { title: "Générateur de Mot de Passe", icon: "🔐", href: "/fr/tools/password-generator", desc: "Générer des mots de passe aléatoires sécurisés" },
  { title: "Générateur de Facture", icon: "🧾", href: "/fr/tools/invoice-generator", desc: "Créateur de factures professionnelles" },
  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number", desc: "Nombres aléatoires dans n'importe quelle plage" },
  { title: "Générateur de Noms", icon: "👤", href: "/fr/tools/name-generator", desc: "Générer des noms arabes et anglais" },
  { title: "Générateur de Code-Barres", icon: "📊", href: "/fr/tools/barcode-generator", desc: "Créer des codes-barres pour les produits" },
  { title: "Lecteur QR Code", icon: "⚙️", href: "/fr/tools/qr-reader", desc: "Lisez les codes QR depuis le navigateur" },
  { title: "Rédacteur IA", icon: "⚙️", href: "/fr/tools/ai-essay-writer", desc: "Rédigez des articles avec l'IA" },
  { title: "Créateur de Signature", icon: "⚙️", href: "/fr/tools/signature-maker", desc: "Créez une signature numérique professionnelle — dessinez ou tapez votre signature et téléchargez en PNG transparent gratuit" },
];

export default function GeneratorsCategory() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://adwatak.cloud/fr" },
      { "@type": "ListItem", "position": 2, "name": "Générateurs", "item": "https://adwatak.cloud/fr/category/generators" },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Générateurs",
    numberOfItems: 10,
    itemListElement: [
        {
              "@type": "ListItem",
              "position": 1,
              "name": "Générateur de Code QR",
              "url": "https://adwatak.cloud/fr/tools/qr-generator"
        },
        {
              "@type": "ListItem",
              "position": 2,
              "name": "Lien WhatsApp",
              "url": "https://adwatak.cloud/fr/tools/whatsapp-link"
        },
        {
              "@type": "ListItem",
              "position": 3,
              "name": "Générateur de Mot de Passe",
              "url": "https://adwatak.cloud/fr/tools/password-generator"
        },
        {
              "@type": "ListItem",
              "position": 4,
              "name": "Générateur de Facture",
              "url": "https://adwatak.cloud/fr/tools/invoice-generator"
        },
        {
              "@type": "ListItem",
              "position": 5,
              "name": "Nombre Aléatoire",
              "url": "https://adwatak.cloud/fr/tools/random-number"
        },
        {
              "@type": "ListItem",
              "position": 6,
              "name": "Générateur de Noms",
              "url": "https://adwatak.cloud/fr/tools/name-generator"
        },
        {
              "@type": "ListItem",
              "position": 7,
              "name": "Générateur de Code-Barres",
              "url": "https://adwatak.cloud/fr/tools/barcode-generator"
        },
        {
              "@type": "ListItem",
              "position": 8,
              "name": "Lecteur QR Code",
              "url": "https://adwatak.cloud/fr/tools/qr-reader"
        },
        {
              "@type": "ListItem",
              "position": 9,
              "name": "Rédacteur IA",
              "url": "https://adwatak.cloud/fr/tools/ai-essay-writer"
        },
        {
              "@type": "ListItem",
              "position": 10,
              "name": "Créateur de Signature",
              "url": "https://adwatak.cloud/fr/tools/signature-maker"
        }
  ],
  };
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-500 mb-4">
        <a href="/fr" className="hover:text-blue-600">Accueil</a>
        <span>›</span>
        <span className="text-gray-700">Générateurs</span>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Générateurs</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Générez codes QR, mots de passe, factures, codes-barres et nombres aléatoires.</p>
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
        <p style={{ fontSize: "0.9rem", color: "#64748b" }}>Tout est généré dans votre navigateur. Rien n'est envoyé à un serveur. Confidentialité garantie. <a href="/fr" style={{ color: "#2563eb" }}>← Retour à l'accueil</a></p>
      </div>
    </div>
  );
}
