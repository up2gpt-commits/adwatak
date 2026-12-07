import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
  toolSchema,
} from "@/app/components/StructuredData";
import Client from "./Client";

const PAGE_URL = "https://adwatak.cloud/en/tools/audio-extractor";
const TITLE =
  "Extract Audio from Video — Convert MP4 to MP3 & WAV Online | Adwatak";
const DESCRIPTION =
  "Extract audio from video and convert MP4 to MP3 or WAV online for free. Turn video into MP3 at up to 320 kbps or save uncompressed WAV — no uploads, no signup.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "extract audio from video",
    "video to MP3",
    "convert MP4 to MP3",
    "MP4 to MP3 converter",
    "separate audio from video",
    "extract audio online",
    "video to WAV",
    "audio extractor",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      ar: "https://adwatak.cloud/tools/audio-extractor",
      en: PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Adwatak",
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: "https://adwatak.cloud/og-en.png",
        width: 1200,
        height: 630,
        alt: "Extract audio from video and convert MP4 to MP3 or WAV online — Adwatak",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://adwatak.cloud/og-en.png"],
  },
};

const steps = [
  {
    name: "Choose your video",
    text: "Drag an MP4, WebM, MOV, M4V, or OGV file into the tool, or click “Choose video” to pick one from your device.",
  },
  {
    name: "Select the audio format",
    text: "Choose MP3 at 128, 192, or 320 kbps for a smaller file, or WAV (16-bit PCM) for uncompressed audio.",
  },
  {
    name: "Extract the audio locally",
    text: "Click “Extract audio” and watch the progress bar. The video is decoded and converted inside your browser — nothing is uploaded.",
  },
  {
    name: "Preview and download",
    text: "Play the result to check it, then click the download button to save your MP3 or WAV file directly to your device.",
  },
];

const faqs = [
  {
    question: "How do I extract audio from a video online for free?",
    answer:
      "Choose a video from your device or drag it into the tool, select MP3 or WAV and your preferred quality, then click “Extract audio.” The browser separates the audio track and gives you a preview plus a direct download — no software installation and no account required.",
  },
  {
    question: "Can I convert MP4 to MP3 on iPhone and Android?",
    answer:
      "Yes. The tool works in mobile browsers, including Chrome on Android and Safari on iPhone. Pick a video from your photo library, convert it to MP3 or WAV, and save the audio file straight to your phone.",
  },
  {
    question: "Is my video uploaded to a server?",
    answer:
      "No. Everything happens locally in your browser using the Web Audio API and the bundled lamejs MP3 encoder. Your video never leaves your device, which keeps personal and work recordings private.",
  },
  {
    question: "What is the difference between MP3 and WAV, and which should I choose?",
    answer:
      "MP3 is compressed, small, and ideal for listening and sharing on WhatsApp, Telegram, or podcasts. Use 128 kbps for speech, 192 kbps for a balanced result, and 320 kbps for music. WAV is uncompressed 16-bit PCM with a much larger file size, best for video editing and further audio processing.",
  },
  {
    question: "Which video formats are supported?",
    answer:
      "The tool accepts MP4, WebM, MOV, M4V, and OGV files. Audio decoding depends on your browser’s codec support: Chrome and Edge handle MP4/AAC and WebM/Opus well, while Safari works best with MP4/AAC and MOV.",
  },
  {
    question: "What is the maximum file size and video length?",
    answer:
      "The limit is 250 MB and 30 minutes per video to keep browser memory stable. For uncompressed WAV, the practical output limit is 180 MB (about 16 minutes of stereo 48 kHz audio). For longer videos, choose MP3 or split the file first.",
  },
  {
    question: "Why do I get “could not read audio from this video”?",
    answer:
      "This usually means the video has no audio track, or its audio codec is not supported by your current browser. Try opening the tool in Chrome or Edge, or convert the video to MP4 with AAC audio first.",
  },
  {
    question: "Does extracting audio reduce quality?",
    answer:
      "WAV keeps the decoded audio uncompressed with no additional loss. MP3 at 320 kbps delivers excellent quality that is difficult to distinguish from the source, while 128 and 192 kbps trade some detail for a much smaller file.",
  },
  {
    question: "How do I extract audio from a video longer than 30 minutes?",
    answer:
      "Split the video into shorter parts before extracting, because the browser must hold the decoded audio in memory. Each part can then be converted to MP3 and joined in any audio editor if needed.",
  },
  {
    question: "Is this video to MP3 converter free and watermark-free?",
    answer:
      "Yes. The tool is completely free, requires no signup, has no daily download limits, and never adds a watermark or intro to your audio file.",
  },
];

export default function AudioExtractorPage() {
  const schemas = [
    toolSchema(
      "Extract Audio from Video — MP4 to MP3 & WAV",
      DESCRIPTION,
      PAGE_URL,
      "en",
      "MultimediaApplication"
    ),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "Home", url: "https://adwatak.cloud/en" },
      { name: "All Tools", url: "https://adwatak.cloud/en/tools" },
      { name: "Audio Extractor", url: PAGE_URL },
    ]),
    howToSchema(
      "How to extract audio from a video and convert it to MP3 or WAV",
      DESCRIPTION,
      steps,
      "PT1M",
      "en"
    ),
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {schemas.map((schema, index) => (
        <StructuredData key={index} data={schema} />
      ))}

      <Breadcrumb
        category="Converters"
        categorySlug="converters"
        toolName="Audio Extractor"
        lang="en"
      />

      <header className="text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          VIDEO → AUDIO
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          Extract Audio from Video — Convert MP4 to MP3 & WAV Online
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          Separate the audio from any MP4, WebM, or MOV video and save it as a
          clean MP3 or WAV file. Turn video into MP3 for free, with the whole
          conversion running inside your browser — no uploads and no signup.
        </p>

        <ul className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-xs font-bold text-[#083B2E]">
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            🔒 100% local processing
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            🎵 MP3 up to 320 kbps & WAV
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            ⚡ No software or signup
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            📱 Works on desktop and mobile
          </li>
        </ul>
      </header>

      <Client />

      <article className="mx-auto mt-12 max-w-3xl space-y-8 text-[#3A3129]">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            How to Extract Audio from a Video Step by Step
          </h2>
          <p className="text-sm leading-8">
            Whether you want to turn a recorded lecture into a podcast or
            separate the soundtrack from a short clip, the process takes four
            quick steps:
          </p>
          <ol className="list-decimal space-y-2 ps-6 text-sm leading-8">
            {steps.map((step) => (
              <li key={step.name}>
                <strong className="text-[#083B2E]">{step.name}:</strong>{" "}
                {step.text}
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Convert MP4 to MP3 and Turn Video into MP3
          </h2>
          <p className="text-sm leading-8">
            If you have an MP4, WebM, or MOV file and want to convert it to MP3,
            add it directly to the tool and choose 128, 192, or 320 kbps. The
            extractor separates the audio track from the video and produces a
            standalone MP3 file inside your browser. You can also choose WAV
            when you need uncompressed audio for editing.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            MP3 vs WAV: Which Audio Format Should You Choose?
          </h2>
          <p className="text-sm leading-8">
            Pick <strong>MP3</strong> for listening, sharing, and smaller files.
            Pick <strong>WAV</strong> for editing and further processing:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3D8C0] bg-[#FBF7EE] text-left text-xs text-[#6B5B45]">
                  <th className="px-4 py-3 font-bold">Format / quality</th>
                  <th className="px-4 py-3 font-bold">Approx. size per minute</th>
                  <th className="px-4 py-3 font-bold">Best for</th>
                </tr>
              </thead>
              <tbody className="text-[#3A3129]">
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 128 kbps
                  </td>
                  <td className="px-4 py-3">~1 MB</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Lectures, voice recordings, and quick sharing on WhatsApp
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 192 kbps
                  </td>
                  <td className="px-4 py-3">~1.4 MB</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    A balanced choice for podcasts and general video audio
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 320 kbps
                  </td>
                  <td className="px-4 py-3">~2.4 MB</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Music and any audio that needs the highest MP3 quality
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    WAV — 16-bit PCM
                  </td>
                  <td className="px-4 py-3">~10 MB</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Uncompressed audio for video editing and audio engineering
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Supported Video Formats and Browser Compatibility
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white">
            <table className="w-full min-w-[440px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3D8C0] bg-[#FBF7EE] text-left text-xs text-[#6B5B45]">
                  <th className="px-4 py-3 font-bold">Item</th>
                  <th className="px-4 py-3 font-bold">Details</th>
                  <th className="px-4 py-3 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody className="text-[#3A3129]">
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold">Input formats</td>
                  <td className="px-4 py-3">MP4 · WebM · MOV · M4V · OGV</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Chrome and Edge support MP4/AAC and WebM/Opus; Safari works
                    best with MP4 and MOV
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold">Output formats</td>
                  <td className="px-4 py-3">MP3 (128/192/320) · WAV</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Instant preview before you save the file
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">Technical limits</td>
                  <td className="px-4 py-3">Up to 250 MB · 30 minutes</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    WAV output is capped at 180 MB to protect browser memory
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Common Uses for Separating Audio from Video
          </h2>
          <ul className="list-disc space-y-2 ps-6 text-sm leading-8">
            <li>
              <strong>Turn lectures and meetings into audio:</strong> listen to
              Zoom, Meet, or university recordings on the go with a fraction of
              the storage.
            </li>
            <li>
              <strong>Extract sound from reels and social clips:</strong>{" "}
              separate the voiceover or background music for a new edit.
            </li>
            <li>
              <strong>Share audio on WhatsApp and Telegram:</strong> convert a
              large video into a lightweight MP3 that sends in seconds.
            </li>
            <li>
              <strong>Prepare audio for advanced processing:</strong> after
              extracting the audio, clean pauses with the{" "}
              <Link
                href="/en/tools/silence-remover"
                className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
              >
                silence remover
              </Link>
              , or turn a short clip into a sound sticker with the{" "}
              <Link
                href="/en/tools/whatsapp-audio-stickers"
                className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
              >
                WhatsApp audio sticker maker
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            Privacy and Security: Why Browser-Side Processing Is Better
          </h2>
          <p className="text-sm leading-8">
            Traditional video converters ask you to upload a file to a remote
            server, wait in a queue, and then download the result. This audio
            extractor works differently: the <strong>Web Audio API</strong> and
            the bundled <strong>lamejs</strong> encoder run directly in your
            browser. That means no upload bandwidth, faster results, and your
            private videos never leave your device.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5">
          <h2 className="text-lg font-black text-[#083B2E]">
            Quick Fixes for Common Audio Extraction Problems
          </h2>
          <ul className="list-disc space-y-2 ps-6 text-sm leading-7">
            <li>
              <strong>“Could not read audio” error:</strong> make sure the video
              actually has an audio track, then try Chrome or Edge — especially
              for WebM files.
            </li>
            <li>
              <strong>WAV file is too large:</strong> for videos over 15
              minutes, choose MP3 at 192 or 320 kbps for excellent quality and
              a manageable file size.
            </li>
            <li>
              <strong>MKV or AVI video:</strong> some browsers cannot decode
              these containers directly. Convert the video to MP4 or WebM
              first, then try again.
            </li>
          </ul>
        </section>
      </article>

      <FAQSection faqs={faqs} lang="en" />

      <RelatedTools
        tools={[
          {
            title: "Silence Remover",
            icon: "🔇",
            href: "/en/tools/silence-remover",
          },
          {
            title: "Video Silence Remover",
            icon: "🎬",
            href: "/en/tools/video-silence-remover",
          },
          {
            title: "WhatsApp Audio Stickers",
            icon: "✨",
            href: "/en/tools/whatsapp-audio-stickers",
          },
          {
            title: "Egyptian Audio Stickers",
            icon: "🎧",
            href: "/en/tools/egyptian-audio-stickers",
          },
        ]}
        lang="en"
      />
    </div>
  );
}
