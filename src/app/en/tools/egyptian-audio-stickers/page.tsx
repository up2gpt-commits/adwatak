import type { Metadata } from "next";
import StructuredData, { faqSchema } from "@/app/components/StructuredData";
import Breadcrumb from "@/app/components/Breadcrumb";
import Client from "./Client";

const URL = "https://adwatak.cloud/en/tools/egyptian-audio-stickers";
const TITLE = "Egyptian WhatsApp Audio Stickers — 448 Ready Stickers With Sound";
const DESCRIPTION =
  "Free library of 448 Egyptian WhatsApp audio stickers: preview the sound, download the animated WebP plus its MP3, and import them into the WhatsApp sticker maker.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      en: URL,
      ar: "https://adwatak.cloud/tools/egyptian-audio-stickers",
      "x-default": URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adwatak",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const faqs = [
  {
    question: "What is a WhatsApp audio sticker?",
    answer:
      "It is an animated sticker that also plays a short sound when sent in a chat. WhatsApp ships the file as an animated 512x512 WebP plus a separate audio clip of up to 10 seconds.",
  },
  {
    question: "How do I add these stickers to WhatsApp?",
    answer:
      "Download the WebP and the MP3 from this library, then open the sticker maker in WhatsApp and import both files as one sticker.",
  },
  {
    question: "Is the library free?",
    answer:
      "Yes. All stickers and sounds are free for personal use, with no sign-up and no download limits. Nothing is uploaded from your device.",
  },
  {
    question: "The sticker plays no sound on my phone",
    answer:
      "Audio sticker support is rolling out gradually. Update WhatsApp and retry; if it still plays silently, your account is waiting for the rollout.",
  },
];

export default function Page() {
  const schemas = [
    faqSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      numberOfItems: 474,
      isPartOf: { "@type": "WebSite", name: "Adwatak", url: "https://adwatak.cloud" },
    },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6" dir="ltr">
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Breadcrumb
        category="Converters"
        categorySlug="converters"
        toolName="Egyptian audio stickers"
        lang="en"
      />

      <header className="mb-8 text-center">
        <h1 className="text-2xl font-extrabold text-[#0C5A46] sm:text-4xl dark:text-[#E6BE63]">
          Egyptian WhatsApp Audio Stickers — 448 ready to download
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#6B5B45] sm:text-base dark:text-white/70">
          Preview each sticker&apos;s sound, then grab the animated WebP and its MP3 and import them
          into WhatsApp. No sign-up, no uploads, no download limits.
        </p>
      </header>

      <Client />

      <section className="mx-auto mt-12 max-w-3xl space-y-6 text-[#3A3129] dark:text-white/80">
        <h2 className="text-xl font-bold text-[#0C5A46] dark:text-[#E6BE63]">
          How to download Egyptian audio stickers
        </h2>
        <ol className="list-decimal space-y-2 ps-6 text-sm leading-8">
          <li>Pick a sticker above and tap it to hear the sound.</li>
          <li>Press WebP to download the animated 512x512 sticker, and MP3 for the audio.</li>
          <li>Open WhatsApp, create a new sticker pack and import both files.</li>
        </ol>

        <h2 className="text-xl font-bold text-[#0C5A46] dark:text-[#E6BE63]">
          Sticker + sound: how the files fit together
        </h2>
        <p className="text-sm leading-8">
          A sound sticker is two files: an animated WebP capped at 512x512 and roughly 500 KB, plus an
          audio clip of up to ten seconds. This library stores the audio as MP3 so it plays on the
          widest range of devices, and every entry was converted from a real audio sticker.
        </p>
      </section>

      <section className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-[#F8F4EC] p-5 dark:border-white/10 dark:bg-white/5">
        <h2 className="mb-3 text-lg font-bold text-[#0C5A46] dark:text-[#E6BE63]">Related tools</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <a href="/en/tools/whatsapp-audio-stickers" className="rounded-full bg-[#0C5A46] px-4 py-2 font-semibold text-white">
            WhatsApp audio sticker maker
          </a>
          <a href="/en/tools/whatsapp-link" className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46] dark:border-[#E6BE63] dark:text-[#E6BE63]">
            WhatsApp link generator
          </a>
        </div>
      </section>
    </main>
  );
}
