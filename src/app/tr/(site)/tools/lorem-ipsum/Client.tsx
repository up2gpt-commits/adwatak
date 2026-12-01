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
    question: "Lorem Ipsum nedir?",
    answer:
      "Lorem Ipsum, gerçek metin eklenmeden önce düzenleri doldurmak için kullanılan yer tutucu metindir. Tasarımcıların ve geliştiricilerin, anlamlı içerikle dikkati dağılmadan boşluk, tipografi ve görsel hiyerarşiyi değerlendirmesine yardımcı olur.",
  },
  {
    question: "Tasarımcılar neden yer tutucu metin kullanır?",
    answer:
      "Yer tutucu metin, bir tasarımın gerçekçi paragraf uzunluklarıyla nasıl davrandığını test etmeyi kolaylaştırır. Dikkati mesajın kendisi yerine düzen, hizalama ve oranlara odaklar.",
  },
  {
    question: "Lorem Ipsum nereden geliyor?",
    answer:
      "Lorem Ipsum, genellikle Cicero'nun yazılarıyla bağlantılı klasik Latin edebiyatında köklere sahiptir. Zamanla matbaacılık, yayıncılık ve dijital ürün tasarımında kullanılan standart kukla metin haline gelmiştir.",
  },
  {
    question: "Kaç paragraf oluşturabilirim?",
    answer:
      "Bu araç tek tıklamayla 1 ile 20 arasında paragraf oluşturmanıza olanak tanır. Bu aralık hızlı bir taslaktan daha uzun bir prototipe veya baskı düzeni önizlemesine kadar her şey için kullanışlıdır.",
  },
  {
    question: "Sonuç her seferinde rastgele mi?",
    answer:
      "Evet. Oluştur düğmesine her tıkladığınızda, araç yerleşik kelime bankasından yeni paragraf uzunlukları ve kelime dizileri oluşturur. İlk paragraf tanıdık açılışı korur, ancak geri kalanı her seferinde değişir.",
  },
  {
    question: "İngilizce Lorem Ipsum ile Arapça Lorem Ipsum arasındaki fark nedir?",
    answer:
      "İngilizce Lorem Ipsum Latince tarzı yer tutucu metne dayanır ve soldan sağa düzenlerde kullanılır. Arapça Lorem Ipsum, sağdan sola arayüzleri ve Arapça tipografiyi test etmek için daha iyidir.",
  },
  {
    question: "Lorem Ipsum'u ticari olarak kullanabilir miyim?",
    answer:
      "Evet. Lorem Ipsum standart dolgu metnidir ve ticari taslaklarda, müşteri sunumlarında, şablonlarda ve yazılım demolarda serbestçe kullanılabilir. Nihai yayınlama yerine önizleme ve düzen amaçları için tasarlanmıştır.",
  },
  {
    question: "Lorem Ipsum SEO'ya zarar verir mi?",
    answer:
      "Lorem Ipsum, yerel olarak tasarım yaparken veya taslaklar üzerinde çalışırken SEO'ya zarar vermez. Ancak canlı bir sayfa yayınlamadan önce yer tutucu metni değiştirmelisiniz, çünkü tamamlanmamış içerik arama motorları veya ziyaretçiler için yararlı değildir.",
  },
];

const seoContent = [
  "Lorem Ipsum Oluşturucu, düzenler için hızlı içerik bloklarına ihtiyaç duyan tasarımcılar, geliştiriciler, pazarlamacılar ve öğrenciler için gerçekçi görünümlü yer tutucu metin oluşturur. Gerçek metin hazır olmadan önce başlıkları, paragrafları, kartları, açılış sayfalarını ve editoryal bölümleri test etmek için idealdir.",
  "1 ile 20 arasında paragrafı anında oluşturabilirsiniz ve her tıklama farklı bir sonuç üretir. Araç ayrıca hızlı kopyalama özelliği içerir, böylece yer tutucu metni Figma'ya, web sitesi oluşturuculara, CMS editörlerine, sunum araçlarına veya kod projelerine taşımayı kolaylaştırır.",
  "Yaygın kullanım alanları arasında tel kafesler, taslaklar, uygulama prototipleri, baskı tasarımı, broşür taslakları, açılış sayfaları ve UI testi bulunur. Paragraf uzunlukları doğal olarak değiştiğinden, çıktı farklı bileşenler arasında boşluk, ritim ve metin kaydırmayı önizlemek için kullanışlıdır.",
  "Bu araç tamamen ücretsizdir, kayıt gerektirmez ve doğrudan tarayıcınızda çalışır. Hızlı bir iş akışı için yer tutucu içeriğe ihtiyacınız varsa, sadece birkaç saniye içinde oluşturabilir, kopyalayabilir ve yapıştırabilirsiniz.",
];

const relatedTools = [
  { title: "Arapça Lorem Ipsum", icon: "📜", href: "/tr/tools/arabic-lorem" },
  { title: "Kelime Sayacı", icon: "📝", href: "/tr/tools/word-counter" },
  { title: "Metin Dönüştürücü", icon: "🔤", href: "/tr/tools/text-case" },
  { title: "Metin Karşılaştırma", icon: "⚖️", href: "/tr/tools/text-compare" },
  { title: "JSON Formatlayıcı", icon: "📋", href: "/tr/tools/json-formatter" },
  { title: "Markdown Editörü", icon: "✍️", href: "/tr/tools/markdown-editor" },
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
            "İngilizce Lorem Ipsum Oluşturucu",
            "Ücretsiz çevrimiçi Lorem Ipsum oluşturucu — tasarımlar, web siteleri ve taslaklar için yer tutucu metin oluşturun. 1-20 paragrafı anında oluşturun.",
            "https://adwatak.cloud/tr/tools/lorem-ipsum",
            "tr",
            "Text"
          )}
        />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData
          data={howToSchema(
            "Lorem Ipsum Nasıl Oluşturulur",
            "Ücretsiz çevrimiçi araç. Doğrudan tarayıcınızda çalışır. Kayıt gerekmez.",
            [
              { name: "Paragraf sayısını seçin", text: "Giriş alanını kullanarak 1 ile 20 arasında paragraf seçin." },
              { name: "Metni oluşturun", text: "Yeni Lorem Ipsum içeriği oluşturmak için Oluştur düğmesine tıklayın." },
              { name: "Sonucu kopyalayın", text: "Oluşturulan metni panoya kaydetmek için Kopyala'ya tıklayın." },
              { name: "Projenizde kullanın", text: "Tasarımınıza, taslağınıza veya belgenize yapıştırın." },
            ],
            "10 saniyeden az",
            "tr"
          )}
        />
        <StructuredData
          data={breadcrumbSchema([
            { name: "Ana Sayfa", url: "https://adwatak.cloud/tr" },
            { name: "Metin Araçları", url: "https://adwatak.cloud/tr/category/text" },
            {
              name: "İngilizce Lorem Ipsum Oluşturucu",
              url: "https://adwatak.cloud/tr/tools/lorem-ipsum",
            },
          ])}
        />
        <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

        <Breadcrumb
          lang="tr"
          category="Metin Araçları"
          categorySlug="text"
          toolName="İngilizce Lorem Ipsum Oluşturucu"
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
              📜 İngilizce Lorem Ipsum Oluşturucu
            </h1>
            <p className="text-sm leading-7 text-white/75 md:text-base">
              Taslaklar, tel kafesler, açılış sayfaları, prototipler ve baskı düzenleri için temiz İngilizce Lorem Ipsum yer tutucu metni oluşturun.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label
                htmlFor="paragraph-count"
                className="mb-3 block text-sm font-medium text-white/85"
              >
                Paragraf sayısı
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
                placeholder="1 ile 20 arasında bir değer girin"
                className="h-14 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/40"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6C5CE7] px-6 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/60 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Oluştur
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
                  Oluşturulan Metin
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/70">
                  <span>Kelimeler: {wordCount}</span>
                  <span>Karakterler: {charCount}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-5 text-sm font-medium text-white transition hover:border-[#6C5CE7]/60 hover:bg-[#6C5CE7]/15 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50"
              >
                {copied ? "Kopyalandı!" : "Kopyala"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-black/10 p-5">
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-8 text-white/85 md:text-base">
                {result}
              </pre>
            </div>
          </section>
        )}

        <SEOContent content={seoContent} lang="tr" />
        <FAQSection faqs={faqs} lang="tr" />
        <RelatedTools tools={relatedTools} lang="tr" />
        <ShareButtons lang="tr" />
      </div>
    </main>
  );
}
