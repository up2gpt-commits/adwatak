"use client";

import { useState } from "react";
import StructuredData, {
  toolSchema,
  faqSchema,
  breadcrumbSchema,
  speakableSchema,
  howToSchema,
} from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import ShareButtons from "../../../components/ShareButtons";

const WORD_BANK = "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum"
  .split(" ")
  .filter(Boolean);

const FIRST_PARAGRAPH_START =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit";

const faqs = [
  {
    question: "ما هو Lorem Ipsum؟",
    answer:
      "Lorem Ipsum هو نص وهمي يُستخدم في التصميم والطباعة كعنصر نائب قبل إضافة النص الحقيقي. يساعد المصممين والمطورين على الحكم على التباعد والطباعة والتسلسل البصري دون تشتيت بالمحتوى الحقيقي.",
  },
  {
    question: "لماذا يستخدم المصممون النص الوهمي؟",
    answer:
      "النص الوهمي يسهل اختبار كيفية تصرف التصميم مع أطوال فقرات واقعية. يبقي الانتباه على التخطيط والمحاذاة والنسب بدلاً من الرسالة نفسها.",
  },
  {
    question: "من أين جاء Lorem Ipsum؟",
    answer:
      "Lorem Ipsum له جذور في الأدب اللاتيني الكلاسيكي، مرتبط عادة بكتابات شيشرون. مع مرور الوقت أصبح النص الوهمي القياسي المستخدم في الطباعة والنشر وتصميم المنتجات الرقمية.",
  },
  {
    question: "كم فقرة يمكنني توليدها؟",
    answer:
      "هذه الأداة تتيح لك إنشاء بين 1 و 20 فقرة بنقرة واحدة. هذا النطاق مفيد لكل شيء من نموذج سريع إلى نموذج أولي أطول أو معاينة تخطيط طباعي.",
  },
  {
    question: "هل النتيجة عشوائية في كل مرة؟",
    answer:
      "نعم. في كل مرة تضغط على زر التوليد، تنشئ الأداة أطوال فقرات جديدة وتسلسلات كلمات من بنك الكلمات المدمج. الفقرة الأولى تحافظ على الافتتاحية المألوفة، لكن الباقي يتغير في كل مرة.",
  },
  {
    question: "ما الفرق بين Lorem Ipsum الإنجليزي والعربي؟",
    answer:
      "Lorem Ipsum الإنجليزي مبني على نص وهمي لاتيني ويستخدم في التخطيطات من اليسار لليمين. Lorem Ipsum العربي أفضل لاختبار الواجهات من اليمين لليسار والطباعة العربية.",
  },
  {
    question: "هل يمكنني استخدام Lorem Ipsum تجارياً؟",
    answer:
      "نعم. Lorem Ipsum هو نص تعبئة قياسي ويمكن استخدامه بحرية في النماذج التجارية وعروض العملاء والقوالب والعروض البرمجية. مخصص لأغراض المعاينة والتخطيط وليس للنشر النهائي.",
  },
  {
    question: "هل يضر Lorem Ipsum بالسيو؟",
    answer:
      "النص نفسه لا يضر السيو أثناء التصميم محلياً أو العمل على المسودات. لكن يجب استبداله قبل نشر الصفحة الحية، لأن المحتوى الناقص غير مفيد لمحركات البحث أو الزوار.",
  },
];

const seoContent = [
  "مولد Lorem Ipsum ينشئ نصاً وهمياً واقعياً للمصممين والمطورين والمسوقين والطلاب الذين يحتاجون كتل محتوى سريعة للتخطيطات. مثالي لاختبار العناوين والفقرات والبطاقات وصفحات الهبوط والأقسام التحريرية قبل توفر النص الحقيقي.",
  "يمكنك توليد بين 1 و 20 فقرة فوراً، وكل نقرة تنتج نتيجة مختلفة. تتضمن الأداة أيضاً ميزة نسخ سريعة، مما يسهل نقل النص الوهمي إلى Figma ومنشئي المواقع ومحررات CMS وأدوات العروض التقديمية أو مشاريع الكود.",
  "تشمل حالات الاستخدام الشائعة الإطارات السلكية والنماذج الأولية للتطبيقات وتصميم الطباعة ومسودات البروشورات وصفحات الهبوط واختبار واجهة المستخدم. لأن أطوال الفقرات تتنوع بشكل طبيعي، فالناتج مفيد لمعاينة التباعد والإيقاع والتفاف النص عبر المكونات المختلفة.",
  "هذه الأداة مجانية بالكامل ولا تتطلب تسجيلاً وتعمل مباشرة في متصفحك. إذا كنت بحاجة إلى محتوى وهمي لسير عمل سريع، يمكنك التوليد والنسخ واللصق في ثوانٍ معدودة.",
];

const relatedTools = [
  { title: "مولد النص العربي", icon: "📜", href: "/tools/arabic-lorem" },
  { title: "عداد الكلمات", icon: "📝", href: "/tools/word-counter" },
  { title: "تحويل حالة النص", icon: "🔤", href: "/tools/text-case" },
  { title: "مقارنة النصوص", icon: "⚖️", href: "/tools/text-compare" },
  { title: "JSON Formatter", icon: "📋", href: "/tools/json-formatter" },
  { title: "محرر Markdown", icon: "✍️", href: "/tools/markdown-editor" },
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
            "مولد Lorem Ipsum (English)",
            "مولد Lorem Ipsum إنجليزي مجاني — أنشئ نصاً وهمياً للتصميم والمواقع والنماذج. ولّد من 1 إلى 20 فقرة فوراً.",
            "https://adwatak.cloud/tools/lorem-ipsum",
            "ar",
            "Text"
          )}
        />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData
          data={howToSchema(
            "كيفية توليد Lorem Ipsum",
            "أداة مجانية. تعمل مباشرة في متصفحك. بدون تسجيل.",
            [
              { name: "اختر عدد الفقرات", text: "اختر بين 1 و 20 فقرة باستخدام حقل الإدخال." },
              { name: "ولّد النص", text: "اضغط زر التوليد لإنشاء محتوى Lorem Ipsum جديد." },
              { name: "انسخ النتيجة", text: "اضغط نسخ لحفظ النص المولد في الحافظة." },
              { name: "استخدم في مشروعك", text: "الصقه في تصميمك أو نموذجك أو مستندك." },
            ],
            "أقل من 10 ثوانٍ",
            "ar"
          )}
        />
        <StructuredData
          data={breadcrumbSchema([
            { name: "الرئيسية", url: "https://adwatak.cloud" },
            { name: "أدوات نصية", url: "https://adwatak.cloud/category/text" },
            {
              name: "مولد Lorem Ipsum (English)",
              url: "https://adwatak.cloud/tools/lorem-ipsum",
            },
          ])}
        />
        <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

        <Breadcrumb
          lang="ar"
          category="أدوات نصية"
          categorySlug="text"
          toolName="مولد Lorem Ipsum (English)"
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
              📜 Lorem Ipsum (English)
            </h1>
            <p className="text-sm leading-7 text-white/75 md:text-base">
              ولّد نص Lorem Ipsum لاتيني نظيف للتصميم — نماذج أولية وصفحات هبوط ومشاريع طباعية.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label
                htmlFor="paragraph-count"
                className="mb-3 block text-sm font-medium text-white/85"
              >
                عدد الفقرات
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
                placeholder="أدخل قيمة من 1 إلى 20"
                className="h-14 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/40"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6C5CE7] px-6 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/60 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              توليد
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
                  النص المولّد
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/70">
                  <span>الكلمات: {wordCount}</span>
                  <span>الأحرف: {charCount}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-5 text-sm font-medium text-white transition hover:border-[#6C5CE7]/60 hover:bg-[#6C5CE7]/15 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50"
              >
                {copied ? "تم النسخ!" : "نسخ"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-black/10 p-5">
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-8 text-white/85 md:text-base">
                {result}
              </pre>
            </div>
          </section>
        )}

        <SEOContent content={seoContent} lang="ar" />
        <FAQSection faqs={faqs} lang="ar" />
        <RelatedTools tools={relatedTools} lang="ar" />
        <ShareButtons lang="ar" />
      </div>
    </main>
  );
}
