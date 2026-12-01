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
    question: "What is Lorem Ipsum?",
    answer:
      "Lorem Ipsum is placeholder text used to fill layouts before final copy is ready. It helps designers and developers judge spacing, typography, and visual hierarchy without being distracted by meaningful content.",
  },
  {
    question: "Why do designers use placeholder text?",
    answer:
      "Placeholder text makes it easier to test how a design behaves with realistic paragraph lengths. It keeps attention on the layout, alignment, and proportions instead of the message itself.",
  },
  {
    question: "Where does Lorem Ipsum come from?",
    answer:
      "Lorem Ipsum has roots in classical Latin literature, commonly linked to Cicero's writings. Over time it became the standard dummy text used in printing, publishing, and digital product design.",
  },
  {
    question: "How many paragraphs can I generate?",
    answer:
      "This tool lets you create between 1 and 20 paragraphs in a single click. That range is useful for everything from a quick mockup to a longer prototype or print layout preview.",
  },
  {
    question: "Is the result random each time?",
    answer:
      "Yes. Every time you click Generate, the tool creates fresh paragraph lengths and word sequences from the built-in word bank. The first paragraph keeps the familiar opening, but the rest still changes on each run.",
  },
  {
    question: "What is the difference between English Lorem Ipsum and Arabic Lorem Ipsum?",
    answer:
      "English Lorem Ipsum is based on Latin-style placeholder text and is commonly used in left-to-right layouts. Arabic Lorem Ipsum is better for testing right-to-left interfaces, Arabic typography, and region-specific design flows.",
  },
  {
    question: "Can I use Lorem Ipsum commercially?",
    answer:
      "Yes. Lorem Ipsum is standard filler text and can be used freely in commercial mockups, client presentations, templates, and software demos. It is intended for preview and layout purposes rather than final publishing.",
  },
  {
    question: "Does Lorem Ipsum hurt SEO?",
    answer:
      "Lorem Ipsum itself does not hurt SEO while you are designing locally or working on drafts. However, you should replace placeholder text before publishing a live page, because unfinished filler content is not useful for search engines or visitors.",
  },
];

const seoContent = [
  "The Lorem Ipsum Generator creates realistic-looking placeholder text for designers, developers, marketers, and students who need fast content blocks for layouts. It is ideal for testing headings, paragraphs, cards, landing pages, and editorial sections before real copy is available.",
  "You can generate between 1 and 20 paragraphs instantly, and every click produces a different result. The tool also includes a quick copy feature, making it easy to move placeholder text into Figma, website builders, CMS editors, presentation tools, or code projects.",
  "Common use cases include wireframes, mockups, app prototypes, print design, brochure drafts, landing pages, and UI testing. Because the paragraph lengths vary naturally, the output is useful for previewing spacing, rhythm, and text wrapping across different components.",
  "This tool is completely free, requires no signup, and runs directly in your browser. If you need placeholder content for a fast workflow, you can generate, copy, and paste it in just a few seconds.",
];

const relatedTools = [
  { title: "Arabic Lorem Ipsum", icon: "📜", href: "/en/tools/arabic-lorem" },
  { title: "Word Counter", icon: "📝", href: "/en/tools/word-counter" },
  { title: "Text Case Converter", icon: "🔤", href: "/en/tools/text-case" },
  { title: "Text Compare", icon: "⚖️", href: "/en/tools/text-compare" },
  { title: "JSON Formatter", icon: "📋", href: "/en/tools/json-formatter" },
  { title: "Markdown Editor", icon: "✍️", href: "/en/tools/markdown-editor" },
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
            "English Lorem Ipsum Generator",
            "Free online Lorem Ipsum generator — create placeholder text for designs, websites, mockups. Generate 1-20 paragraphs instantly.",
            "https://adwatak.cloud/en/tools/lorem-ipsum",
            "en",
            "Text"
          )}
        />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData
          data={howToSchema(
            "How to Generate Lorem Ipsum",
            "Free online tool. Generate placeholder text instantly in your browser.",
            [
              { name: "Select paragraphs", text: "Choose between 1 and 20 paragraphs using the input field." },
              { name: "Generate text", text: "Click the Generate button to create fresh Lorem Ipsum content." },
              { name: "Copy the result", text: "Click Copy to save the generated text to your clipboard." },
              { name: "Use in your project", text: "Paste it into your design, mockup, or document." },
            ],
            "less than 10 seconds",
            "en"
          )}
        />
        <StructuredData
          data={breadcrumbSchema([
            { name: "Home", url: "https://adwatak.cloud/en" },
            { name: "Text Tools", url: "https://adwatak.cloud/en/category/text" },
            {
              name: "English Lorem Ipsum Generator",
              url: "https://adwatak.cloud/en/tools/lorem-ipsum",
            },
          ])}
        />
        <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

        <Breadcrumb
          lang="en"
          category="Text Tools"
          categorySlug="text"
          toolName="English Lorem Ipsum Generator"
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
              📜 English Lorem Ipsum Generator
            </h1>
            <p className="text-sm leading-7 text-white/75 md:text-base">
              Generate clean English Lorem Ipsum placeholder text for mockups,
              wireframes, landing pages, prototypes, and print layouts.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label
                htmlFor="paragraph-count"
                className="mb-3 block text-sm font-medium text-white/85"
              >
                Number of paragraphs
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
                placeholder="Enter a value from 1 to 20"
                className="h-14 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/40"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6C5CE7] px-6 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/60 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Generate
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
                  Generated Text
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/70">
                  <span>Words: {wordCount}</span>
                  <span>Characters: {charCount}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-5 text-sm font-medium text-white transition hover:border-[#6C5CE7]/60 hover:bg-[#6C5CE7]/15 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-black/10 p-5">
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-8 text-white/85 md:text-base">
                {result}
              </pre>
            </div>
          </section>
        )}

        <SEOContent content={seoContent} lang="en" />
        <FAQSection faqs={faqs} lang="en" />
        <RelatedTools tools={relatedTools} lang="en" />
        <ShareButtons lang="en" />
      </div>
    </main>
  );
}
