"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";async function hash(input: string, algo: string) {  const encoder = new TextEncoder();  const data = encoder.encode(input);  const hashBuffer = await crypto.subtle.digest(algo, data);  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");}const faqs = [
  {
    "question": "Qu'est-ce qu'une fonction de hachage ?",
    "answer": "A cryptographic hash function converts any input into a fixed-size string of characters. Even tiny changes produce completely different outputs. Hashing is one-way — you can't reverse a hash back to the original input."
  },
  {
    "question": "MD5 vs SHA-1 vs SHA-256 — what's the difference?",
    "answer": "MD5 (128 bits) : rapide mais cassé — collisions identifiées. SHA-1 (160 bits) : obsolète — Google a trouvé une collision en 2017. SHA-256 (256 bits) : sûr, recommandé. SHA-512 (512 bits) : plus sûr, plus lent. Utilisez SHA-256 pour la plupart des cas."
  },
  {
    "question": "Pourquoi utiliser un générateur de hachage ?",
    "answer": "Verify file integrity (compare checksums), store passwords securely (hash + salt), detect data tampering, create unique identifiers, digital signatures, blockchain transactions, and deduplication."
  },
  {
    "question": "Le hachage est-il réversible ?",
    "answer": "Non — le hachage est unidirectionnel par conception. Contrairement au chiffrement (qui peut être déchiffré avec une clé), les valeurs de hachage ne peuvent pas être inversées. C'est pourquoi les mots de passe sont hachés — même si la base de données est volée, les mots de passe ne sont pas révélés."
  },
  {
    "question": "Qu'est-ce qu'une collision de hachage ?",
    "answer": "Lorsque deux entrées différentes produisent la même valeur de hachage. MD5 présente des collisions pratiques (deux fichiers, même MD5 mais contenu différent). SHA-256 n'a aucune collision connue. Avec 2^128+1 entrées pour un hachage sur 128 bits, les collisions sont inévitables selon le principe du tiroir."
  },
  {
    "question": "Comment fonctionnent les tables arc-en-ciel ?",
    "answer": "Tables précalculées de correspondances hachage → texte en clair. Si vous hachez 'password123' en 'abc123def', la table arc-en-ciel l'inverse. Défense : sel (ajouter des données aléatoires avant le hachage). Le sel rend les tables arc-en-ciel inutiles car chaque sel est unique."
  },
  {
    "question": "Qu'est-ce que le salage ?",
    "answer": "Ajout de données aléatoires à l'entrée avant le hachage. Au lieu de hash('password'), utilisez hash('mot de passe + sel aléatoire'). Chaque utilisateur reçoit un sel unique. Même si deux utilisateurs ont le même mot de passe, leurs hachages diffèrent. Cela empêche les attaques par table arc-en-ciel."
  },
  {
    "question": "À quoi sert SHA-256 ?",
    "answer": "Certificats SSL/TLS, blockchain (Bitcoin utilise SHA-256), vérification de l'intégrité des fichiers (sommes de contrôle SHA-256), stockage des mots de passe (avec PBKDF2/bcrypt/argon2), signatures numériques et vérification de la distribution des logiciels."
  },
  {
    "question": "Qu'est-ce qu'une somme de contrôle ?",
    "answer": "Un hachage utilisé spécifiquement pour l'intégrité des fichiers. Téléchargez un fichier, calculez son SHA-256, comparez avec la somme de contrôle officielle. S'ils correspondent, le fichier est authentique et non corrompu. Les téléchargements de logiciels et les ISO Linux publient des sommes de contrôle pour vérification."
  },
  {
    "question": "Quelle est la longueur des différents hachages ?",
    "answer": "MD5: 32 hex chars (128 bits). SHA-1: 40 hex chars (160 bits). SHA-256: 64 hex chars (256 bits). SHA-384: 96 hex chars (384 bits). SHA-512: 128 hex chars (512 bits). Longer = more secure but slower to compute."
  },
  {
    "question": "Puis-je utiliser le hachage pour les mots de passe ?",
    "answer": "Yes — but never use plain hash(password). Use a key derivation function: bcrypt (slow, salted), argon2 (memory-hard, modern), PBKDF2 (NIST standard), or scrypt (memory-hard). Our tool shows raw hashes — for passwords, pair with salt."
  },
  {
    "question": "Qu'est-ce que HMAC ?",
    "answer": "Code d'authentification de message basé sur un hachage — un hachage combiné à une clé secrète. HMAC garantit l'intégrité (données non modifiées) et l'authenticité (expéditeur légitime). HMAC-SHA-256 est utilisé dans JWT, l'authentification API et TLS."
  }
];const relatedTools = [  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },];const seoContent = [
  "Notre Hash Generator calcule des hachages cryptographiques pour n'importe quel texte en entrée via MD5, SHA-1, SHA-256, SHA-384 et SHA-512. Tous les calculs s'effectuent dans votre navigateur — aucune donnée n'est jamais envoyée sur un serveur. Indispensable pour les développeurs, les experts en sécurité et toute personne devant vérifier l'intégrité de données.",
  "Example: The string 'Hello World' produces: MD5 = b10a8db16... (32 chars), SHA-1 = 0a4d55a8d... (40 chars), SHA-256 = a591a6d40... (64 chars), SHA-512 = 861844d67... (128 chars). Each algorithm produces a different length and value for the same input.",
  "Cas d'utilisation : (1) Intégrité des fichiers — vérifier les fichiers téléchargés par rapport aux sommes de contrôle publiées. (2) Stockage des mots de passe — hachage avec sel (bcrypt/argon2 recommandés par rapport à SHA brut). (3) Détection des doublons — hacher le contenu pour repérer les doublons. (4) Développement d'API — vérifier l'intégrité des requêtes avec HMAC.",
  "Conseils de sécurité : MD5 et SHA-1 sont cryptographiquement cassés — ne les utilisez pas à des fins de sécurité. SHA-256 est le standard minimal aujourd'hui. Pour les mots de passe, utilisez argon2, bcrypt ou PBKDF2 — pas du SHA-256 brut. Pour la vérification de fichiers, SHA-256 est le standard de l'industrie (pas MD5).",
  "En relation : À combiner avec notre encodeur Base64 pour le codage binaire vers texte. Le générateur de mots de passe crée des mots de passe robustes à hacher. Le formatteur JSON structure les données avant hachage. Le nettoyateur de texte normalise l'entrée pour des sommes de contrôle cohérentes.",
  "All major operating systems include hashing tools: Linux/macOS: shasum -a 256 file, md5 file. Windows: certutil -hashfile file SHA256. Our browser tool provides the same functionality without the terminal — just paste and hash."
];export default function Client() {  const [input, setInput] = useState("");  const [results, setResults] = useState<Record<string, string>>({});  const generate = async () => {    if (!input) return;    try {      const [md5, sha1, sha256, sha384, sha512] = await Promise.all([        hash(input, "MD5"), hash(input, "SHA-1"), hash(input, "SHA-256"), hash(input, "SHA-384"), hash(input, "SHA-512")      ]);      setResults({ MD5: md5, "SHA-1": sha1, "SHA-256": sha256, "SHA-384": sha384, "SHA-512": sha512 });    } catch { setResults({}); }  };  const schemaName = "#⃣ Hash Generator";const schemaDesc = `Online #⃣ Hash Generator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/hash-generator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Développement", url: "https://adwatak.cloud/fr/category/dev" },  { name: "#⃣ Hash Generator", url: "https://adwatak.cloud/fr/tools/hash-generator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Développeur" categorySlug="developer-tools" toolName="Générateur de hash" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">#️⃣ Hash Generator</h1>        <p className="text-sm text-gray-500 mb-6">Générez des hash MD5, SHA-1, SHA-256</p>        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[80px]" placeholder="Entrez le texte à hacher..." />        <button onClick={generate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Générer des hashs</button>      </div>      {Object.keys(results).length > 0 && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          {Object.entries(results).map(([algo, val]) => (            <div key={algo} className="mb-3 last:mb-0">              <p className="text-xs text-gray-600 mb-1">{algo}</p>              <p className="text-sm font-mono bg-white p-2 rounded-lg border border-gray-200 break-all">{val}</p>            </div>          ))}        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}