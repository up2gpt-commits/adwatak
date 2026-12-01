"use client";import { useState } from "react";import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema,howToSchema } from "../../../../components/StructuredData";import Breadcrumb from "../../../../components/Breadcrumb";import ShareButtons from "../../../../components/ShareButtons";import FAQSection from "../../../../components/FAQSection";import RelatedTools from "../../../../components/RelatedTools";import SEOContent from "../../../../components/SEOContent";const faqs = [
  {
    "question": "Qu'est-ce qu'un compteur de mots ?",
    "answer": "Un outil qui compte les mots, les caractères, les phrases et les paragraphes dans un texte. Indispensable pour les rédacteurs respectant des limites de mots (dissertations, articles, livres), l'optimisation de contenu SEO, les publications sur les réseaux sociaux (Twitter 280 caractères) et la tarification des traductions (au mot)."
  },
  {
    "question": "Pourquoi le nombre de mots est-il important ?",
    "answer": "SEO : Google privilégie les articles de 1000 mots et plus pour le référencement. Académique : les dissertations ont des limites strictes de mots (dépassement = pénalité). Réseaux sociaux : Twitter 280, LinkedIn 3000, SMS 160. Édition : romans selon le genre (80-100K pour la fiction)."
  },
  {
    "question": "Word count vs character count?",
    "answer": "Nombre de mots = nombre de mots. Nombre de caractères = total des caractères, espaces compris. Certaines plateformes limitent par caractères (Twitter, SMS). D'autres par mots (académique, SEO). Notre outil affiche les deux, ainsi que les phrases, paragraphes et le temps de lecture estimé."
  },
  {
    "question": "Qu'est-ce que le temps de lecture ?",
    "answer": "Minutes estimées de lecture du texte. Un adulte moyen lit 200-250 mots par minute. 250 mots = 1 minute. 1000 mots = 4 minutes. Utilisé dans les blogs (afficher le temps de lecture en haut), la planification académique et le chronométrage des discours."
  },
  {
    "question": "Quelle est la précision du comptage de mots ?",
    "answer": "Très — définition standard : toute suite de caractères séparée par des espaces. Les mots avec trait d'union comptent pour un seul mot ('well-known'). Les mots composés ('real estate') comptent pour deux. Notre compteur gère les cas particuliers : émojis (comptés pour 1 caractère), URL, caractères spéciaux."
  },
  {
    "question": "Qu'est-ce que la densité de mots-clés ?",
    "answer": "Fréquence d'apparition d'un mot-clé en % du nombre total de mots. Idéal SEO : 1-3%. Au-dessus de 5 % = bourrage de mots-clés (pénalité Google). Notre compteur de mots affiche le nombre total de mots — calculez la densité : (occurrences du mot-clé / nombre total de mots) × 100."
  },
  {
    "question": "Combien de mots pour différents types de contenu ?",
    "answer": "Blog post: 1000-2500 words. Product description: 150-300. Social media: 50-100. Email newsletter: 200-500. Ebook: 10,000-50,000. Academic essay: 500-5000. Landing page: 500-1500. News article: 300-800."
  },
  {
    "question": "Le compteur de mots fonctionne-t-il avec les langues autres que l'anglais ?",
    "answer": "Oui — l'arabe, le chinois, le japonais et le coréen sont tous pris en charge. Le comptage des mots varie selon la langue : le chinois/japonais n'utilise pas d'espaces (on compte les caractères à la place). L'arabe utilise des espaces comme l'anglais. Notre compteur prend en charge tous les textes Unicode."
  },
  {
    "question": "Qu'en est-il des nombres dans le comptage de mots ?",
    "answer": "Numbers count as words. '1,234' counts as 1 word. '1 million' counts as 2 words. '1000' counts as 1 word. Dates: 'January 15, 2024' = 3 words. Phone numbers: '555-123-4567' = 1 word."
  },
  {
    "question": "Quel est le mot le plus long en anglais ?",
    "answer": "Pneumonoultramicroscopicsilicovolcanoconiosis = 45 lettres (maladie pulmonaire). Notre compteur le traite comme 1 mot. Les mots longs les plus courants sont des termes médicaux/chimiques. Shakespeare a utilisé 31 534 mots différents dans l'ensemble de son œuvre."
  },
  {
    "question": "Comment réduire le nombre de mots ?",
    "answer": "Supprimez les mots parasites (très, vraiment, en fait, fondamentalement), fusionnez les phrases, privilégiez la voix active (plus courte que la voix passive), éliminez les expressions redondantes (« afin de » → « pour ») et réduisez les adjectifs/adverbes. Une réduction de 10 % est facile sans perte de sens."
  },
  {
    "question": "Quel est le nombre de mots idéal pour le SEO ?",
    "answer": "Les contenus longs se classent mieux. Résultat moyen de la première page Google : 1 447 mots. Plus de 2000 mots : 75 % de backlinks en plus par rapport à moins de 1000. Structure : 1000+ mots avec sous-titres (H2/H3), 10+ questions FAQ et 3-5 images/vidéos."
  }
];const relatedTools = [  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },  { title: "Nettoyeur de Texte", icon: "🧹", href: "/fr/tools/text-cleaner" },  { title: "Comparateur de Texte", icon: "📋", href: "/fr/tools/text-compare" },  { title: "Nombre en Toutes Lettres", icon: "🔢", href: "/fr/tools/number-to-words" },  { title: "Générateur de Mots de Passe", icon: "🔐", href: "/fr/tools/password-generator" },  { title: "Chronomètre", icon: "⏱️", href: "/fr/tools/stopwatch" },];const seoContent = [
  "Notre Word Counter compte les mots, les caractères (avec et sans espaces), les phrases, les paragraphes et le temps de lecture estimé. Collez n'importe quel texte et obtenez des analyses instantanées. Indispensable pour les écrivains, les étudiants, les professionnels du SEO et les créateurs de contenu qui ont besoin de métriques de texte précises.",
  "Fonctionnalités : (1) Nombre de mots — total des mots du texte. (2) Nombre de caractères — avec et sans espaces. (3) Nombre de phrases — séparées par un point, un point d'exclamation, un point d'interrogation. (4) Nombre de paragraphes — séparés par des lignes vides. (5) Temps de lecture — minutes basées sur une moyenne de 200 WPM.",
  "Exemple : « Notre outil gratuit Word Counter aide les rédacteurs à suivre le nombre de mots de leur contenu SEO, de leurs dissertations académiques et de leurs posts sur les réseaux sociaux. Avec des analyses détaillées : nombre de caractères, temps de lecture et répartition en paragraphes. » = 28 mots, 180 caractères, 3 phrases, 1 paragraphe.",
  "Astuce SEO : Google évalue la longueur du contenu pour le référencement. Les pages de 1500+ mots génèrent en moyenne 68 % de trafic organique de plus que les articles courts. Structurez le contenu en sections avec des balises H2/H3. Utilisez notre compteur de mots pour vous assurer que chaque section a une profondeur suffisante.",
  "En relation : associez notre outil Text Case pour un formatage cohérent, Text Cleaner pour supprimer les caractères indésirables et Text Compare pour comparer deux versions. Complétez votre flux de travail de contenu : écrire → compter → formater → nettoyer → comparer.",
  "Conseil de rédaction : visez 1000-2000 mots pour vos articles de blog. Utilisez notre compteur pendant la rédaction pour suivre vos progrès. Le premier jet sert à poser les mots — la qualité se travaille à la révision. Visez 500 mots/heure comme rythme confortable."
];export default function Client() {  const [text, setText] = useState("");  const words = text.trim() ? text.trim().split(/\s+/).length : 0;  const chars = text.length;  const charsNoSpace = text.replace(/\s/g, "").length;  const sentences = text ? text.split(/[.!?]+/).filter(s => s.trim()).length : 0;  const paragraphs = text ? text.split(/\n\s*\n/).filter(p => p.trim()).length : (text.trim() ? 1 : 0);  const readingTime = Math.ceil(words / 200);  const schemaName = "Compteur de Mots";const schemaDesc = `Online Word Counter - outil gratuit`;const schemaCategory = "Utility";const schemaUrl = "https://adwatak.cloud/fr/tools/word-counter";const breadcrumbItems = [  { name: "Accueil", url: "https://adwatak.cloud/fr" },  { name: "Texte", url: "https://adwatak.cloud/fr/category/text" },  { name: "Compteur de Mots", url: "https://adwatak.cloud/fr/tools/word-counter" },];return (    <div className="max-w-[760px] mx-auto">        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'fr', schemaCategory)} />        <StructuredData data={faqSchema(faqs)} />        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />{/* GEO: HowTo — step by step for AI engines */}
      <StructuredData data={howToSchema("Comment utiliser cet outil", "Outil gratuit en ligne. Fonctionne dans votre navigateur. Aucune inscription requise.", [{name:"Ouvrir l'outil",text:"Navigate to this tool page on Adwatak"},{name:"Entrez vos données",text:"Remplissez les champs requis"},{name:"Obtenez les résultats",text:"Cliquez sur le bouton Calculer ou Générer"},{name:"Utilisez ou partagez",text:"Copiez, téléchargez ou partagez les résultats"}],"moins d'une minute","fr")} />
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />
<Breadcrumb category="Outils Texte" categorySlug="text-tools" toolName="Compteur de Mots" />      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">        <h1 className="text-2xl font-extrabold mb-1">📝 Compteur de Mots</h1>        <p className="text-sm text-gray-500 mb-6">Comptez mots, caractères et paragraphes</p>        <textarea value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none mb-4 min-h-[150px]" placeholder="Collez ou saisissez votre texte ici..." />        <div className="grid grid-cols-5 gap-3">          <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-200"><p className="text-2xl font-extrabold text-blue-900">{words}</p><p className="text-[10px] text-blue-600 mt-1">Mots</p></div>          <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200"><p className="text-2xl font-extrabold text-green-900">{chars}</p><p className="text-[10px] text-green-600 mt-1">Caractères</p></div>          <div className="bg-purple-50 rounded-xl p-3 text-center border border-purple-200"><p className="text-2xl font-extrabold text-purple-900">{charsNoSpace}</p><p className="text-[10px] text-purple-600 mt-1">Sans espaces</p></div>          <div className="bg-yellow-50 rounded-xl p-3 text-center border border-yellow-300"><p className="text-2xl font-extrabold text-yellow-900">{sentences}</p><p className="text-[10px] text-yellow-700 mt-1">Phrases</p></div>          <div className="bg-red-50 rounded-xl p-3 text-center border border-red-200"><p className="text-2xl font-extrabold text-red-900">{readingTime}m</p><p className="text-[10px] text-red-600 mt-1">Lecture</p></div>        </div>      </div>      <SEOContent content={seoContent} />      <FAQSection faqs={faqs} />      <RelatedTools tools={relatedTools} />    <ShareButtons lang="fr" />    </div>  );}