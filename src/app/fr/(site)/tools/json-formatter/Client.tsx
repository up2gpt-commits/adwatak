"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce que JSON ?",
    "answer": "JavaScript Object Notation — format léger d'échange de données. Utilise des paires clé-valeur et des tableaux. Lisible par l'homme, facile à analyser par les machines. Le format standard pour les API web (REST, GraphQL), les fichiers de configuration et le stockage de données."
  },
  {
    "question": "Pourquoi formater en JSON ?",
    "answer": "Un JSON non formaté n'est qu'une seule longue ligne — impossible à lire. Un JSON formaté utilise l'indentation et les retours à la ligne pour révéler la structure : objets imbriqués, tableaux et leurs valeurs. Indispensable pour déboguer des API, lire des fichiers de configuration et comprendre les données."
  },
  {
    "question": "Comment valider du JSON ?",
    "answer": "Notre outil valide la syntaxe JSON. Erreurs courantes : virgules finales (non autorisées en JSON), guillemets manquants autour des clés, guillemets simples au lieu de doubles, caractères spéciaux non échappés, et crochets ou accolades non appariés."
  },
  {
    "question": "Quels sont les types JSON ?",
    "answer": "String (in double quotes), Number (integer or decimal), Boolean (true/false), Array ([...]), Object ({...}), and null. No undefined, no functions, no dates (use ISO string). JSON is language-independent."
  },
  {
    "question": "JSON vs XML ?",
    "answer": "JSON : plus léger, plus rapide, natif de JavaScript, plus lisible. XML : prise en charge des attributs, des espaces de noms, des schémas (XSD) et des commentaires. Le JSON a largement remplacé XML pour les API web. L'XML reste dominant en entreprise (SOAP, stockage de documents)."
  },
  {
    "question": "JSON vs YAML ?",
    "answer": "JSON : plus strict, pas de commentaires, support universel. YAML : prend en charge les commentaires, utilise l'indentation au lieu des accolades, chaînes multilignes, plus lisible pour les fichiers de configuration. YAML peut être analysé en les mêmes structures de données que le JSON."
  },
  {
    "question": "Le JSON peut-il contenir des commentaires ?",
    "answer": "Non — la spécification JSON n'autorise pas les commentaires. Utilisez un champ séparé comme « //comment » comme solution de contournement, ou pré-traitez le JSON pour supprimer les commentaires. YAML est préférable pour les fichiers de configuration qui nécessitent des commentaires."
  },
  {
    "question": "Qu'est-ce que le JSON minifié ?",
    "answer": "Tout espace vide supprimé — une seule ligne compacte. Moins de bande passante et de stockage. Utilisé dans les API de production et le code bundlé. Notre outil minifie le JSON pour le déploiement puis le formate pour le développement."
  },
  {
    "question": "Comment gérer un JSON volumineux ?",
    "answer": "La plupart des outils peinent avec du JSON de plus de 10 Mo. Notre outil, basé sur le navigateur, gère les fichiers de taille modérée. Pour les gros fichiers JSON, utilisez des outils en ligne de commande : jq (Linux/macOS), json-parse (npm) ou le traitement par flux. Notre outil est idéal pour les réponses d'API et les fichiers de configuration."
  },
  {
    "question": "Qu'est-ce que le schéma JSON ?",
    "answer": "Spécification permettant de valider la structure JSON. Définit les champs obligatoires, les types de données, les valeurs autorisées, les structures imbriquées, etc. Utilisée dans la validation des requêtes/réponses d'API, la validation de configuration et la génération de documentation."
  },
  {
    "question": "Circular JSON references?",
    "answer": "JSON cannot represent circular references (object referring to itself). JSON.stringify throws an error. Solutions: use a replacer function, manual serialization, or libraries like flatted/circular-json."
  },
  {
    "question": "JSON vs JSONP ?",
    "answer": "JSON : format standard. JSONP (JSON avec Padding) : encapsule le JSON dans une fonction callback pour les requêtes interdomaines avant l'existence de CORS. JSONP est obsolète — utilisez CORS et le JSON standard pour le développement web moderne."
  }
];const relatedTools = [  { title: "Générateur de Hachage", icon: "#️⃣", href: "/fr/tools/hash-generator" },  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Comparateur de Texte", icon: "📋", href: "/fr/tools/text-compare" },];const seoContent = [
  "Notre JSON Formatter formate et valide instantanément les données JSON. Collez du JSON non formaté, cliquez sur « Format », et obtenez un résultat correctement indenté et coloré. Parfait pour le débogage des réponses API, l'édition de fichiers de configuration et la compréhension de structures de données complexes.",
  "Example: Input '{\"name\":\"John\",\"age\":30,\"city\":\"NYC\"}' becomes formatted: { \"name\": \"John\", \"age\": 30, \"city\": \"NYC\" }. Nested objects and arrays use 2-space indentation. Invalid JSON shows syntax errors: missing commas, unclosed brackets, trailing commas.",
  "Fonctionnalités : (1) Formater — mise en forme avec un retrait de 2 espaces. (2) Minifier — compression sur une ligne pour la production. (3) Valider — vérification de la syntaxe JSON. (4) Sûr côté navigateur — aucune donnée n'est envoyée à un serveur. Vos clés API et vos données sensibles ne quittent jamais votre appareil.",
  "JSON is the backbone of modern web development. Every REST API returns JSON. Every npm project has package.json. Every web app configuration uses JSON. Mastering JSON formatting saves hours of debugging time.",
  "Lié : À utiliser avec notre Base64 Encoder pour le JSON contenant des données binaires. Le Hash Generator vérifie l'intégrité du JSON. Le Text Cleaner supprime les caractères indésirables des chaînes JSON. Le Text Compare diff deux structures JSON.",
  "Cas d'usage courants : débogage d'une réponse d'API REST en une seule ligne interminable. Validation d'une configuration JSON exportée avant importation. Préparation de JSON pour la documentation. Conversion entre JSON minifié (production) et JSON formaté (développement)."
];export default function Client() {  const [input, setInput] = useState("");  const [output, setOutput] = useState("");  const [error, setError] = useState("");  const format = () => {    try {      const parsed = JSON.parse(input);      setOutput(JSON.stringify(parsed, null, 2));      setError("");    } catch (e: unknown) {      setOutput("");      setError("Invalid JSON: " + (e as Error).message);    }  };  const minify = () => {    try {      const parsed = JSON.parse(input);      setOutput(JSON.stringify(parsed));      setError("");    } catch (e: unknown) {      setOutput("");      setError("Invalid JSON: " + (e as Error).message);    }  };  const schemaName = "Formateur JSON";const schemaDesc = `Online JSON Formatter - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/json-formatter";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Développement", url: "https://adwatak.cloud/fr/category/dev" },  { name: "Formateur JSON", url: "https://adwatak.cloud/fr/tools/json-formatter" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Développeur" categorySlug="developer-tools" toolName="Formateur JSON" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📋 Formateur JSON</h1>        <p className="text-sm text-gray-500 mb-6">Formatez, validez et minifiez du JSON</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[120px] font-mono text-sm" placeholder='{"name":"John","age":30}' />        <div className="flex gap-2">          <button onClick={format} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg cursor-pointer flex-1">Format JSON</button>          <button onClick={minify} className="bg-gray-600 text-white font-bold p-3 rounded-xl border-none text-lg cursor-pointer flex-1">Minify</button>        </div>      </div>      {error && <div className="bg-red-50 rounded-xl p-5 border border-red-200 mb-6"><p className="text-sm text-red-700">{error}</p></div>}      {output && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          <p className="text-xs text-gray-600 mb-1">Result</p>          <pre className="text-sm bg-white p-3 rounded-lg border border-gray-200 overflow-x-auto">{output}</pre>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}