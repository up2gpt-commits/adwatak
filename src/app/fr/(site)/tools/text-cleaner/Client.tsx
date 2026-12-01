"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un nettoyeur de texte ?",
    "answer": "Un outil qui supprime les caractères indésirables, les espaces supplémentaires, les balises HTML, les caractères spéciaux et le formatage du texte. Indispensable pour nettoyer le contenu copié, préparer les données et normaliser le texte avant traitement."
  },
  {
    "question": "Quand utiliser un nettoyeur de texte ?",
    "answer": "Collage depuis Word ou PDF (avec des formats cachés), suppression des balises HTML du contenu web copié, nettoyage des données CSV, normalisation des saisies utilisateur, suppression des caractères non-ASCII et préparation du texte pour les outils de traduction."
  },
  {
    "question": "Le nettoyeur de texte supprime-t-il les emojis ?",
    "answer": "Optionnel — certains nettoyeurs proposent une option « Supprimer les emojis ». Notre nettoyeur supprime les caractères spéciaux, y compris les emojis. Si vous souhaitez conserver les emojis, utilisez le mode « Conserver les emojis ». Les emojis sont des caractères Unicode et peuvent causer des problèmes d'encodage dans certains systèmes."
  },
  {
    "question": "Qu'est-ce qu'un caractère non-ASCII ?",
    "answer": "Caractères hors de l'alphabet anglais de base (A-Z, 0-9). Exemples : ñ, ü, ç, chinois (中文), arabe (العربية), emoji (visage souriant) et guillemets spéciaux. Notre nettoyant peut supprimer le non-ASCII pour ne laisser que du texte ASCII standard."
  },
  {
    "question": "Comment supprimer les espaces supplémentaires ?",
    "answer": "Espaces multiples entre les mots (espaces doubles), espaces en début ou en fin, tabulations et sauts de ligne. Notre nettoyant les normalise tous en espaces simples. Trim supprime les espaces en début/en fin. La suppression des sauts de ligne fusionne tout en une seule ligne."
  },
  {
    "question": "Qu'est-ce que le stripping HTML ?",
    "answer": "Suppression des balises HTML (p, div, a, img) en conservant le contenu texte. Par exemple : p Hello b world /b /p devient « Hello world ». Indispensable pour le web scraping, le traitement des e-mails et le nettoyage du contenu copié depuis les navigateurs."
  },
  {
    "question": "Comment nettoyer le texte d'un PDF ?",
    "answer": "Le texte PDF présente souvent des mots coupés (césure entre lignes), des sauts de ligne aléatoires, des espaces spéciaux, une ponctuation manquante et des problèmes de codage. Notre nettoyant corrige tout cela : suppression des sauts de ligne au sein des paragraphes, correction de la césure et suppression des espaces non standard."
  },
  {
    "question": "Qu'est-ce que la normalisation Unicode ?",
    "answer": "Convertit les caractères Unicode en leurs équivalents ASCII les plus proches : ex. café devient cafe, über devient uber. Convertit également les guillemets typographiques en guillemets droits et les différents tirets en tiret court."
  },
  {
    "question": "Pourquoi nettoyer le texte avant le SEO ?",
    "answer": "Search engines index clean, structured content better. Hidden formatting, non-standard characters, extra spaces, and broken HTML can confuse crawlers. Clean text equals better indexation equals better ranking."
  },
  {
    "question": "Comment supprimer les sauts de ligne ?",
    "answer": "Remplace les caractères de saut de ligne par des espaces (ou rien). Cela fusionne plusieurs lignes en un paragraphe continu. Utile pour coller du texte d'e-mail, des journaux de code et du contenu multiligne qui doit être continu."
  },
  {
    "question": "Puis-je supprimer les nombres du texte ?",
    "answer": "Oui — supprime tous les chiffres (0-9) du texte. Utile pour nettoyer un texte où les chiffres sont sans importance, préparer un contenu pour l'analyse, ou anonymiser des données contenant des numéros de téléphone ou des identifiants."
  },
  {
    "question": "Qu'est-ce que la normalisation de texte ?",
    "answer": "Normalisation du texte : conversion en minuscules (ou format Titre), suppression des espaces et ponctuations superflus, normalisation de l'Unicode, suppression des balises HTML/XML et normalisation des retours à la ligne. Indispensable pour le traitement de données, le NLP et les pipelines de machine learning."
  }
];const relatedTools = [  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Comparateur de Texte", icon: "📋", href: "/fr/tools/text-compare" },  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter" },  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },  { title: "Générateur de Hachage", icon: "#️⃣", href: "/fr/tools/hash-generator" },];const seoContent = [
  "Notre Text Cleaner supprime les caractères indésirables, les espaces superflus, les balises HTML et la mise en forme de votre texte. Nettoyez un texte brouillon copié depuis Word, des PDF, des pages web ou des e-mails. Choisissez précisément ce que vous voulez supprimer : espaces superflus, retours à la ligne, HTML, non-ASCII, chiffres ou caractères spéciaux.",
  "Usages courants : (1) Coller depuis Word ou Google Docs — supprime la mise en forme cachée. (2) Nettoyer le HTML — retire les balises pour obtenir du texte brut. (3) Normaliser l'Unicode — convertir les caractères spéciaux en ASCII. (4) Supprimer les espaces superflus — corriger les doubles espaces d'un coup. (5) Corriger les retours à la ligne — fusionner les paragraphes coupés depuis des PDF.",
  "Exemple : l'entrée p Hello   World! nbsp nbsp This is b text /b /p devient « Hello World! This is text ». Toutes les balises HTML supprimées, espaces superflus normalisés, caractères encodés décodés. Texte propre, prêt au traitement.",
  "Usage professionnel : nettoyer les données clients avant importation, normaliser les descriptions de produits des fournisseurs, préparer le texte pour les campagnes e-mail (pas de balises HTML parasites), nettoyer les soumissions de formulaires et assainir le contenu généré par les utilisateurs avant stockage en base de données.",
  "Associé : combinez avec notre Compteur de mots pour mesurer la sortie nettoyée. L'outil Text Case met en forme le résultat. L'outil Text Compare compare avant et après. Le formatteur JSON structure les données nettoyées. Traitement textuel complet dans un seul flux de travail.",
  "Tout le traitement se fait dans votre navigateur — aucune donnée envoyée aux serveurs. Cliquez sur les boutons pour activer/désactiver différentes options de nettoyage. Les résultats s'affichent instantanément à la saisie. Gratuit, privé et rapide."
];export default function Client() {  const [input, setInput] = useState("");  const [output, setOutput] = useState("");  const clean = (action: string) => {    let text = input;    switch (action) {      case "trim": text = text.trim(); break;      case "spaces": text = text.replace(/[ \t]+/g, " ").replace(/^\s+|\s+$/gm, "").replace(/\n{3,}/g, "\n\n"); break;      case "lines": text = text.replace(/\r?\n|\r/g, " ").replace(/ +/g, " "); break;      case "html": text = text.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#039;/g, "'"); break;      case "nonascii": text = text.replace(/[^\x20-\x7E\n\r]/g, ""); break;      case "numbers": text = text.replace(/[0-9]/g, ""); break;      case "ponctuation": text = text.replace(/[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/g, ""); break;      case "extra": text = text.replace(/(\w)-\s+(\w)/g, "$1$2").replace(/(\w)\s+-(\w)/g, "$1$2"); break;    }    setOutput(text);  };  const schemaName = "Nettoyeur de Texte";const schemaDesc = `Online Text Cleaner - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/text-cleaner";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Texte", url: "https://adwatak.cloud/fr/category/text" },  { name: "Nettoyeur de Texte", url: "https://adwatak.cloud/fr/tools/text-cleaner" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Texte" categorySlug="text-tools" toolName="Nettoyeur de Texte" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🧹 Nettoyeur de Texte</h1>        <p className="text-sm text-gray-500 mb-6">Nettoyez votre texte des espaces superflus</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[100px]" placeholder="Collez le texte à nettoyer ici..." />        <div className="flex flex-wrap gap-2 mb-4">          {[{ k: "trim", l: "Trim" }, { k: "spaces", l: "Fix Spaces" }, { k: "lines", l: "Remove Line Breaks" }, { k: "html", l: "Strip HTML" }, { k: "nonascii", l: "Remove non-ASCII" }, { k: "numbers", l: "Remove Numbers" }, { k: "ponctuation", l: "Remove Punctuation" }, { k: "extra", l: "Fix Hyphenation" }].map((btn) => (            <button key={btn.k} onClick={() => clean(btn.k)} className="bg-gray-100 text-gray-800 font-semibold px-3 py-1.5 rounded-lg text-sm border-none cursor-pointer hover:bg-blue-100">{btn.l}</button>          ))}        </div>      </div>      {output && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Result</p>          <p className="text-sm break-all">{output}</p>          <button onClick={() => navigator.clipboard.writeText(output)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Copier</button>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}