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
    question: "Apa itu Lorem Ipsum?",
    answer:
      "Lorem Ipsum adalah teks placeholder yang digunakan untuk mengisi tata letak sebelum konten final siap. Ini membantu desainer dan pengembang menilai spasi, tipografi, dan hierarki visual tanpa terganggu oleh konten bermakna.",
  },
  {
    question: "Mengapa desainer menggunakan teks placeholder?",
    answer:
      "Teks placeholder memudahkan pengujian bagaimana desain berperilaku dengan panjang paragraf yang realistis. Ini menjaga perhatian pada tata letak, perataan, dan proporsi alih-alih pesan itu sendiri.",
  },
  {
    question: "Dari mana Lorem Ipsum berasal?",
    answer:
      "Lorem Ipsum berakar pada sastra Latin klasik, umumnya terkait dengan tulisan Cicero. Seiring waktu, ini menjadi teks dummy standar yang digunakan dalam percetakan, penerbitan, dan desain produk digital.",
  },
  {
    question: "Berapa banyak paragraf yang bisa saya hasilkan?",
    answer:
      "Alat ini memungkinkan Anda membuat antara 1 dan 20 paragraf dalam satu klik. Rentang ini berguna untuk segala hal mulai dari mockup cepat hingga prototipe yang lebih panjang atau pratinjau tata letak cetak.",
  },
  {
    question: "Apakah hasilnya acak setiap kali?",
    answer:
      "Ya. Setiap kali Anda mengklik Generate, alat ini membuat panjang paragraf dan urutan kata baru dari bank kata bawaan. Paragraf pertama mempertahankan pembukaan yang familiar, tetapi sisanya berubah setiap kali.",
  },
  {
    question: "Apa perbedaan antara Lorem Ipsum Inggris dan Arab?",
    answer:
      "Lorem Ipsum Inggris didasarkan pada teks placeholder gaya Latin dan digunakan dalam tata letak kiri-ke-kanan. Lorem Ipsum Arab lebih baik untuk menguji antarmuka kanan-ke-kiri dan tipografi Arab.",
  },
  {
    question: "Bisakah saya menggunakan Lorem Ipsum secara komersial?",
    answer:
      "Ya. Lorem Ipsum adalah teks pengisi standar dan dapat digunakan secara bebas dalam mockup komersial, presentasi klien, template, dan demo perangkat lunak. Ini dimaksudkan untuk tujuan pratinjau dan tata letak, bukan penerbitan final.",
  },
  {
    question: "Apakah Lorem Ipsum merusak SEO?",
    answer:
      "Lorem Ipsum sendiri tidak merusak SEO saat Anda mendesain secara lokal atau mengerjakan draf. Namun, Anda harus mengganti teks placeholder sebelum menerbitkan halaman live, karena konten pengisi yang belum selesai tidak berguna untuk mesin pencari atau pengunjung.",
  },
];

const seoContent = [
  "Generator Lorem Ipsum membuat teks placeholder yang tampak realistis untuk desainer, pengembang, pemasar, dan pelajar yang membutuhkan blok konten cepat untuk tata letak. Sangat ideal untuk menguji judul, paragraf, kartu, halaman arahan, dan bagian editorial sebelum konten asli tersedia.",
  "Anda dapat menghasilkan antara 1 dan 20 paragraf secara instan, dan setiap klik menghasilkan hasil yang berbeda. Alat ini juga menyertakan fitur salin cepat, memudahkan untuk memindahkan teks placeholder ke Figma, pembangun situs web, editor CMS, alat presentasi, atau proyek kode.",
  "Kasus penggunaan umum termasuk wireframe, mockup, prototipe aplikasi, desain cetak, draf brosur, halaman arahan, dan pengujian UI. Karena panjang paragraf bervariasi secara alami, outputnya berguna untuk melihat pratinjau spasi, ritme, dan pembungkusan teks di berbagai komponen.",
  "Alat ini sepenuhnya gratis, tidak memerlukan pendaftaran, dan berjalan langsung di browser Anda. Jika Anda membutuhkan konten placeholder untuk alur kerja cepat, Anda dapat menghasilkan, menyalin, dan menempelkannya hanya dalam beberapa detik.",
];

const relatedTools = [
  { title: "Lorem Ipsum Arab", icon: "📜", href: "/id/tools/arabic-lorem" },
  { title: "Penghitung Kata", icon: "📝", href: "/id/tools/word-counter" },
  { title: "Konverter Huruf", icon: "🔤", href: "/id/tools/text-case" },
  { title: "Pembanding Teks", icon: "⚖️", href: "/id/tools/text-compare" },
  { title: "JSON Formatter", icon: "📋", href: "/id/tools/json-formatter" },
  { title: "Editor Markdown", icon: "✍️", href: "/id/tools/markdown-editor" },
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
            "Generator Lorem Ipsum Inggris",
            "Generator Lorem Ipsum online gratis — buat teks placeholder untuk desain, situs web, dan mockup. Hasilkan 1-20 paragraf secara instan.",
            "https://adwatak.cloud/id/tools/lorem-ipsum",
            "id",
            "Text"
          )}
        />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData
          data={howToSchema(
            "Cara Menghasilkan Lorem Ipsum",
            "Alat online gratis. Bekerja langsung di browser Anda. Tidak perlu registrasi.",
            [
              { name: "Pilih jumlah paragraf", text: "Pilih antara 1 dan 20 paragraf menggunakan kolom input." },
              { name: "Hasilkan teks", text: "Klik tombol Generate untuk membuat konten Lorem Ipsum baru." },
              { name: "Salin hasilnya", text: "Klik Salin untuk menyimpan teks yang dihasilkan ke clipboard." },
              { name: "Gunakan di proyek Anda", text: "Tempelkan ke desain, mockup, atau dokumen Anda." },
            ],
            "kurang dari 10 detik",
            "id"
          )}
        />
        <StructuredData
          data={breadcrumbSchema([
            { name: "Beranda", url: "https://adwatak.cloud/id" },
            { name: "Alat Teks", url: "https://adwatak.cloud/id/category/text" },
            {
              name: "Generator Lorem Ipsum Inggris",
              url: "https://adwatak.cloud/id/tools/lorem-ipsum",
            },
          ])}
        />
        <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

        <Breadcrumb
          lang="id"
          category="Alat Teks"
          categorySlug="text"
          toolName="Generator Lorem Ipsum Inggris"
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
              📜 Generator Lorem Ipsum Inggris
            </h1>
            <p className="text-sm leading-7 text-white/75 md:text-base">
              Hasilkan teks placeholder Lorem Ipsum bahasa Inggris yang bersih untuk mockup, wireframe, halaman arahan, prototipe, dan tata letak cetak.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <label
                htmlFor="paragraph-count"
                className="mb-3 block text-sm font-medium text-white/85"
              >
                Jumlah paragraf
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
                placeholder="Masukkan nilai dari 1 hingga 20"
                className="h-14 w-full rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-4 text-base text-white outline-none transition placeholder:text-white/35 focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/40"
              />
            </div>

            <button
              type="button"
              onClick={handleGenerate}
              className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6C5CE7] px-6 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/60 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Hasilkan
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
                  Teks yang Dihasilkan
                </h2>
                <div className="mt-2 flex flex-wrap gap-3 text-sm text-white/70">
                  <span>Kata: {wordCount}</span>
                  <span>Karakter: {charCount}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-11 items-center justify-center rounded-2xl border border-[rgba(255,255,255,0.10)] bg-[rgba(255,255,255,0.06)] px-5 text-sm font-medium text-white transition hover:border-[#6C5CE7]/60 hover:bg-[#6C5CE7]/15 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/50"
              >
                {copied ? "Tersalin!" : "Salin"}
              </button>
            </div>

            <div className="mt-6 rounded-2xl border border-[rgba(255,255,255,0.10)] bg-black/10 p-5">
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-8 text-white/85 md:text-base">
                {result}
              </pre>
            </div>
          </section>
        )}

        <SEOContent content={seoContent} lang="id" />
        <FAQSection faqs={faqs} lang="id" />
        <RelatedTools tools={relatedTools} lang="id" />
        <ShareButtons lang="id" />
      </div>
    </main>
  );
}
