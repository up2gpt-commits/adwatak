"use client";
import { useState, useRef } from "react";
import QRCode from "qrcode";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

const faqs = [
  {
    "question": "Qu'est-ce qu'un code QR ?",
    "answer": "Code Quick Response — un code-barres 2D lisible par les smartphones et les scanners. Stocke des URL, du texte, des informations de contact, des identifiants Wi-Fi, etc. Les codes QR peuvent contenir jusqu'à 4 296 caractères alphanumériques ou 2 953 octets de données binaires."
  },
  {
    "question": "Comment scanner un code QR ?",
    "answer": "Most smartphones: open camera app, point at QR code. iPhone: Camera app detects automatically. Android: Google Lens or Camera app. No separate app needed on modern phones. Third-party scanners offer more features (history, export)."
  },
  {
    "question": "Les codes QR peuvent-ils avoir des couleurs ?",
    "answer": "Oui — mais assurez-vous du contraste. Du sombre sur clair est la norme (noir sur blanc). L'inverse (blanc sur noir) fonctionne. Les codes QR colorés exigent un contraste suffisant — un bleu clair sur bleu foncé fonctionne, un pastel sur blanc non. Contraste élevé = scan rapide."
  },
  {
    "question": "Quelle quantité de données un code QR peut-il contenir ?",
    "answer": "Version 40 (la plus grande) : 4 296 caractères alphanumériques, 7 089 chiffres, 2 953 octets, ou 1 817 caractères chinois (mode Kanji). Pour les URL, restez sous 500 caractères pour des codes plus petits et un scan plus rapide."
  },
  {
    "question": "Quelle est la différence entre les versions de QR code ?",
    "answer": "De la version 1 (21×21 modules, 25 caractères) à la version 40 (177×177 modules, 4 296 caractères). Chaque version ajoute 4 modules par côté. Version plus élevée = plus de données = code plus grand et plus complexe. La correction d'erreurs influence aussi la taille."
  },
  {
    "question": "Qu'est-ce que la correction d'erreur ?",
    "answer": "Les codes QR intègrent une correction d'erreurs Reed-Solomon. Niveaux : L (7 % de tolérance aux dommages), M (15 %), Q (25 %), H (30 %). Pour la publicité, utilisez L ou M. Pour l'industriel/le médical, utilisez H. Plus de correction = code QR plus grand mais plus résistant aux dégradations."
  },
  {
    "question": "Pourquoi utiliser un générateur de code QR ?",
    "answer": "Pour que vos clients n'aient plus à saisir de longues URL manuellement. Un scan ouvre votre site, compose votre numéro ou connecte à votre Wi-Fi. Les codes QR renforcent l'engagement — les restaurants ont constaté plus de 40 % de vues de menu après leur bascule vers le QR. Ils sont aussi sans contact (hygiéniques)."
  },
  {
    "question": "QR vs barcode?",
    "answer": "Code-barres : lignes verticales, numérique uniquement (12-25 chiffres), lecture dans un seul sens. QR : carré avec 3 motifs de position, alphanumérique + binaire + kanji, lecture dans les deux sens. Le QR est plus rapide, contient 100 fois plus de données et fonctionne avec n'importe quelle caméra."
  },
  {
    "question": "Les codes QR sont-ils sécurisés ?",
    "answer": "Les codes QR ne sont que des conteneurs de données. Le risque réside dans ce que vous scannez : les attaques de « QRishing » remplacent les autocollants QR légitimes par des QR malveillants. Prévisualisez toujours l'URL avant de l'ouvrir. Notre outil génère des codes QR propres et standardisés pour une utilisation en toute sécurité."
  },
  {
    "question": "Les codes QR peuvent-ils expirer ?",
    "answer": "L'image QR n'expire jamais — c'est un encodage statique de vos données. Mais si l'URL vers laquelle elle pointe change ou si le lien est rompu, le QR devient inutile. Pour les codes QR dynamiques pouvant être mis à jour, utilisez un raccourcisseur d'URL comme intermédiaire."
  },
  {
    "question": "Quelle est la taille minimale d'un code QR pour l'impression ?",
    "answer": "Au minimum 2×2 cm (0,8 pouce) pour l'impression. Plus grand = scan plus facile. Pour les écrans, 1×1 cm suffit. Testez toujours le scan depuis la distance de visionnage prévue avant impression en série. Un faible contraste ou des surfaces brillantes peuvent nécessiter des tailles plus grandes."
  },
  {
    "question": "Comment suivre les scans QR ?",
    "answer": "Utilisez une URL courte (bit.ly ou un lien de suivi) plutôt que l'URL directe. Le QR encode l'URL courte, qui redirige avec des données analytiques. Vous pouvez ainsi suivre le nombre de scans, la localisation, le type d'appareil et l'heure. Sans suivi, vous ne saurez pas combien de personnes ont scanné."
  }
];

const relatedTools = [
  { title: "Lien WhatsApp", icon: "💬", href: "/fr/tools/whatsapp-link" },
  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },
  { title: "Générateur de Factures", icon: "🧾", href: "/fr/tools/invoice-generator" },
  { title: "Encodeur Base64", icon: "🔄", href: "/fr/tools/base64-encoder" },
  { title: "Générateur de Noms", icon: "👤", href: "/fr/tools/name-generator" },
  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number" },
];

const seoContent = [
  "Générez des codes QR gratuits en ligne instantanément. Aucune inscription, aucun téléchargement, aucun suivi. Fonctionne entièrement dans votre navigateur grâce à la génération de codes QR côté client — vos données ne quittent jamais votre appareil.",
  "Créez des codes QR pour URLs, texte, numéros de téléphone, SMS, réseaux Wi-Fi et vCards. Téléchargez en images PNG haute qualité, prêtes pour l'impression, le web ou les réseaux sociaux.",
  "Notre générateur de codes QR utilise la bibliothèque standard qrcode et crée des codes QR entièrement conformes avec correction d'erreurs Reed-Solomon. Chaque code passe toutes les validations standard des lecteurs QR."
];

export default function Client() {
  const [url, setUrl] = useState("https://adwatak.cloud");
  const [size, setSize] = useState("200");
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function generate() {
    if (!url.trim()) {
      setError("Please enter a URL or text");
      return;
    }
    setError("");
    try {
      const dataUrl = await QRCode.toDataURL(url.trim(), {
        width: parseInt(size),
        margin: 2,
        color: { dark: "#000000", light: "#ffffff" },
        errorCorrectionLevel: "M",
      });
      setQrDataUrl(dataUrl);
    } catch (err) {
      setError("Failed to generate QR code. Please try a shorter text.");
    }
  }

  const schemaName = "Générateur QR Code";
  const schemaDesc = "En ligne gratuit QR Code Generator - create QR codes for URLs, text, and more";
  const schemaUrl = "https://adwatak.cloud/fr/tools/qr-generator";

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, "fr", "Utility")} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema([{ name: "Accueil", url: "https://adwatak.cloud/fr" }, { name: "Développement", url: "https://adwatak.cloud/fr/category/generators" }, { name: "Générateur QR Code", url: schemaUrl }])} />
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{ name: "Ouvrir l'outil", text: "Navigate to this tool page on Adwatak" }, { name: "Entrez vos données", text: "Remplissez les champs requis" }, { name: "Obtenez les résultats", text: "Cliquez sur le bouton Calculer ou Générer" }, { name: "Utilisez ou partagez", text: "Copiez, téléchargez ou partagez les résultats" }], "moins d'une minute", "fr")} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

      <Breadcrumb category="Générateurs" categorySlug="developer-tools" toolName="Générateur de code QR" />
      
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6 dark:bg-gray-800 dark:border-gray-700">
        <h1 className="text-2xl font-extrabold mb-1 dark:text-white">📱 QR Code Generator</h1>
        <p className="text-sm text-gray-500 mb-6 dark:text-gray-400">Générez des codes QR personnalisés</p>
        
        <label className="block text-sm font-semibold text-gray-700 mb-1.5 dark:text-gray-300">URL ou texte</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          placeholder="https://adwatak.cloud"
        />
        
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1.5 dark:text-gray-300">QR Size (px)</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="150">Small (150×150)</option>
            <option value="200">Medium (200×200)</option>
            <option value="300">Large (300×300)</option>
            <option value="500">Extra Large (500×500)</option>
          </select>
        </div>
        
        {error && (
          <p className="text-red-500 text-sm mb-3">{error}</p>
        )}
        
        <button
          onClick={generate}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer hover:bg-blue-700 transition-colors"
        >
          Generate QR Code
        </button>
      </div>

      {qrDataUrl && (
        <div className="bg-gray-50 rounded-xl p-5 text-center border border-gray-200 mb-6 dark:bg-gray-800 dark:border-gray-700">
          <img src={qrDataUrl} alt="QR Code" className="inline-block max-w-full" />
          <p className="text-xs text-gray-500 mt-2 dark:text-gray-400">Scan to visit {url}</p>
          <div className="flex gap-3 justify-center mt-3">
            <a
              href={qrDataUrl}
              download="qrcode.png"
              className="inline-block bg-blue-600 text-white font-bold px-6 py-2 rounded-xl no-underline text-sm hover:bg-blue-700 transition-colors"
            >
              Download PNG
            </a>
            <button
              onClick={() => { const a = document.createElement("a"); a.href = qrDataUrl; a.download = "qrcode.svg"; a.click(); }}
              className="inline-block bg-gray-600 text-white font-bold px-6 py-2 rounded-xl text-sm cursor-pointer hover:bg-gray-700 transition-colors border-none"
            >
              Download SVG
            </button>
          </div>
        </div>
      )}

      <SEOContent content={seoContent} />
      <FAQSection faqs={faqs} />
      <RelatedTools tools={relatedTools} />
      <ShareButtons lang="fr" />
    </div>
  );
}
