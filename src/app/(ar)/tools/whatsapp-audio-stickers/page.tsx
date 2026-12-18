import type { Metadata } from "next";
import Link from "next/link";
import { generateToolSchemas } from "@/app/lib/tool-metadata";
import StructuredData from "@/app/components/StructuredData";
import IframeTitleFix from "@/app/components/IframeTitleFix";
import Client from "./Client";

const TITLE =
  "ملصقات واتساب بالصوت مجاناً | صانع ستيكرات صوتية ومعرض جاهز";
const DESCRIPTION =
  "اصنع ملصقات واتساب بالصوت من مقاطع الفيديو القصيرة مجاناً، أضف نصاً أو سجّل صوتك، وحمّل WebP 512×512 مع WAV منفصل أو تصفّح المعرض الجاهز.";
const OG_TITLE =
  "صانع ملصقات واتساب بالصوت — اصنع ستيكراتك الصوتية في ثوانٍ | أدواتك";
const OG_DESCRIPTION =
  "أداة مجانية داخل المتصفح: حوّل فيديو قصيراً إلى ملصق واتساب WebP 512×512، أضف نصاً أو سجّل صوتك، ونزّل WAV منفصلاً.";
const URL = "https://adwatak.cloud/tools/whatsapp-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
    languages: {
      ar: URL,
      en: "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
      "x-default": "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "أدواتك",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: URL,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "صانع ملصقات واتساب بالصوت — ستيكرات صوتية جاهزة للتحميل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
};

export default function Page() {
  const schemas = generateToolSchemas("whatsapp-audio-stickers", "ar");
  return (
    <>
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Client />
      <section
        className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#C89B3C]/40 bg-[#FBF7EE] p-5 text-center"
        dir="rtl"
      >
        <h2 className="text-lg font-black text-[#083B2E]">
          عايز ستيكرات واتساب بالصوت مصرية جاهزة للتحميل فوراً؟
        </h2>
        <p className="mt-2 text-sm text-[#5E6B66]">
          تصفّح مكتبة تضم أكثر من 448 ملصق واتساب صوتي مصري جاهز: اسمع الصوت
          وشوف الحركة ونزّل الـWebP والـMP3 مجاناً.
        </p>
        <Link
          href="/tools/egyptian-audio-stickers"
          className="mt-4 inline-block rounded-full bg-[#0C5A46] px-6 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#083B2E]"
        >
          تصفّح مكتبة الستيكرات الصوتية المصرية
        </Link>
      </section>
      <section
        className="mx-auto mt-4 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-white p-5 text-center"
        dir="rtl"
      >
        <h2 className="text-lg font-black text-[#083B2E]">
          هل تحتاج إلى الصوت فقط من مقطع فيديو؟
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#5E6B66]">
          إذا كان لديك فيديو MP4 أو WebM أو MOV وتريد فصل الصوت عنه، استخدم أداة
          استخراج الصوت من الفيديو لتحويله إلى MP3 أو WAV بجودة عالية داخل
          متصفحك، ثم استخدم الملف الصوتي في صناعة الملصق.
        </p>
        <Link
          href="/tools/audio-extractor"
          className="mt-4 inline-block rounded-full bg-[#0C5A46] px-6 py-2.5 text-sm font-black text-white transition-colors hover:bg-[#083B2E]"
        >
          استخراج الصوت من الفيديو
        </Link>
      </section>
      <section
        className="mx-auto mt-4 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-white p-5"
        dir="rtl"
      >
        <h2 className="text-center text-base font-black text-[#083B2E]">
          أدوات مجانية أخرى من أدواتك
        </h2>
        <p className="mt-1 text-center text-xs text-[#5E6B66]">
          كلها تعمل داخل المتصفح بدون تحميل أو تسجيل.
        </p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2 text-sm font-semibold">
          <li>
            <Link
              href="/tools/tasbeeh-counter"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              المسبحة الإلكترونية
            </Link>
          </li>
          <li>
            <Link
              href="/tools/inheritance-calculator"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              حاسبة المواريث
            </Link>
          </li>
          <li>
            <Link
              href="/tools/number-to-words"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              تحويل الأرقام إلى حروف
            </Link>
          </li>
          <li>
            <Link
              href="/tools/youtube-thumbnail-downloader"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              تحميل صورة يوتيوب المصغرة
            </Link>
          </li>
          <li>
            <Link
              href="/tools/grammar-checker"
              className="inline-block rounded-full border border-[#E3D8C0] px-4 py-1.5 text-[#0C5A46] transition-colors hover:bg-[#FBF7EE]"
            >
              مدقق إملائي ونحوي
            </Link>
          </li>
        </ul>
      </section>
      <IframeTitleFix />
    </>
  );
}
