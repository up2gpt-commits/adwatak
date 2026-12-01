"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un comparateur de texte ?",
    "answer": "Un outil qui compare deux textes et met en évidence les différences. Affiche les mots/lignes ajoutés, supprimés et modifiés. Indispensable pour les développeurs (diff de code), les éditeurs (comparaison de brouillons) et toute personne suivant les modifications entre les versions."
  },
  {
    "question": "Comment fonctionne la comparaison de texte ?",
    "answer": "Utilise un algorithme de diff (généralement Longest Common Subsequence). Il repère la plus longue séquence de caractères/lignes commune aux deux textes, puis affiche ce qui diffère. Texte ajouté en vert (+), supprimé en rouge (-), inchangé en gris."
  },
  {
    "question": "Quand utiliser un comparateur de texte ?",
    "answer": "Code review — compare two versions of a file. Editing — compare original vs revised paragraphs. Plagiarism check — compare student paper vs source. Version control — before committing changes. Legal — compare contract drafts."
  },
  {
    "question": "Quelle est la différence entre ligne par ligne et mot par mot ?",
    "answer": "Line-by-line: compares whole lines. Best for code diff (one function changed = one line). Word-by-word: compares individual words within lines. Best for text editing (specific word changes in a paragraph). Our tool supports both."
  },
  {
    "question": "En quoi est-ce différent du contrôle de version (git) ?",
    "answer": "Git diff fait la même chose pour les fichiers suivis. Notre outil fonctionne avec n'importe quel texte — aucun dépôt git requis. Il suffit de coller deux versions et de comparer instantanément. Idéal pour des comparaisons rapides sans commit."
  },
  {
    "question": "Puis-je comparer de gros fichiers ?",
    "answer": "Notre outil fonctionne mieux avec des fichiers de moins de 50 Ko. Pour la comparaison de gros fichiers : utilisez git diff, la commande diff dans le terminal, ou des outils de diff dédiés (Beyond Compare, Meld, WinMerge). Les limites de mémoire du navigateur s'appliquent pour les fichiers volumineux."
  },
  {
    "question": "Qu'est-ce qu'un diff unifié ?",
    "answer": "Un format compact affichant les lignes modifiées avec leur contexte : '@@ -1,3 +1,4 @@ ...'. Les lignes précédées d'un moins = supprimées. Les lignes précédées d'un plus = ajoutées. Les lignes de contexte (sans préfixe) = inchangées. Utilisé dans les patches, git format-patch et les outils de revue de code."
  },
  {
    "question": "Qu'est-ce qu'un diff côte à côte ?",
    "answer": "Deux panneaux : original à gauche, modifié à droite. Les modifications sont surlignées directement dans le texte. Idéal pour la comparaison visuelle de longs textes. Utilisé dans les IDE (VS Code, IntelliJ), les pull requests GitHub et notre outil de comparaison de texte."
  },
  {
    "question": "Comment vérifier le plagiat avec la comparaison de texte ?",
    "answer": "Collez la source A (travail de l'étudiant) et la source B (source originale). Le diff montre les correspondances exactes (aucun changement), les sections reformulées (changement partiel) et les ajouts. Ce n'est pas un substitut aux outils dédiés de détection de plagiat (Turnitin, Grammarly)."
  },
  {
    "question": "Quel est le meilleur algorithme de diff ?",
    "answer": "Myers diff (utilisé par git) — génère des diffs minimaux et propres. Patience diff (utilisé par bazaar) — mieux adapté aux textes structurés. Histogram diff — mieux adapté aux fichiers volumineux. Notre outil utilise une sortie au format Myers pour des diffs propres et lisibles."
  },
  {
    "question": "Comment ignorer les espaces dans le diff ?",
    "answer": "Certains outils de diff disposent d'un mode « ignorer les espaces ». Dans git : git diff -w (ignorer tous les espaces) ou git diff --ignore-space-change (ignorer le nombre d'espaces). Notre outil n'ignore pas automatiquement les espaces — nettoyez votre texte au préalable."
  },
  {
    "question": "Qu'est-ce qu'un fichier patch ?",
    "answer": "Un fichier .patch ou .diff montrant les modifications nécessaires pour passer de la version A à la version B. Créé avec git diff > changes.patch. Appliqué avec git apply changes.patch. Utilisé dans les contributions open source (envoi de patches par email, revue de code avec Gerrit)."
  }
];const relatedTools = [  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },  { title: "Formateur JSON", icon: "📋", href: "/fr/tools/json-formatter" },  { title: "Encodeur Base64", icon: "🔐", href: "/fr/tools/base64-encoder" },  { title: "Générateur de Hachage", icon: "#️⃣", href: "/fr/tools/hash-generator" },];const seoContent = [
  "Notre outil Text Compare affiche instantanément les différences entre deux versions d'un texte. Collez le texte original et le texte modifié, cliquez sur Compare, et visualisez les ajouts (en vert), les suppressions (en rouge) et le texte inchangé. Idéal pour les développeurs, les éditeurs, les rédacteurs et tous ceux qui suivent les modifications.",
  "Fonctionnement : Saisissez votre texte original (Version A) et votre texte modifié (Version B). L'algorithme trouve la plus longue sous-séquence commune entre les deux versions. Les différences sont surlignées : fond vert = texte ajouté, fond rouge = texte supprimé, sans surbrillance = inchangé.",
  "Example: Version A: 'The quick brown fox jumps over the lazy dog.' Version B: 'The quick brown fox leaps over the energetic dog.' Comparison shows: 'jumps' deleted (red), 'leaps' added (green), 'lazy' deleted (red), 'energetic' added (green). Instant visual diff.",
  "Cas d'usage : (1) Revue de code — comparez les modifications de code avant le commit. (2) Réécriture — visualisez les changements éditoriaux entre les brouillons. (3) Revue de contrat — repérez les modifications dans les documents juridiques. (4) Traduction — comparez le texte original et la version traduite. (5) Académique — vérifiez les révisions des étudiants.",
  "En lien : utilisez notre outil Text Cleaner pour normaliser le texte avant comparaison (suppression des espaces et sauts de ligne superflus). L'outil Text Case assure un formatage cohérent. Word Counter mesure les variations de longueur. Un flux de travail texte complet, au même endroit.",
  "Notre comparaison s'exécute entièrement dans votre navigateur — aucun texte n'est envoyé aux serveurs. Rapide, confidentiel et précis. Idéal pour les documents sensibles où la confidentialité est essentielle."
];export default function Client() {  const [textA, setTextA] = useState("");  const [textB, setTextB] = useState("");  const [diffs, setDiffs] = useState<{ text: string; type: "same" | "added" | "removed" }[]>([]);  const [compared, setCompared] = useState(false);    const compare = () => {
    // Word-level LCS (Longest Common Subsequence) diff
    const wordsA = textA.split(/(\s+|(?=\b))/);
    const wordsB = textB.split(/(\s+|(?=\b))/);
    const clean = (w: string) => w.replace(/\s+/g, "");
    const m = wordsA.length, n = wordsB.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++)
      for (let j = 1; j <= n; j++)
        dp[i][j] = clean(wordsA[i - 1]) === clean(wordsB[j - 1])
          ? dp[i - 1][j - 1] + 1
          : Math.max(dp[i - 1][j], dp[i][j - 1]);
    const result: { text: string; type: "same" | "added" | "removed" }[] = [];
    const addSpan = (t: string, type: "same" | "added" | "removed") => {
      if (!t) return;
      const last = result[result.length - 1];
      if (last && last.type === type) last.text += t;
      else result.push({ text: t, type });
    };
    let i = m, j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && clean(wordsA[i - 1]) === clean(wordsB[j - 1])) {
        addSpan(wordsA[i - 1], "same"); i--; j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        addSpan(wordsB[j - 1], "added"); j--;
      } else {
        addSpan(wordsA[i - 1], "removed"); i--;
      }
    }
    result.reverse();
    setDiffs(result);
    setCompared(true);
  };
  const schemaName = "Comparateur de Texte";const schemaDesc = `Online Text Compare - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/text-compare";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Texte", url: "https://adwatak.cloud/fr/category/text" },  { name: "Comparateur de Texte", url: "https://adwatak.cloud/fr/tools/text-compare" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Texte" categorySlug="text-tools" toolName="Comparaison de texte" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📋 Text Compare</h1>        <p className="text-sm text-gray-500 mb-6">Comparez deux textes pour trouver les différences</p>        <div className="grid grid-cols-2 gap-4 mb-4">          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Version A (Original)</label><textarea value={textA} onChange={(e) => setTextA(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none min-h-[120px]" placeholder="Texte original..." /></div>          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">Version B (Modified)</label><textarea value={textB} onChange={(e) => setTextB(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none min-h-[120px]" placeholder="Texte modifié..." /></div>        </div>        <button onClick={compare} className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">Comparer</button>      </div>      {compared && (        <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">          <p className="text-xs text-gray-600 mb-2">            <span className="bg-green-200 px-1">Green</span> = Added &nbsp;            <span className="bg-red-200 px-1">Red</span> = Removed &nbsp;            <span className="bg-gray-100 px-1">Aucun surlignage</span> = Unchanged          </p>          <div className="bg-white p-4 rounded-lg border border-gray-200 text-sm leading-7" style={{ wordBreak: "break-word" }}>            {diffs.map((d, i) => (              <span key={i} className={d.type === "added" ? "bg-green-200" : d.type === "removed" ? "bg-red-200" : ""}>{d.text}</span>            ))}          </div>        </div>      )}      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}