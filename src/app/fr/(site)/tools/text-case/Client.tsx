"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce que la conversion de casse de texte ?",
    "answer": "Conversion du texte entre différents styles de casse : UPPERCASE, lowercase, Title Case, Sentence case, aLtErNaTiNg CaSe, et plus encore. Notre outil convertit le texte instantanément en un seul clic, quel que soit le format de votre choix."
  },
  {
    "question": "Quand utiliser les MAJUSCULES ?",
    "answer": "Sigles (USA, NASA), titres pour l'insistance, libellés d'avertissement, certains avertissements juridiques. À éviter dans le texte courant (moins lisible, effet de cri). Les MAJUSCULES dans un e-mail sont perçus comme agressifs."
  },
  {
    "question": "Quand utiliser la casse de titre ?",
    "answer": "Titres d'ouvrages (The Great Gatsby), titres d'articles (10 façons d'améliorer le SEO), noms de chansons, titres de films, en-têtes de chapitres. Majuscules pour les mots importants, minuscules pour les mots mineurs (and, the, of, in). L'AP Style et le Chicago Manual of Style diffèrent sur les règles."
  },
  {
    "question": "Quand utiliser la casse de phrase ?",
    "answer": "La plupart du texte principal — premier mot en majuscule, le reste en minuscules. Objets de courriels, sous-titres d'articles de blog (sauf en Title Case), documents professionnels. Le standard du contenu anglais lisible."
  },
  {
    "question": "Qu'est-ce que la casse alternée ?",
    "answer": "aLtErNaTiNg CaSe — chaque lettre alterne entre majuscule et minuscule. Utilisé pour : moquerie dans la culture internet (« WhAt ArE yOu TaLkInG aBoUt? »), noms d'utilisateur stylisés et accents de design. Aussi appelé « casse de chameau » ou « sponge case » (mème SpongeBob)."
  },
  {
    "question": "Qu'est-ce que le camelCase ?",
    "answer": "Mots joints sans espaces, chaque mot en majuscule sauf le premier : « camelCaseExample ». Utilisé pour : noms de variables JavaScript, noms de méthodes Java, clés JSON. PascalCase (tous les mots en majuscule) pour les noms de classes : « MyClassName »."
  },
  {
    "question": "Qu'est-ce que le snake_case ?",
    "answer": "Mots séparés par des underscores, tout en minuscules : 'this_is_snake_case'. Utilisé pour : noms de variables Python, noms de fichiers sous Linux, noms de colonnes de base de données et endpoints d'API. Courant en Ruby, Python et C++."
  },
  {
    "question": "Qu'est-ce que le kebab-case ?",
    "answer": "Words separated by hyphens, all lowercase: 'this-is-kebab-case'. Used in: URL slugs (/my-blog-post), CSS class names (font-size), HTML attributes (data-attribute), and file names. Hyphens improve readability."
  },
  {
    "question": "Pourquoi utiliser une casse de texte cohérente ?",
    "answer": "Cohérence du code (les linters appliquent des règles de casse), normes rédactionnelles professionnelles, SEO (le format du slug URL compte), chartes de marque (certaines marques n'utilisent que des minuscules) et lisibilité. Casse incohérente = non professionnel."
  },
  {
    "question": "Comment convertir la casse dans Word/Google Docs ?",
    "answer": "Word : sélectionnez le texte, Shift+F3 enchaîne les options. Google Docs : Mise en forme > Texte > Majuscules et minuscules > choisissez l'option. Notre outil en ligne est plus rapide — collez, cliquez, copiez — pas besoin de raccourcis logiciels."
  },
  {
    "question": "Qu'en est-il de la casse dans les URL ?",
    "answer": "Les URL sont sensibles à la casse sur certains serveurs. Standard : tout en minuscules avec des tirets (kebab-case). 'My Blog Post.html' peut renvoyer une erreur 404 sur des serveurs Linux. Utilisez toujours des URL en minuscules pour la fiabilité et la cohérence SEO."
  },
  {
    "question": "Comment la casse affecte-t-elle la lisibilité ?",
    "answer": "La casse mixte (Sentence/Title) se lit 13 % plus vite que le TOUT EN MAJUSCULES. Le tout minuscule est 5 % plus lent que le Title Case en raison d'une reconnaissance des formes réduite. TOUT EN MAJUSCULES = crier. Title Case = formel. minuscule = décontracté. À choisir selon le contexte."
  }
];const relatedTools = [  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Comparateur de Texte", icon: "📋", href: "/fr/tools/text-compare" },  { title: "Nombre en Toutes Lettres", icon: "🔢", href: "/fr/tools/number-to-words" },  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter" },  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },];const seoContent = [
  "Notre convertisseur de casse transforme instantanément le texte entre UPPERCASE, lowercase, Title Case, Sentence case, alternating case, camelCase, PascalCase, snake_case et kebab-case. Collez votre texte, choisissez le format, copiez le résultat. Rapide et privé.",
  "Example: 'the quick brown fox' → UPPERCASE: 'THE QUICK BROWN FOX' → Title Case: 'The Quick Brown Fox' → camelCase: 'theQuickBrownFox' → snake_case: 'the_quick_brown_fox' → kebab-case: 'the-quick-brown-fox'. All in one click.",
  "Règles du Title Case : majuscule au premier et au dernier mot. Majuscules pour les noms, pronoms, verbes, adjectifs, adverbes. Minuscules pour les articles (a, an, the), les conjonctions (and, but, or) et les prépositions courtes (in, on, at, to). L'usage varie légèrement entre les styles AP et Chicago.",
  "Développeurs : notre convertisseur est particulièrement utile pour le code — convertissez entre camelCase (JavaScript), snake_case (Python), PascalCase (classes C#) et kebab-case (CSS/HTML). Plus besoin de renommer manuellement les variables. Collez, convertissez, c'est fait.",
  "À associer : notre Compteur de mots pour suivre le nombre de mots avant/après conversion. Le Nettoyage de texte supprime les formats indésirables. L'outil Comparaison de texte affiche les différences entre les versions. Le Convertisseur nombre en mots pour les valeurs numériques.",
  "Auteurs : Utilisez le Title Case pour les titres (accrocheurs, professionnels), la minuscule pour le texte courant (lisible, naturel), et les MAJUSCULES avec parcimonie pour l'insistance. Notre outil gère tous les formats : concentrez-vous sur le contenu, pas sur la mise en forme."
];export default function Client() {  const [input, setInput] = useState("");  const [output, setOutput] = useState("");  const convert = (type: string) => {    if (!input) return;    switch (type) {      case "upper": setOutput(input.toUpperCase()); break;      case "lower": setOutput(input.toLowerCase()); break;      case "title": setOutput(input.toLowerCase().replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1))); break;      case "sentence": setOutput(input.charAt(0).toUpperCase() + input.slice(1).toLowerCase()); break;      case "alternating": setOutput(input.split("").map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join("")); break;      case "camel": setOutput(input.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())); break;      case "pascal": setOutput(input.toLowerCase().replace(/(^|[\W_]+)(\w)/g, (_, __, c) => c.toUpperCase())); break;      case "snake": setOutput(input.toLowerCase().replace(/[\W_]+/g, "_").replace(/^_|_$/g, "")); break;      case "kebab": setOutput(input.toLowerCase().replace(/[\W_]+/g, "-").replace(/^-|-$/g, "")); break;    }  };  const schemaName = "Convertisseur de Casse";const schemaDesc = `Online Text Case Converter - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/text-case";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Texte", url: "https://adwatak.cloud/fr/category/text" },  { name: "Convertisseur de Casse", url: "https://adwatak.cloud/fr/tools/text-case" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Texte" categorySlug="text-tools" toolName="Convertisseur de casse de texte" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">Convertisseur de Casse</h1>        <p className="text-sm text-gray-500 mb-6">Convertissez la casse de votre texte</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[80px]" placeholder="Entrez le texte à convertir..." />        <div className="flex flex-wrap gap-2 mb-4">          {[{ k: "upper", l: "UPPERCASE" }, { k: "lower", l: "lowercase" }, { k: "title", l: "Title Case" }, { k: "sentence", l: "Sentence case" }, { k: "alternating", l: "aLtErNaTiNg" }, { k: "camel", l: "camelCase" }, { k: "pascal", l: "PascalCase" }, { k: "snake", l: "snake_case" }, { k: "kebab", l: "kebab-case" }].map((btn) => (            <button key={btn.k} onClick={() => convert(btn.k)} className="bg-gray-100 text-gray-800 font-semibold px-3 py-1.5 rounded-lg text-sm border-none cursor-pointer hover:bg-blue-100">{btn.l}</button>          ))}        </div>      </div>      {output && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Result</p>          <p className="text-lg font-bold text-green-900 break-all">{output}</p>          <button onClick={() => navigator.clipboard.writeText(output)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Copier</button>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}