import type { Metadata } from "next";
import Link from "next/link";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
} from "@/app/components/StructuredData";
import Breadcrumb from "@/app/components/Breadcrumb";
import {
  getEgyptianStickersCatalog,
  STICKERS_CDN,
} from "@/app/lib/egyptianStickers";
import Client from "./Client";

const URL = "https://adwatak.cloud/en/tools/egyptian-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getEgyptianStickersCatalog();
  const withAudio = catalog?.with_audio ?? 448;
  const title = `Egyptian WhatsApp Audio Stickers — ${withAudio} Ready Stickers With Sound`;
  const description = `Free library of ${withAudio} Egyptian WhatsApp audio stickers: preview the sound and animation, download the 512x512 WebP plus its MP3, and import them into WhatsApp.`;

  return {
    title: { absolute: title },
    description,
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
      title,
      description,
      url: URL,
      images: [
        {
          url: IMAGE,
          width: 1200,
          height: 630,
          alt: "Egyptian WhatsApp audio stickers — Adwatak library",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [IMAGE],
    },
  };
}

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
  {
    question: "Can I edit the stickers or replace the audio?",
    answer:
      "Yes. All WebP files can be edited in any WebP-compatible editor, or you can customize text and audio directly using our WhatsApp audio sticker maker.",
  },
];

export default async function Page() {
  const catalog = await getEgyptianStickersCatalog();
  const total = catalog?.total ?? 474;
  const withAudio = catalog?.with_audio ?? 448;
  const silentCount = Math.max(0, total - withAudio);
  const baseUrl = (catalog?.base ?? STICKERS_CDN).replace(/\/+$/, "");

  const topItems = (catalog?.items ?? []).slice(0, 20).map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "ImageObject",
      name:
        item.title_en || `Egyptian WhatsApp audio sticker #${item.id.slice(-6)}`,
      contentUrl: `${baseUrl}/${item.webp}`,
      thumbnailUrl: `${baseUrl}/${item.thumb}`,
      encodingFormat: "image/webp",
    },
  }));

  const schemas = [
    breadcrumbSchema([
      { name: "Home", url: "https://adwatak.cloud/en" },
      {
        name: "Converters",
        url: "https://adwatak.cloud/en/category/converters",
      },
      { name: "Egyptian audio stickers", url: URL },
    ]),
    faqSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Egyptian WhatsApp Audio Stickers — ${withAudio} Ready Stickers With Sound`,
      description: `Free library of ${withAudio} Egyptian WhatsApp audio stickers in animated WebP and MP3 formats.`,
      url: URL,
      inLanguage: "en",
      numberOfItems: total,
      isPartOf: {
        "@type": "WebSite",
        name: "Adwatak",
        url: "https://adwatak.cloud",
      },
      ...(topItems.length > 0
        ? {
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: topItems.length,
              itemListElement: topItems,
            },
          }
        : {}),
    },
  ];

  return (
    <div
      className="mx-auto w-full max-w-6xl rounded-3xl bg-[#F7F3EC] px-0 pb-16 pt-6 sm:px-6"
      dir="ltr"
    >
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
        <h1 className="mx-auto max-w-3xl text-2xl font-black leading-[1.3] text-[#083B2E] sm:text-4xl">
          Egyptian WhatsApp Audio Stickers — {withAudio} ready to download
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          Preview each sticker in motion with its sound, then grab the animated
          WebP and its MP3 and import them into WhatsApp. No sign-up, no
          uploads, no download limits.
        </p>
      </header>

      <Client initialCatalog={catalog} />

      <section className="mx-auto mt-12 max-w-3xl space-y-6 text-[#3A3129]">
        <h2 className="text-xl font-black text-[#083B2E]">
          How to download Egyptian audio stickers
        </h2>
        <ol className="list-decimal space-y-2 ps-6 text-sm leading-8">
          <li>Pick a sticker above and tap it to hear the sound.</li>
          <li>
            Press WebP to download the animated 512x512 sticker, and MP3 for the
            audio.
          </li>
          <li>
            Open WhatsApp, create a new sticker pack and import both files.
          </li>
        </ol>

        <h2 className="text-xl font-black text-[#083B2E]">
          Sticker + sound: how the files fit together
        </h2>
        <p className="text-sm leading-8">
          A sound sticker is two files: an animated WebP capped at 512x512 and
          roughly 500 KB, plus an audio clip of up to ten seconds. This library
          stores the audio as MP3 so it plays on the widest range of devices,
          and every entry was converted from a real audio sticker.
        </p>

        <h2 className="text-xl font-black text-[#083B2E]">Library specs</h2>
        <ul className="list-disc space-y-2 ps-6 text-sm leading-8">
          <li>
            {withAudio} stickers with sound
            {silentCount > 0 ? ` and ${silentCount} silent stickers` : ""}.
          </li>
          <li>
            Audio clips range from 1 to 10 seconds in lightweight 64kbps MP3
            format.
          </li>
          <li>
            All animated WebP stickers stay under WhatsApp&apos;s 500 KB limit.
          </li>
        </ul>
      </section>

      <section className="mx-auto mt-10 max-w-3xl space-y-3">
        <h2 className="text-xl font-black text-[#083B2E]">
          Frequently asked questions
        </h2>
        <div className="space-y-2.5">
          {faqs.map((item, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-4"
            >
              <summary className="cursor-pointer list-none font-bold text-[#083B2E] marker:hidden [&::-webkit-details-marker]:hidden">
                {item.question}
              </summary>
              <p className="mt-2 text-sm leading-7 text-[#3A3129]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5">
        <h2 className="mb-3 text-lg font-black text-[#083B2E]">
          Related tools
        </h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            href="/en/tools/whatsapp-audio-stickers"
            className="rounded-full bg-[#0C5A46] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#083B2E]"
          >
            WhatsApp audio sticker maker
          </Link>
          <Link
            href="/en/tools/whatsapp-link"
            className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46] transition-colors hover:bg-[#0C5A46] hover:text-white"
          >
            WhatsApp link generator
          </Link>
        </div>
      </section>
    </div>
  );
}
