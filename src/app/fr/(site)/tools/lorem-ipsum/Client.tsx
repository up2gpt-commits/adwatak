"use client";

import { useState } from "react";
import StructuredData, {
  toolSchema,
  faqSchema,
  breadcrumbSchema,
  speakableSchema,
  howToSchema,
} from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";
import ShareButtons from "../../../../components/ShareButtons";

const WORD_BANK = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum"
  .split(" ")
  .filter(Boolean);

const FIRST_PARAGRAPH_START =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit";

const faqs = [
  {
    question: "Qu'est-ce que le Lorem Ipsum ?",
    answer:
      "Le Lorem Ipsum est un texte factice utilisé pour remplir les mises en page avant que le contenu final ne soit prêt. Il aide les designers et les développeurs à évaluer l'espacement, la typographie et la hiérarchie visuelle sans être distraits par un contenu significatif.",
  },
  {
    question: "Pourquoi les designers utilisent-ils du texte factice ?",
    answer:
      "Le texte factice facilite le test du comportement d'un design avec des longueurs de paragraphes réalistes. Il maintient l'attention sur la mise en page, l'alignement et les proportions plutôt que sur le message lui-même.",
  },
  {
    question: "D'où vient le Lorem Ipsum ?",
    answer:
      "Le Lorem Ipsum trouve ses racines dans la littérature latine classique, généralement liée aux écrits de Cicéron. Au fil du temps, il est devenu le texte factice standard utilisé dans l'impression, l'édition et la conception de produits numériques.",
  },
  {
    question: "Combien de paragraphes puis-je générer ?",
    answer:
      "Cet outil vous permet de créer entre 1 et 20 paragraphes en un seul clic. Cette plage est utile pour tout, d'une maquette rapide à un prototype plus long ou un aperçu de mise en page d'impression.",
  },
  {
    question: "Le résultat est-il aléatoire à chaque fois ?",
    answer:
      "Oui. Chaque fois que vous cliquez sur Générer, l'outil crée de nouvelles longueurs de paragraphes et séquences de mots à partir de la banque de mots intégrée. Le premier paragraphe conserve l'ouverture familière, mais le reste change à chaque fois.",
  },
  {
    question: "Quelle est la différence entre le Lorem Ipsum anglais et arabe ?",
    answer:
      "Le Lorem Ipsum anglais est basé sur un texte factice de style latin et est utilisé dans les mises en page de gauche à droite. Le Lorem Ipsum arabe est meilleur pour tester les interfaces de droite à gauche et la typographie arabe.",
  },
  {
    question: "Puis-je utiliser le Lorem Ipsum commercialement ?",
    answer:
      "Oui. Le Lorem Ipsum est un texte de remplissage standard et peut être utilisé librement dans les maquettes commerciales, les présentations clients, les modèles et les démonstrations logicielles. Il est destiné à l'aperçu et à la mise en page plutôt qu'à la publication finale.",
  },
  {
    question: "Le Lorem Ipsum nuit-il au SEO ?",
    answer:
      "Le Lorem Ipsum lui-même ne nuit pas au SEO lorsque vous concevez localement ou travaillez sur des brouillons. Cependant, vous devez remplacer le texte factice avant de publier une page en ligne, car le contenu de remplissage incomplet n'est pas utile pour les moteurs de recherche ou les visiteurs.",
  },
];

const seoContent = [
  "Le Générateur Lorem Ipsum crée un texte factice d'apparence réaliste pour les designers, développeurs, marketeurs et étudiants qui ont besoin de blocs de contenu rapides pour les mises en page. Il est idéal pour tester les titres, paragraphes, cartes, pages d'atterrissage et sections éditoriales avant que le contenu réel ne soit disponible.",
  "Vous pouvez générer entre 1 et 20 paragraphes instantanément, et chaque clic produit un résultat différent. L'outil inclut également une fonction de copie rapide, facilitant le déplacement du texte factice vers Figma, les constructeurs de sites web, les éditeurs CMS, les outils de présentation ou les projets de code.",
  "Les cas d'utilisation courants incluent les wireframes, les maquettes, les prototypes d'applications, la conception d'impression, les brouillons de brochures, les pages d'atterrissage et les tests d'interface utilisateur. Comme les longueurs de paragraphes varient naturellement, la sortie est utile pour prévisualiser l'espacement, le rythme et l'habillage du texte à travers différents composants.",
  "Cet outil est entièrement gratuit, ne nécessite aucune inscription et fonctionne directement dans votre navigateur. Si vous avez besoin de contenu factice pour un flux de travail rapide, vous pouvez générer, copier et coller en quelques secondes seulement.",
];

const relatedTools = [
  { title: "Lorem Ipsum Arabe", icon: "📜", href: "/fr/tools/arabic-lorem" },
  { title: "Compteur de Mots", icon: "📝", href: "/fr/tools/word-counter" },
  { title: "Convertisseur de Casse", icon: "🔤", href: "/fr/tools/text-case" },
  { title: "Comparateur de Texte", icon: "⚖️", href: "/fr/tools/text-compare" },
  { title: "JSON Formatter", icon: "📋", href: "/fr/tools/json-formatter" },
  { title: "Éditeur Markdown", icon: "✍️", href: "/fr/tools/markdown-editor" },
];

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandomWord() {
  return WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)];
}

function capitalize(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function buildParagraph(wordCount: number, isFirst: boolean) {
  if (isFirst) {
    const starterWords = FIRST_PARAGRAPH_START.split(" ");
    const remainingCount = Math.max(wordCount - starterWords.length, 0);
    const words = [...starterWords];

    for (let i = 0; i < remainingCount; i += 1) {
      words.push(pickRandomWord());
    }

    let paragraph = `${FIRST_PARAGRAPH_START} ${words
      .slice(starterWords.length)
      .join(" ")}`.trim();

    paragraph = paragraph.replace(/\s+/g, " ");

    if (!/[.!?]$/.test(paragraph)) {
      paragraph += ".";
    }

    return paragraph;
  }

  const words: string[] = [];

  for (let i = 0; i < wordCount; i += 1) {
    words.push(pickRandomWord());
  }

  if (words.length > 0) {
    words[0] = capitalize(words[0]);
  }

  let paragraph = "";
  let sentenceLength = randomInt(8, 14);

  words.forEach((word, index) => {
    paragraph += word;

    const isLastWord = index === words.length - 1;
    const shouldBreakSentence =
      (index + 1) % sentenceLength === 0 && !isLastWord;

    if (isLastWord) {
      paragraph += ".";
    } else if (shouldBreakSentence) {
      paragraph += ". ";
      sentenceLength = randomInt(8, 14);

      if (words[index + 1]) {
        words[index + 1] = capitalize(words[index + 1]);
      }
    } else {
      paragraph += " ";
    }
  });

  return paragraph.trim().replace(/\s+\./g, ".");
}

function generateLorem(paragraphCount: number) {
  return Array.from({ length: paragraphCount }, (_, index) =>
    buildParagraph(randomInt(30, 70), index === 0)
  ).join("\n\n");
}

export default function Client() {
  const [paragraphs, setParagraphs] = useState(3);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const wordCount = result.trim() ? result.trim().split(/\s+/).length : 0;
  const charCount = result.length;

  const handleGenerate = () => {
    const safeCount = Math.min(20, Math.max(1, Number(paragraphs) || 1));
    setParagraphs(safeCount);
    setResult(generateLorem(safeCount));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;

    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main
      id="main"
      className="min-h-screen w-full bg-gradient-to-br from-[#161933] via-[#1B142C] to-[#0F101E] px-4 py-10 text-white"
    >
      <div className="max-w-[760px] mx-auto">
        <StructuredData
          data={toolSchema(
            "Générateur Lorem Ipsum Anglais",
            "Générateur Lorem Ipsum en ligne gratuit — créez du texte factice pour vos designs, sites web et maquettes. Générez 1 à 20 paragraphes instantanément.",
            "https://adwatak.cloud/fr/tools/lorem-ipsum",
            "fr",
            "Text"
          )}
        />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData
          data={howToSchema(
            "Comment Générer du Lorem Ipsum",
            "Outil en ligne gratuit. Fonctionne directement dans votre navigateur. Aucune inscription requise.",
            [
              { name: "Choisissez le nombre de paragraphes", text: "Sélectionnez entre 1 et 20 paragraphes à l'aide du champ de saisie." },
              { name: "Générez le texte", text: "Cliquez sur le bouton Générer pour créer un nouveau contenu Lorem Ipsum." },
              { name: "Copiez le résultat", text: "Cliquez sur Copier pour enregistrer le texte généré dans le presse-papiers." },
              { name: "Utilisez dans votre projet", text: "Collez-le dans votre design, maquette ou document." },
            ],
            "moins de 10 secondes",
            "fr"
          )}
        />
        <StructuredData
          data={breadcrumbSchema([
            { name: "Accueil", url: "https://adwatak.cloud/fr" },
            { name: "Outils Texte", url: "https://adwatak.cloud/fr/category/text" },
            {
              name: "Générateur Lorem Ipsum Anglais",
              url: "https://adwatak.cloud/fr/tools/lorem-ipsum",
            },
          ])}
        />
        <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

        <Breadcrumb
          lang="fr"
          category="Outils Texte"
          categorySlug="text"
          toolName="Générateur Lorem Ipsum Anglais"
        />

        <section
          aria-labelledby="lorem-ipsum-generator-title"
          className="mt-6 rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-8"
        >
          <div className="space-y-3">
            <h1
              id="lorem-ipsum-generator-title"
              className="text-3xl font-bold tracking-tight text-white md:text-4xl"
            >
              📜 Générateur Lorem Ipsum Anglais
            </h1>
            <p className="text-sm leading-7 text-white/75 md:text-base">
              Générez du texte Lorem Ipsum anglais propre pour les maquettes, wireframes, pages d'atterrissage, prototypes et mises en page d'impression.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label
                htmlFor="paragraph-count"
                className="mb-3 block text-sm font-medium text-white/85"
              >
                Nombre de paragraphes
              </label>
              <input
                id="paragraph-count"
                type="number"
                min={1}
                max={20}
                value={paragraphs}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (Number.isNaN(value)) {
                    setParagraphs(1);
                    return;
                  }
                  setParagraphs(Math.min(20, Math.max(1, value)));
                }}
                placeholder="Entrez une valeur de 1 à 20"
                className="h-14 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/40"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6C5CE7] px-6 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/60 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Générer
            </button>
          </div>
        </section>

        {result && (
          <section
            aria-labelledby="generated-output-title"
            className="mt-6 rounded-3xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:p-8"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  id="generated-output-title"
                  className="text-2xl font-semibold text-white"
                >
                  Texte Généré
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/70">
                  <span>Mots : {wordCount}</span>
                  <span>Caractères : {charCount}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-5 text-sm font-medium text-white transition hover:border-[#6C5CE7]/60 hover:bg-[#6C5CE7]/15 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50"
              >
                {copied ? "Copié !" : "Copier"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-black/10 p-5">
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-8 text-white/85 md:text-base">
                {result}
              </pre>
            </div>
          </section>
        )}

        <SEOContent content={seoContent} lang="fr" />
        <FAQSection faqs={faqs} lang="fr" />
        <RelatedTools tools={relatedTools} lang="fr" />
        <ShareButtons lang="fr" />
      </div>
    </main>
  );
}
