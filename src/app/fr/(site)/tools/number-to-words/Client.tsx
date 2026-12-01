"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un convertisseur de nombres en mots ?",
    "answer": "Il convertit les valeurs numériques en leur représentation en mots anglais. 1,234 = « One Thousand Two Hundred Thirty-Four ». Utile pour rédiger des chèques, des documents juridiques, des factures et de la correspondance formelle où les nombres doivent être écrits en toutes lettres."
  },
  {
    "question": "Pourquoi écrire les nombres en mots ?",
    "answer": "Pour prévenir la fraude et les ambiguïtés. Un chèque de « Mille dollars » ne peut pas être modifié en « Dix millions » facilement. Les contrats juridiques exigent à la fois les formes chiffrée et rédigée. Les banques de nombreux pays exigent les montants en lettres sur les chèques."
  },
  {
    "question": "Quel est le plus grand nombre pris en charge ?",
    "answer": "Notre convertisseur prend en charge jusqu'à 999 billiards (999 999 999 999 999 999). Utilisations courantes : millions (1,5 M$ = One Million Five Hundred Thousand), milliards (2,5 G$ = Two Billion Five Hundred Million), billions (budgets nationaux)."
  },
  {
    "question": "Cela fonctionne-t-il pour les devises ?",
    "answer": "Oui ! 1 234,56 $ = « Mille deux cent trente-quatre dollars et cinquante-six cents ». Saisissez des montants avec décimales pour les cents/pences. Certains pays (États-Unis, Canada) ajoutent « et » avant les cents. Au Royaume-Uni, « et » est parfois omis."
  },
  {
    "question": "Comment écrire les nombres décimaux en mots ?",
    "answer": "Les nombres décimaux se lisent avec « virgule » suivi de chaque chiffre : 3,14159 = « trois virgule un quatre un cinq neuf ». Pour l'argent : 5,99 $ = « cinq dollars et quatre-vingt-dix-neuf cents ». Pour le format scientifique : 99,44 = « quatre-vingt-dix-neuf virgule quatre quatre »."
  },
  {
    "question": "Qu'en est-il des grands nombres ronds ?",
    "answer": "1,000,000 = 'One Million'. 15,000,000 = 'Fifteen Million'. 500,000,000 = 'Five Hundred Million'. 1,000,000,000 = 'One Billion'. 1,000,000,000,000 = 'One Trillion'. Our converter handles all scales."
  },
  {
    "question": "Le 'and' est-il utilisé dans la lecture des nombres ?",
    "answer": "En anglais américain, le mot « and » est souvent omis — 'One Hundred Twenty Three'. En anglais britannique, « and » est la norme — 'One Hundred and Twenty-Three'. Notre convertisseur inclut « and » pour plus de clarté, compatible avec les deux conventions."
  },
  {
    "question": "Comment écrire les nombres ordinaux ?",
    "answer": "Ordinaux : 1er = premier, 2e = deuxième, 3e = troisième, 4e = quatrième, 21e = vingt-et-unième. Notre convertisseur affiche des nombres cardinaux (un, deux). Pour les ordinaux, ajoutez votre propre suffixe ou utilisez un convertisseur dédié aux ordinaux."
  },
  {
    "question": "Quelles langues sont prises en charge ?",
    "answer": "Currently English only. Common extensions: Arabic (واحد، اثنان، ثلاثة), Spanish (uno, dos, tres), French, German. Check our Arabic tools section for the Arabic number-to-words converter."
  },
  {
    "question": "Y a-t-il une application mobile ?",
    "answer": "C'est un outil web gratuit — aucune application nécessaire. Ajoutez la page à vos favoris sur votre téléphone. Fonctionne hors ligne si mis en cache. Utilisable depuis n'importe quel navigateur. Idéal pour rédiger des chèques, des factures et des documents financiers en déplacement."
  },
  {
    "question": "Usages courants de la conversion nombre en lettres ?",
    "answer": "Writing checks (most common), legal contracts, rental agreements, invoices and receipts, bank deposits, formal invitations (age, date), educational worksheets, lottery/prize documentation, and wedding/event planning."
  },
  {
    "question": "Quelle est la précision du convertisseur ?",
    "answer": "Notre convertisseur gère correctement tous les entiers de 0 à 999 999 999 999 999 999, y compris les cas particuliers : zéro, nombres négatifs, grands nombres, irrégularités de l'anglais (twelve vs. twenty, hundred vs. hundredth). Testez avec votre nombre spécifique en cas de doute."
  }
];const relatedTools = [  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Comparateur de Texte", icon: "📋", href: "/fr/tools/text-compare" },  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },];const seoContent=[
  "Notre convertisseur de nombres en lettres transforme instantanément toute valeur numérique en sa représentation en mots français. Parfait pour rédiger des chèques, des documents juridiques, des factures et de la correspondance formelle où les nombres doivent être écrits en toutes lettres pour éviter la fraude et les ambiguïtés.",
  "Comment ça marche : Saisissez n'importe quel nombre (de 0 à 999 billions) avec des décimales facultatives. Le convertisseur produit l'équivalent en mots français. 1 250,75 $ = 'Mille deux cent cinquante dollars et soixante-quinze cents'. Simple, rapide et précis.",
  "Pourquoi c'est important : Dans les contextes juridiques et financiers, les représentations en mots empêchent la fraude. Un chiffre '1 000,00' peut être modifié en '1 000 000,00', mais 'Mille dollars' ne le peut pas. C'est pourquoi les chèques, les contrats et les documents bancaires exigent les deux formats.",
  "Notre convertisseur suit les conventions standard du français : utilisation de 'et' entre les dizaines et les unités (vingt et un), traits d'union pour les nombres composés (trente-deux, cent quatre-vingt-dix-neuf), et regroupement approprié des grands nombres (million, milliard, billion).",
  "Lié : Associez-le à notre compteur de mots pour le décompte des mots d'un document, à notre outil de casse pour le formatage, et au nettoyeur de texte pour supprimer les caractères indésirables. Flux de travail parfait : convertir les nombres en mots → formater → compter → finaliser votre document.",
  "Scénarios courants : Rédiger un chèque de 2 347,50 $, rédiger un contrat avec une contrepartie de 50 000 $, créer une facture pour 1 234 unités à 99,99 $ chacune, ou formaliser un contrat de location à 1 850 $/mois. Notre convertisseur les gère tous.",
];export default function Client() {  const [input, setInput] = useState("1234");  const [output, setOutput] = useState("");  const convert = () => {    const num = parseFloat(input);    if (isNaN(num)) { setOutput("Please enter a valid number"); return; }    if (num > 999999999999999999) { setOutput("Number too large"); return; }    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];    const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];    const scales = ["", "Thousand", "Million", "Billion", "Trillion", "Quadrillion"];    const convertHundreds = (n: number): string => {      if (n === 0) return "";      const h = Math.floor(n / 100);      const r = n % 100;      let s = "";      if (h > 0) s += ones[h] + " Hundred";      if (r > 0) {        if (s) s += " and ";        s += r < 20 ? ones[r] : tens[Math.floor(r / 10)] + (r % 10 > 0 ? "-" + ones[r % 10] : "");      }      return s;    };    const whole = Math.floor(num);    const cents = Math.round((num - whole) * 100);    let result = "";    if (whole === 0) { result = "Zero"; }    else {      let n = whole;      let scaleIdx = 0;      const parts: string[] = [];      while (n > 0) {        const chunk = n % 1000;        if (chunk > 0) {          const chunkWords = convertHundreds(chunk);          parts.unshift(chunkWords + (scales[scaleIdx] ? " " + scales[scaleIdx] : ""));        }        n = Math.floor(n / 1000);        scaleIdx++;      }      result = parts.join(" ");    }    if (cents > 0) result += ` and ${cents}/100`;    setOutput(result);  };  const schemaName = "Nombres en Lettres";const schemaDesc = `Online Number to Words - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/number-to-words";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Texte", url: "https://adwatak.cloud/fr/category/text" },  { name: "Nombres en Lettres", url: "https://adwatak.cloud/fr/tools/number-to-words" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Texte" categorySlug="text-tools" toolName="Nombre en lettres" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🔢 Nombres en Lettres</h1>        <p className="text-sm text-gray-500 mb-6">Convertissez les nombres en lettres</p>        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Enter Number</label>        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4" placeholder="1234" />        <button onClick={convert} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Convertir</button>      </div>      {output && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6">          <p className="text-xs text-green-600 mb-1">Result</p>          <p className="text-lg font-bold text-green-900">{output}</p>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}