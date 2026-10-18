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
  title: "Générateurs — QR, Codes-barres, Factures",
  description: "Générateurs gratuits et rapides : code QR, lien WhatsApp, mot de passe, facture, nombre et nom aléatoires, code-barres, lecteur QR et rédacteur d'essais par IA.",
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
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Le générateur de mots de passe est-il vraiment sûr, et combien de caractères choisir ?",
        acceptedAnswer: { "@type": "Answer", text: "Il s'exécute entièrement dans votre navigateur, aucune donnée n'est envoyée à un serveur. Utilisez au moins 16 caractères mêlant lettres, chiffres et symboles : l'espace de recherche atteint environ 94^16, ce qui rend le force brute impraticable même à des milliards d'essais par seconde." },
      },
      {
        "@type": "Question",
        name: "Quelle est la taille maximale de fichier acceptée par le Lecteur de QR Code ?",
        acceptedAnswer: { "@type": "Answer", text: "La plupart des lecteurs gratuits acceptent des images jusqu'à 5–10 Mo en PNG, JPG ou WEBP. Pour un décodage fiable, le code doit occuper au moins 60 % de l'image avec un éclairage uniforme, car le faible contraste et le flou sont les premières causes d'échec." },
      },
      {
        "@type": "Question",
        name: "Comment le Générateur de Factures crée-t-il le PDF, et mes données restent-elles privées ?",
        acceptedAnswer: { "@type": "Answer", text: "Le PDF est généré côté client en JavaScript puis téléchargé directement sur votre appareil ; les données client ne passent jamais par un serveur. Ajoutez un numéro de facture unique, une échéance et une TVA (ex. 20 %), et gardez une copie locale car vider le stockage du navigateur efface le brouillon." },
      },
      {
        "@type": "Question",
        name: "Le Générateur de Nombres Aléatoires peut-il produire des nombres uniques dans un intervalle ?",
        acceptedAnswer: { "@type": "Answer", text: "Oui, activez le mode sans répétition, définissez l'intervalle (ex. 1 à 100) et la quantité. Il utilise crypto.getRandomValues pour une répartition équitable, et la quantité ne peut dépasser la taille de l'intervalle : de 1 à 100, vous pouvez donc demander au maximum 100 nombres." },
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
      {/* thin-expansion-prose */}
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "12px" }}>{"Quelle famille de générateur choisir"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Les générateurs se répartissent en deux usages. Les outils de texte produisent un contenu à relire et à adapter : biographie, nom, pseudonyme, paragraphes d'accroche. Les outils de données fabriquent un élément technique exact, mot de passe, identifiant unique ou code-barres, dont la validité se vérifie par une règle et non par le jugement du lecteur. Savoir dans quelle catégorie tombe votre besoin évite d'attendre d'un outil ce qu'il ne sait pas faire."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Un bon réflexe consiste à définir d'abord le format attendu. Un mot de passe doit respecter une longueur et un jeu de caractères, un code-barres doit respecter une symbologie et un chiffre de contrôle, une biographie doit tenir dans un nombre de caractères imposé par la plateforme. Partir de la contrainte finale rend le choix de l'outil évident et le résultat directement utilisable."}</p>
        <h2 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "20px", marginBottom: "12px" }}>{"Relire et sécuriser ce qu'un générateur produit"}</h2>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Aucun générateur ne remplace une relecture, surtout pour un contenu nominatif ou commercial. Remplacez les formulations trop générales par des éléments vérifiables, ajustez le ton au public visé et supprimez les promesses que vous ne pouvez pas tenir. Pour un texte destiné à une page publique, vérifiez aussi l'orthographe des noms propres, car une coquille dans un titre coûte plus qu'une phrase maladroite."}</p>
        <p style={{ fontSize: "0.9rem", color: "#64748b", lineHeight: 1.7, marginBottom: "12px" }}>{"Pour les identifiants et les mots de passe, la sécurité repose sur le hasard réel de la génération et sur le fait de ne pas réutiliser le même secret ailleurs. Générez sur l'appareil, conservez le résultat dans un gestionnaire de mots de passe plutôt que dans une note, et ne le transmettez jamais par un canal non chiffré. Un code-barres, lui, n'a de valeur que si la symbologie correspond bien au lecteur qui l'analysera."}</p>
      </div>
      <div style={{ marginTop: "32px", padding: "24px", background: "white", borderRadius: "16px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 800, marginBottom: "16px" }}>Questions fréquentes</h2>
        {[
          { q: "Le générateur de mots de passe est-il vraiment sûr, et combien de caractères choisir ?", a: "Il s'exécute entièrement dans votre navigateur, aucune donnée n'est envoyée à un serveur. Utilisez au moins 16 caractères mêlant lettres, chiffres et symboles : l'espace de recherche atteint environ 94^16, ce qui rend le force brute impraticable même à des milliards d'essais par seconde." },
          { q: "Quelle est la taille maximale de fichier acceptée par le Lecteur de QR Code ?", a: "La plupart des lecteurs gratuits acceptent des images jusqu'à 5–10 Mo en PNG, JPG ou WEBP. Pour un décodage fiable, le code doit occuper au moins 60 % de l'image avec un éclairage uniforme, car le faible contraste et le flou sont les premières causes d'échec." },
          { q: "Comment le Générateur de Factures crée-t-il le PDF, et mes données restent-elles privées ?", a: "Le PDF est généré côté client en JavaScript puis téléchargé directement sur votre appareil ; les données client ne passent jamais par un serveur. Ajoutez un numéro de facture unique, une échéance et une TVA (ex. 20 %), et gardez une copie locale car vider le stockage du navigateur efface le brouillon." },
          { q: "Le Générateur de Nombres Aléatoires peut-il produire des nombres uniques dans un intervalle ?", a: "Oui, activez le mode sans répétition, définissez l'intervalle (ex. 1 à 100) et la quantité. Il utilise crypto.getRandomValues pour une répartition équitable, et la quantité ne peut dépasser la taille de l'intervalle : de 1 à 100, vous pouvez donc demander au maximum 100 nombres." },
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
