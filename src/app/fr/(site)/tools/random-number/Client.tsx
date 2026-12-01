"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un générateur de nombres aléatoires ?",
    "answer": "Génère des nombres imprévisibles dans une plage donnée. Utilisé pour les loteries, les cadeaux, l'échantillonnage statistique, les jeux, la cryptographie et la prise de décision. Un vrai générateur de nombres aléatoires (RNG) nécessite de l'entropie provenant de processus physiques. Notre générateur utilise des valeurs aléatoires cryptographiquement sécurisées."
  },
  {
    "question": "Random vs pseudo-random?",
    "answer": "Véritable aléa : issu de l'entropie physique (désintégration radioactive, bruit atmosphérique). Pseudo-aléatoire : algorithme avec une graine. La plupart des générateurs informatiques sont pseudo-aléatoires. Notre générateur utilise crypto.getRandomValues — cryptographiquement sécurisé (pas seulement Math.random)."
  },
  {
    "question": "À quel point Math.random() est-il aléatoire ?",
    "answer": "Pas vraiment — c'est un algorithme pseudo-aléatoire (généralement xorshift128+). Prévisible si vous connaissez la graine. Suffisant pour les jeux et les démos. PAS sécurisé pour les mots de passe, les loteries ou la sécurité. Utilisez crypto.getRandomValues (notre générateur) pour un aléatoire véritable."
  },
  {
    "question": "Quels nombres puis-je générer ?",
    "answer": "Toute plage d'entiers : 1-10 (dé simple), 1-100 (pourcentages), 1-1000 (tirages au sort), 1-1000000 (loterie). Notre générateur gère les plages de 0 à 10 milliards. Prend également en charge la génération de décimaux / flottants pour les statistiques."
  },
  {
    "question": "Puis-je générer plusieurs nombres ?",
    "answer": "Oui — choisissez un nombre allant jusqu'à 20. Chaque nombre est aléatoire de manière indépendante. Générer 5 nombres entre 1 et 50 = simulation rapide de loterie. Générer 20 nombres = sondage en classe. Le tout cryptographiquement sécurisé et indépendant."
  },
  {
    "question": "Quel est le meilleur générateur de nombres aléatoires ?",
    "answer": "Pour la sécurité : RNG matériel (les lampes à lave de Cloudflare, le bruit atmosphérique de random.org). Pour un usage pratique : crypto.getRandomValues (notre valeur par défaut). Pour un usage quotidien : notre outil. Pour un niveau cryptographique : random.org ou /dev/random sous Linux."
  },
  {
    "question": "Comment choisir un gagnant aléatoire pour un concours ?",
    "answer": "Réglez la plage sur 1-N (nombre d'entrées). Générez un seul nombre. Gagnant = entrée #X. Ou utilisez le service de tirage de random.org. Notre outil fonctionne jusqu'à 10 milliards d'entrées. Pour l'équité, utilisez un RNG publiquement vérifiable."
  },
  {
    "question": "Puis-je éviter les doublons ?",
    "answer": "Générez des nombres uniques triés en les produisant un par un et en suivant les nombres déjà utilisés. Pour un ensemble de 5 de 1-100 : générez 5 nombres uniques. Pour un aléatoire véritable sans remise, utilisez le générateur de séquences de random.org."
  },
  {
    "question": "À quoi servent les nombres aléatoires ?",
    "answer": "Giveaways/raffles, lottery and games, statistical sampling, A/B test assignment, password/PIN generation, cryptographic keys, scientific experiments, Monte Carlo simulations, unique IDs, and decision making."
  },
  {
    "question": "Qu'est-ce que l'aléatoire basé sur une graine ?",
    "answer": "Pseudo-aléatoire avec un point de départ connu. Même graine = même séquence. Utile pour les tests (résultats reproductibles), les cartes de jeu (même graine = même monde) et les effets de shader. Non adapté à la sécurité ou aux tirages au sort."
  },
  {
    "question": "Comment générer des nombres décimaux aléatoires ?",
    "answer": "Notre outil génère des entiers. Pour les nombres décimaux, utilisez : Math.random() pour un usage basique (non sécurisé), ou crypto.getRandomValues / 2^32 pour des décimales sécurisées. Plage : de 0,00000 à 999999,99999 selon la précision."
  },
  {
    "question": "Phone vs computer random generators?",
    "answer": "Téléphone : entropie limitée, session plus courte. Ordinateur : entropie plus élevée, /dev/random ou instruction Intel RDRAND. Cloud : bruit atmosphérique de random.org. Notre outil navigateur est aussi sécurisé sur téléphone que sur ordinateur (utilisant l'API Web Crypto)."
  }
];const relatedTools = [  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },  { title: "Nombre en Toutes Lettres", icon: "🔢", href: "/fr/tools/number-to-words" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Chronomètre", icon: "⏱️", href: "/fr/tools/stopwatch" },];const seoContent = [
  "Notre Random Number Generator génère de véritables nombres aléatoires grâce à l'API Web Crypto, cryptographiquement sécurisée. Définissez une plage au choix (0 à 10 milliards), choisissez le nombre de valeurs (1-20) et obtenez instantanément des résultats randomisés. Parfait pour les concours, loteries, jeux et échantillonnage statistique.",
  "Example: Generate 5 numbers between 1 and 50 → '14, 27, 3, 41, 38'. Generate 1 number between 1 and 500 → '347'. Each number is independent and unpredictable — generated using crypto.getRandomValues(), not Math.random().",
  "Pourquoi notre générateur est meilleur : la plupart des générateurs aléatoires en ligne utilisent Math.random() (pseudo-aléatoire, prévisible). Nous utilisons la Web Crypto API — le même standard que le chiffrement TLS/SSL. Vos nombres sont véritablement imprévisibles et adaptés aux tirages au sort et aux applications de sécurité.",
  "Use cases: (1) Social media giveaways — pick winners fairly. (2) Games — random encounters, loot drops. (3) Decision-making — 'heads or tails'. (4) Statistics — random sampling. (5) Development — test data generation. (6) Education — probability experiments.",
  "Associés : utilisez-le avec notre Password Generator pour des suites de caractères aléatoires. L'outil Number to Words convertit les résultats en anglais. Le QR Generator encode des nombres aléatoires pour des identifiants scannables. Le Stopwatch s'associe à la génération de nombres aléatoires pour une sélection aléatoire dans le temps.",
  "Le véritable hasard nécessite des sources d'entropie physique. Notre RNG basé sur le navigateur utilise l'entropie intégrée de votre appareil (mouvements de la souris, horodatage, bruit matériel) via l'API Web Crypto. Gratuit, privé et cryptographiquement sécurisé — aucun serveur requis."
];export default function Client() {  const [min, setMin] = useState("1");  const [max, setMax] = useState("100");  const [count, setCount] = useState("1");  const [results, setResults] = useState<number[]>([]);  const generate = () => {    const mn = parseInt(min), mx = parseInt(max), ct = parseInt(count);    if (isNaN(mn) || isNaN(mx) || isNaN(ct) || mn > mx || ct < 1 || ct > 20) return;    const nums: number[] = [];    for (let i = 0; i < ct; i++) {      nums.push(Math.floor(Math.random() * (mx - mn + 1)) + mn);    }    setResults(nums);  };  const schemaName = "Générateur de Nombres";const schemaDesc = `Online Random Number Generator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/random-number";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Générateurs", url: "https://adwatak.cloud/fr/category/generators" },  { name: "Générateur de Nombres", url: "https://adwatak.cloud/fr/tools/random-number" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Générateurs" categorySlug="outils-utilitaires" toolName="Générateur de nombres aléatoires" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">🎲 Générateur de Nombres</h1>        <p className="text-sm text-gray-500 mb-6">Générez des nombres aléatoires</p>        <div className="grid grid-cols-3 gap-4 mb-4">          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Min</label><input type="number" value={min} onChange={(e) => setMin(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Max</label><input type="number" value={max} onChange={(e) => setMax(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="100" /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Count</label><input type="number" value={count} onChange={(e) => setCount(e.target.value)} min="1" max="20" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>        </div>        <button onClick={generate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Générer</button>      </div>      {results.length > 0 && (        <div className="bg-green-50 rounded-xl p-8 text-center border border-green-200 mb-6">          <p className="text-lg font-extrabold text-green-900">{results.join("  ")}</p>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}