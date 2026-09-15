import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://adwatak.cloud/fr/category/dev",
    languages: {
      "ar": "https://adwatak.cloud/category/dev",
      "fr": "https://adwatak.cloud/fr/category/dev",
      "tr": "https://adwatak.cloud/tr/category/dev",
      "id": "https://adwatak.cloud/id/category/dev",
      "x-default": "https://adwatak.cloud/category/dev"
    },
  },
  title: "Outils Développeur",
  description: "Outils pour développeurs — JSON, encodage, hachage, SEO et débogage.",
};

const tools = [
  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter", desc: "Formater, valider et minifier JSON" },
  { title: "Encodeur Base64", icon: "📦", href: "/fr/tools/base64-encoder", desc: "Encoder et décoder des chaînes Base64" },
  { title: "Générateur de Hachage", icon: "🔑", href: "/fr/tools/hash-generator", desc: "MD5, SHA-1, SHA-256, SHA-512" },
  { title: "Audit SEO", icon: "🔍", href: "/fr/tools/seo-audit", desc: "Analyse SEO gratuite de site web" },
  { title: "Minificateur CSS", icon: "🎨", href: "/fr/tools/css-minifier", desc: "Minifier et formater le code CSS" },
  { title: "Recherche IP", icon: "🌐", href: "/fr/tools/ip-lookup", desc: "Informations sur n'importe quelle adresse IP" },
  { title: "Générateur UUID", icon: "🆔", href: "/fr/tools/uuid-generator", desc: "Générer des identifiants UUID v4/v7" },
  { title: "Outil de Chiffrement", icon: "🔐", href: "/fr/tools/encryption-tool", desc: "Chiffrer et déchiffrer du texte en toute sécurité" },
  { title: "Éditeur Markdown", icon: "📝", href: "/fr/tools/markdown-editor", desc: "Écrire en Markdown avec aperçu en direct" },
  { title: "Générateur de Contenu SEO", icon: "📝", href: "/fr/tools/seo-content-generator", desc: "Générer du contenu optimisé pour le SEO" },
  { title: "Recherche de Mots-clés", icon: "💻", href: "/fr/tools/keyword-research", desc: "Recherchez des mots-clés SEO" },
  { title: "Encodeur/Décodeur", icon: "💻", href: "/fr/tools/encoder", desc: "Encodez et décodez du texte" },
];

export default function DevCategory() {
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "32px 16px" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "8px" }}>📂 Outils Développeur</h1>
      <p style={{ color: "#64748b", marginBottom: "32px", fontSize: "1.1rem" }}>Outils pour développeurs — JSON, encodage, hachage, SEO et débogage.</p>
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
