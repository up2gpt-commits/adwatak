"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qui fait un mot de passe fort ?",
    "answer": "Au moins 12+ caractères, mélange de majuscules, minuscules, chiffres et symboles. Pas de mots du dictionnaire, aucune information personnelle ni schéma répétitif. « Correct-Horse-Battery-Staple » (mots aléatoires) est robuste et mémorable. « P@ssw0rd123! » est faible malgré les symboles."
  },
  {
    "question": "Quelle longueur doit avoir un mot de passe ?",
    "answer": "8 caractères = cassé instantanément. 10 caractères = quelques heures à quelques jours. 12 caractères = des siècles. 14+ caractères = pratiquement incassable avec les technologies actuelles. Visez toujours 14+ caractères. La longueur prime sur la complexité — un long mot de passe simple bat un court mot de passe complexe."
  },
  {
    "question": "Devrais-je utiliser un gestionnaire de mots de passe ?",
    "answer": "Oui — essentiel en 2024. Les gestionnaires de mots de passe génèrent et stockent des mots de passe uniques pour chaque site. Vous ne retenez qu'un mot de passe maître. Meilleures options : Bitwarden (gratuit, open source), 1Password, Apple Keychain, LastPass, Dashlane."
  },
  {
    "question": "Qu'est-ce que l'authentification à deux facteurs / multifacteur ?",
    "answer": "Two-Factor Authentication — a second layer beyond password. Types: SMS code (least secure — SIM swap attacks), authenticator app (Google Authenticator, Authy — more secure), hardware key (YubiKey — most secure). Always enable 2FA where available."
  },
  {
    "question": "À quelle fréquence devrais-je changer mes mots de passe ?",
    "answer": "Ancien conseil : tous les 90 jours. Conseil actuel : ne changer que si compromis. Utilisez des mots de passe uniques partout + 2FA. Si un site est piraté, changez ce mot de passe en particulier. Le NIST recommande désormais de ne pas imposer de changements périodiques."
  },
  {
    "question": "Qu'est-ce qu'une phrase de passe ?",
    "answer": "Une séquence de mots aléatoires. « purple-turtle-umbrella-dragon-7 » est une phrase de passe. Facile à retenir, difficile à craquer. XKCD a popularisé ceci : « correct horse battery staple » (44 bits d'entropie). Meilleur que « Tr0ub4dor&3 » (28 bits)."
  },
  {
    "question": "Quels mots de passe devrais-je éviter ?",
    "answer": "123456 (le plus courant), password, qwerty, letmein, admin, votre nom, date de naissance, nom de votre animal, 'password1', nom de votre entreprise, asdfghjkl, iloveyou, monkey, master, et tout motif de clavier. 80 % des violations exploitent des identifiants compromis."
  },
  {
    "question": "Comment les pirates informatiques craquent-ils les mots de passe ?",
    "answer": "Force brute (tenter toutes les combinaisons — lent), attaque par dictionnaire (mots courants d'abord), tables arc-en-ciel (hachages précalculés), rechargement d'identifiants (utiliser des mots de passe fuités sur d'autres sites), phishing (piéger l'utilisateur pour le faire révéler), et ingénierie sociale."
  },
  {
    "question": "Qu'est-ce que l'entropie dans les mots de passe ?",
    "answer": "Une mesure de l'imprévisibilité en bits. Chaque bit double le nombre de suppositions nécessaires. 28 bits (Tr0ub4dor&3) = 268 millions de suppositions — craqué en quelques minutes. 44 bits (correct horse) = 17,6 billions de suppositions — des siècles. Notre générateur crée des mots de passe avec plus de 80 bits d'entropie."
  },
  {
    "question": "Qu'est-ce qui rend un mot de passe faible ?",
    "answer": "Common patterns (password1, summer2024), personal info (name, pet, birthday, anniversary), single dictionary word, keyboard pattern (qwerty, 12345), repeating characters (aaa111), and extremely short passwords (<10 chars)."
  },
  {
    "question": "Puis-je réutiliser des mots de passe ?",
    "answer": "Jamais — réutiliser un mot de passe est l'erreur n° 1 en sécurité. Si un site est compromis, les attaquants essaient ce mot de passe sur le e-mail, la banque et les réseaux sociaux. Utilisez un mot de passe unique pour chaque site. Les gestionnaires de mots de passe facilitent la tâche."
  },
  {
    "question": "Quel est le mot de passe le plus sécurisé ?",
    "answer": "16+ caractères aléatoires parmi les 4 types (majuscule, minuscule, chiffre, symbole). Exemple issu de notre générateur : 'kX9#mP2$vL5@nR7&'. 94^16 ≈ 2^104 combinaisons possibles. À 10 milliards de tentatives/seconde : plus de 10 milliards d'années pour la force brute."
  }
];const relatedTools = [  { title: "Générateur de QR Code", icon: "📱", href: "/fr/tools/qr-generator" },  { title: "Générateur de Hachage", icon: "#️⃣", href: "/fr/tools/hash-generator" },  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },  { title: "Nombre Aléatoire", icon: "🎲", href: "/fr/tools/random-number" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },];const seoContent=[
  "Notre générateur de mots de passe crée instantanément des mots de passe forts et aléatoires. Choisissez la longueur (8-32 caractères), incluez majuscules, minuscules, chiffres et symboles. Chaque mot de passe est généré dans votre navigateur — jamais envoyé à un serveur. Gratuit et privé.",
  "Exemple : mot de passe de 16 caractères avec tous les types de caractères : 'kX9#mP2$vL5@nR7&'. Ce mot de passe a 94^16 ≈ 2^104 combinaisons possibles. Aux vitesses de craquage actuelles, il faudrait des milliards d'années pour le casser. C'est de la vraie sécurité.",
  "Les mots de passe courts sont dangereux : un mot de passe de 8 caractères avec majuscules, minuscules et chiffres a 62^8 ≈ 218 billions de combinaisons — cassable en quelques heures avec un bon GPU. Un mot de passe de 14 caractères a 62^14 ≈ 12 billions de billions — pratiquement incassable.",
  "Bonnes pratiques : Utilisez des mots de passe de 14 caractères ou plus. Générez-en un aléatoire pour chaque compte. Stockez-les dans un gestionnaire de mots de passe (Bitwarden/1Password). Activez l'authentification à deux facteurs (2FA/MFA) partout. Ne réutilisez jamais les mots de passe. Utilisez notre générateur — il est gratuit et respectueux de la vie privée.",
  "Liés : Utilisez avec notre générateur de hachage pour vérifier l'intégrité des mots de passe. L'outil de nombres aléatoires crée des codes PIN. Le générateur de QR peut encoder des mots de passe pour un partage contrôlé. Le compteur de mots aide lorsque les mots de passe ont des limites de caractères.",
  "Votre mot de passe est la première ligne de défense. 80 % des violations de données impliquent des mots de passe faibles ou volés. Notre générateur élimine le maillon le plus faible — la prévisibilité humaine. Générez une fois par compte, stockez dans un gestionnaire de mots de passe, et ne regardez jamais en arrière.",
];export default function Client() {  const [length, setLength] = useState(16);  const [uppercase, setUppercase] = useState(true);  const [lowercase, setLowercase] = useState(true);  const [numbers, setNumbers] = useState(true);  const [symbols, setSymbols] = useState(true);  const [password, setPassword] = useState("");  const generate = () => {    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ", lower = "abcdefghijklmnopqrstuvwxyz", num = "0123456789", sym = "!@#$%^&*()_+-=[]{}|;:,.<>?";    let chars = "";    if (uppercase) chars += upper;    if (lowercase) chars += lower;    if (numbers) chars += num;    if (symbols) chars += sym;    if (!chars) return;    let result = "";    const array = new Uint32Array(length);    crypto.getRandomValues(array);    for (let i = 0; i < length; i++) result += chars[array[i] % chars.length];    setPassword(result);  };  const schemaName = "Générateur de Mots de Passe";const schemaDesc = `Online Password Generator - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/password-generator";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Générateurs", url: "https://adwatak.cloud/fr/category/generators" },  { name: "Générateur de Mots de Passe", url: "https://adwatak.cloud/fr/tools/password-generator" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Générateurs" categorySlug="security-tools" toolName="Générateur de mots de passe" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">Générateur de mots de passe</h1>        <p className="text-sm text-gray-500 mb-6">Générez des mots de passe sécurisés</p>        <div className="mb-4"><label className="block text-sm font-semibold text-gray-700 mb-1.5">Length: {length}</label><input type="range" min="8" max="32" value={length} onChange={(e) => setLength(parseInt(e.target.value))} className="w-full" /></div>        <div className="grid grid-cols-2 gap-3 mb-4">          {[{ l: "Uppercase (A-Z)", v: uppercase, s: setUppercase }, { l: "Lowercase (a-z)", v: lowercase, s: setLowercase }, { l: "Numbers (0-9)", v: numbers, s: setNumbers }, { l: "Symbols (!@#$)", v: symbols, s: setSymbols }].map((opt) => (            <label key={opt.l} className="flex items-center gap-2 text-sm p-3 border-2 border-gray-200 rounded-xl cursor-pointer">              <input type="checkbox" checked={opt.v} onChange={() => opt.s(!opt.v)} className="w-4 h-4" />              {opt.l}            </label>          ))}        </div>        <button onClick={generate} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Générer un mot de passe</button>      </div>      {password && (        <div className="bg-green-50 rounded-xl p-5 border border-green-200 mb-6 text-center">          <p className="text-xs text-green-600 mb-1">Your Password</p>          <p className="text-xl font-mono font-bold text-green-900 select-all break-all">{password}</p>          <button onClick={() => navigator.clipboard.writeText(password)} className="mt-2 bg-green-600 text-white font-semibold px-4 py-1.5 rounded-xl border-none text-sm cursor-pointer">Copier</button>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}