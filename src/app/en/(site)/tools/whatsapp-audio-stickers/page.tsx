import type { Metadata } from "next";
import Link from "next/link";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import IframeTitleFix from "@/app/components/IframeTitleFix";
import Client from "./Client";

const TITLE =
  "WhatsApp Audio Stickers Online — Sound Sticker Maker & Ready Gallery | Adwatak";
const DESCRIPTION =
  "Create WhatsApp audio stickers from short videos free: add a caption or record your voice, then download an animated 512×512 WebP plus a separate WAV clip.";
const URL = "https://adwatak.cloud/en/tools/whatsapp-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: "https://adwatak.cloud/tools/whatsapp-audio-stickers",
      en: URL,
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
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "WhatsApp Audio Stickers — sound sticker maker and gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function Page() {
  const schemas = generateToolSchemas("whatsapp-audio-stickers", "en");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
      <section
        className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#C89B3C]/40 bg-[#FBF7EE] p-5 text-center"
        dir="ltr"
      >
        <h2 className="text-lg font-black text-[#083B2E]">
          Looking for ready-to-download Egyptian WhatsApp audio stickers?
        </h2>
        <p className="mt-2 text-sm text-[#5E6B66]">
          Browse 448+ ready Egyptian stickers with sound: preview the animation
          and audio, then download both WebP and MP3 for free.
        </p>
        <Link
          href="/en/tools/egyptian-audio-stickers"
          className="mt-4 inline-block rounded-full bg-[#0C5A46] px-6 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#083B2E]"
        >
          Browse Egyptian Audio Stickers Library
        </Link>
      </section>
      <section
        className="mx-auto mt-4 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-white p-5 text-center"
        dir="ltr"
      >
        <h2 className="text-lg font-black text-[#083B2E]">
          Need only the audio from a video?
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#5E6B66]">
          If you have an MP4, WebM, or MOV file and want to separate its audio,
          use the Audio Extractor to convert it to MP3 or WAV in your browser,
          then use that audio file in your sticker.
        </p>
        <Link
          href="/en/tools/audio-extractor"
          className="mt-4 inline-block rounded-full bg-[#0C5A46] px-6 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#083B2E]"
        >
          Extract Audio from Video
        </Link>
      </section>
      <section
        className="mx-auto mt-4 mb-8 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-white p-5"
        dir="ltr"
      >
        <h2 className="text-center text-base font-black text-[#083B2E]">
          More free tools from Adwatak
        </h2>
        <p className="mt-1 text-center text-xs text-[#5E6B66]">
          All run in your browser — no download or signup.
        </p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2 text-sm font-semibold">
          <li>
            <Link
              href="/en/tools/tasbeeh-counter"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              Tasbeeh Counter
            </Link>
          </li>
          <li>
            <Link
              href="/en/tools/inheritance-calculator"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              Inheritance Calculator
            </Link>
          </li>
          <li>
            <Link
              href="/en/tools/number-to-words"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              Number to Words
            </Link>
          </li>
          <li>
            <Link
              href="/en/tools/youtube-thumbnail-downloader"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              YouTube Thumbnail Downloader
            </Link>
          </li>
          <li>
            <Link
              href="/en/tools/grammar-checker"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              Grammar Checker
            </Link>
          </li>
        </ul>
      </section>
      <IframeTitleFix />
    </>
  );
}
