"use client";

import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  howToSchema,
} from "@/app/components/StructuredData";
import {
  FAQS,
  HOW_TO_STEPS,
  IDEAS,
  SPECS,
} from "@/app/lib/whatsapp-audio-stickers/content";
import ReadyVoiceStickers from "@/app/components/ReadyVoiceStickers";
import WhatsAppStickerStudioV2 from "@/app/components/WhatsAppStickerStudioV2";
import type { StickerLocale } from "@/app/lib/whatsapp-audio-stickers/types";

const UI = {
  ar: {
    badge: "جديد · واتساب 2026",
    title: "صانع ملصقات واتساب بالصوت — أنشئ وحمّل ستيكرات صوتية مجاناً",
    subtitle:
      "حوّل مقاطع الفيديو القصيرة إلى ملصقات واتساب صوتية (Sound Stickers) بملف WebP متحرك 512×512 وصوت WAV منفصل مع إمكانية إضافة نص (إفيه) وتعديل القص وتسجيل صوتك، أو اختر من معرض الستيكرات الجاهزة. المعالجة تتم بالكامل داخل متصفحك بخصوصية تامة ودون رفع أي ملفات.",
    compatibility:
      "بدأ واتساب طرح ميزة الملصقات الصوتية تدريجياً منذ نوفمبر 2026 على النسخ التجريبية وبعض الحسابات. هذه الأداة تجهّز لك ملف ملصق WebP متحرك 512×512 أقل من 500 كيلوبايت مع ملف صوت WAV منفصل، ليكون جاهزاً للاستيراد فوراً.",
    studioBadge: "استوديو الإنشاء",
    studioTitle: "استوديو إنشاء ملصق واتساب صوتي",
    studioSubtitle:
      "ارفع فيديو أو جرّب مثالاً جاهزاً، قصّ حتى 10 ثوانٍ، أضف نصك أو سجّل صوتك، ثم نزّل الاستيكر والصوت.",
  },
  en: {
    badge: "NEW · WHATSAPP 2026",
    title: "WhatsApp audio stickers",
    subtitle:
      "Turn short videos into WhatsApp sound stickers as an animated 512×512 WebP plus a separate WAV audio clip — with meme captions, crop & shape controls, and voice recording — or browse the ready sticker gallery. Everything runs locally in your browser with zero uploads.",
    compatibility:
      "WhatsApp sound stickers began rolling out on Android in November 2026 and are gradually reaching accounts, with an iOS beta too. This tool prepares an animated 512×512 WebP sticker under 500 KB plus a separate WAV audio file, ready to import as soon as the feature reaches your account.",
    studioBadge: "THE STUDIO",
    studioTitle: "Make an audio sticker",
    studioSubtitle:
      "Upload a video or try a live demo, trim up to 10 seconds, add text or record audio, then download or share.",
  },
} as const;

export default function WhatsAppAudioStickers({
  locale,
}: {
  locale: StickerLocale;
}) {
  const t = UI[locale];
  const isArabic = locale === "ar";
  const faqs = FAQS[locale];
  const steps = HOW_TO_STEPS[locale];

  const webApplicationSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: isArabic
      ? "ملصقات واتساب بالصوت — أدواتك"
      : "WhatsApp Audio Stickers — Adwatak",
    url: isArabic
      ? "https://adwatak.cloud/tools/whatsapp-audio-stickers"
      : "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All",
    inLanguage: locale,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: isArabic
      ? "صانع ومعرض ملصقات واتساب بالصوت: ارفع مقطع فيديو قصيراً، قصّه حتى 10 ثوانٍ، أضف نصاً أو سجّل صوتك، ونزّل ملصق WebP متحرك 512×512 أقل من 500 كيلوبايت مع ملف صوت WAV منفصل."
      : "Create and browse WhatsApp audio stickers: upload a short video, trim up to 10 seconds, add meme captions or record your voice, and download an animated 512×512 WebP under 500 KB with a separate WAV audio file.",
  };

  const howTo = howToSchema(
    isArabic
      ? "طريقة عمل ملصق صوتي في واتساب أونلاين"
      : "How to make a WhatsApp audio sticker online",
    isArabic
      ? "ارفع مقطع فيديو، قصّ الجزء المطلوب حتى 10 ثوانٍ، أضف نصاً أو صوتاً مخصصاً، ثم نزّل WebP متحرك 512×512 وصوت WAV واستوردهما في محرر ملصقات واتساب."
      : "Upload a video, trim the part you want up to 10 seconds, add optional captions or custom audio, then download an animated 512×512 WebP and a WAV audio file and import them in WhatsApp's sticker editor.",
    steps.map((step) => ({ name: step.title, text: step.text })),
    "PT3M",
    locale,
  );

  const breadcrumbItems = isArabic
    ? [
        { name: "الرئيسية", url: "https://adwatak.cloud" },
        { name: "المولدات", url: "https://adwatak.cloud/category/generators" },
        {
          name: "ملصقات واتساب بالصوت",
          url: "https://adwatak.cloud/tools/whatsapp-audio-stickers",
        },
      ]
    : [
        { name: "Home", url: "https://adwatak.cloud/en" },
        {
          name: "Generators",
          url: "https://adwatak.cloud/en/category/generators",
        },
        {
          name: "WhatsApp Audio Stickers",
          url: "https://adwatak.cloud/en/tools/whatsapp-audio-stickers",
        },
      ];

  return (
    <div className="mx-auto max-w-[1040px]" dir={isArabic ? "rtl" : "ltr"}>
      <StructuredData data={webApplicationSchema} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={howTo} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />

      <Breadcrumb
        lang={locale}
        category={isArabic ? "المولدات" : "Generators"}
        categorySlug="generators"
        toolName={
          isArabic ? "ملصقات واتساب بالصوت" : "WhatsApp Audio Stickers"
        }
      />

      <header className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E6BE63]/45 bg-[#FBF7EE] px-3 py-1 text-[10px] font-black tracking-[0.08em] text-[#8A5A12]">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#C89B3C]"
            aria-hidden="true"
          />
          {t.badge}
        </span>
        <h1 className="mx-auto mt-3 max-w-3xl text-2xl font-black leading-[1.55] text-[#083B2E] sm:text-4xl">
          {t.title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          {t.subtitle}
        </p>
      </header>

      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
        <a
          href="#studio"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0C5A46] px-5 text-xs font-black text-white shadow-sm transition-colors hover:bg-[#0A4A3A]"
        >
          🛠️ {isArabic ? "جرّب الأداة الآن" : "Open the studio"}
        </a>
        <a
          href="#ready-stickers"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#C89B3C]/50 bg-[#FBF7EE] px-5 text-xs font-black text-[#8A5A12] transition-colors hover:border-[#C89B3C] hover:bg-[#F7EFD9]"
        >
          🎙️ {isArabic ? "شوف الستيكرات الجاهزة" : "Browse ready stickers"}
        </a>
      </div>

      <p className="mt-3 text-center text-xs leading-6 text-[#5E6B66]">
        {isArabic ? (
          <>
            عايز مكتبة أكبر؟{" "}
            <Link
              href="/tools/egyptian-audio-stickers"
              className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4 transition-colors hover:text-[#083B2E]"
            >
              تصفّح مكتبة الستيكرات الصوتية المصرية
            </Link>{" "}
            — 448 ستيكر جاهز للتحميل.
          </>
        ) : (
          <>
            Want a bigger ready-made collection?{" "}
            <Link
              href="/en/tools/egyptian-audio-stickers"
              className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4 transition-colors hover:text-[#083B2E]"
            >
              Browse the Egyptian audio stickers library
            </Link>{" "}
            — 448 ready stickers.
          </>
        )}
      </p>

      <div className="mt-4 rounded-2xl border border-[#C89B3C]/25 bg-[#FBF7EE] px-4 py-3 text-start text-xs leading-6 text-[#5E4A2A]">
        <span className="font-black text-[#8A5A12]">
          {isArabic ? "تنبيه مهم: " : "Good to know: "}
        </span>
        {t.compatibility}
      </div>

      <div id="studio" className="mt-6 scroll-mt-24">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-black tracking-[0.12em] text-[#C89B3C]">
              {t.studioBadge}
            </p>
            <h2 className="mt-1 text-xl font-black text-[#083B2E] sm:text-2xl">
              {t.studioTitle}
            </h2>
            <p className="mt-1 text-sm text-[#5E6B66]">{t.studioSubtitle}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#0C5A46]/[0.06] px-3 py-1 text-[10px] font-bold text-[#0C5A46]">
              🔒 {isArabic ? "معالجة محلية بالكامل" : "100% local processing"}
            </span>
          </div>
        </div>

        <WhatsAppStickerStudioV2 locale={locale} />
      </div>

      <ReadyVoiceStickers locale={locale} />

      <section className="mt-10 space-y-4">
        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "ما هي ميزة ملصقات واتساب بالصوت (Sound Stickers) وكيف تعمل؟"
              : "What are WhatsApp Sound Stickers and how do they work?"}
          </h2>
          <p className="mt-3 text-sm leading-8 text-[#5E6B66]">
            {isArabic ? (
              <>
                أطلق تطبيق واتساب ميزة الملصقات الصوتية (Sound Stickers) لإضافة
                بُعد تفاعلي جديد للمحادثات الفردية والجماعية، حيث تجمع بين
                الملصقات المتحركة والمقاطع الصوتية القصيرة. تتيح الميزة تحويل
                مقاطع الفيديو إلى ملصقات مع الاحتفاظ بالصوت الأصلي، أو إضافة
                مؤثرات صوتية جاهزة، أو تسجيل صوتك الشخصي، أو استيراد ملف صوتي من
                هاتفك.{" "}
                <a
                  href="/blog/whatsapp-audio-stickers-2026"
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  اقرأ الشرح الكامل لتفعيل الميزة
                </a>
                .
              </>
            ) : (
              <>
                In November 2026 WhatsApp began rolling out sound stickers: a
                short video with an audio clip that plays when the recipient
                taps the speaker icon. Instead of a silent emoji or a text
                message, you can send a “Congrats” sticker with applause, a “You
                cracked me up” sticker with a real laugh, or a short dua in a
                warm voice.{" "}
                <a
                  href="/en/blog/whatsapp-audio-stickers-2026"
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  Read the full activation guide
                </a>
                .
              </>
            )}
          </p>
          <p className="mt-2 text-sm leading-8 text-[#5E6B66]">
            {isArabic
              ? "وللحفاظ على هدوء المحادثات، تصل الملصقات الصوتية صامتة بشكل افتراضي مع ظهور أيقونة مكبر صوت صغيرة عليها؛ وعندما ينقر المستلم على الأيقونة يعمل الصوت ويتكرر ثلاث مرات ثم يتوقف تلقائياً. وكما هو الحال مع باقي رسائل واتساب، تخضع الملصقات الصوتية بالكامل للتشفير التام بين الطرفين."
              : "To keep conversations calm, audio stickers arrive muted by default with a small speaker icon. When the recipient taps it, the sound plays three times and stops. Like other WhatsApp messages, audio stickers are end-to-end encrypted."}
          </p>
          <p className="mt-2 text-sm leading-8 text-[#5E6B66]">
            {isArabic
              ? "تجمع أداة «أدواتك» بين ميزتين في مكان واحد: معرض ستيكرات صوتية جاهزة يمكنك معاينتها وسماع صوتها وتحميلها أو مشاركة رابطها فوراً، واستوديو متكامل لصناعة ملصقك الصوتي من أي فيديو — مع قصّ حتى 10 ثوانٍ، والتحكم في القص والتكبير وشكل الإطار، وإضافة نص (إفيه) على الستيكر، أو تسجيل صوتك مباشرة وتنزيل ملف WebP متحرك 512×512 أقل من 500 كيلوبايت مع ملف صوت WAV منفصل."
              : "This tool combines two things in one place: a gallery of ready sound stickers you can preview, hear, download, or share instantly, and a full studio that turns any short video into a custom sticker — with up to 10-second trimming, crop/zoom and shape controls, meme captions, voice recording or custom audio, and export to an animated 512×512 WebP under 500 KB plus a separate WAV audio file."}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "طريقة عمل ملصق واتساب صوتي (3 خطوات)"
              : "How to make a WhatsApp audio sticker (3 steps)"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl bg-[#FBF7EE] p-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C5A46] text-xs font-black text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-sm font-black text-[#083B2E]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-6 text-[#5E6B66]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6F6049]">
            {isArabic ? (
              <>
                بعد التنزيل: افتح واتساب ← أي محادثة ← أيقونة الملصقات ← «إنشاء
                ملصق»، ثم أضف ملف WebP إلى حزمة الملصقات وأرسل ملف WAV معه في
                المحادثة. وعند ظهور زر الصوت: اختر «إضافة صوت» ← «الصوت الأصلي»
                ← احفظ. الصوت لا يشتغل تلقائياً عند المستلم؛ يجب الضغط على
                أيقونة السماعة، ويتكرر حتى 3 مرات.{" "}
                <a
                  href="/blog/whatsapp-audio-stickers-2026"
                  className="font-bold text-[#0C5A46] underline decoration-[#0C5A46]/30 underline-offset-4"
                >
                  الشرح المصور خطوة بخطوة
                </a>
                .
              </>
            ) : (
              "After downloading: open WhatsApp → any chat → sticker icon → Create sticker, add the WebP to your pack, and send the WAV with it. When Add sound appears, choose “Add sound” → “Original sound” → save. It will not autoplay for the recipient; they must tap the speaker icon, and it loops up to three times."
            )}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "المواصفات الرسمية لملصقات واتساب الصوتية"
              : "Official WhatsApp audio sticker specs"}
          </h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <SpecsList locale={locale} />
          </div>
          <p className="mt-3 text-xs leading-6 text-[#6F6049]">
            {isArabic
              ? "الأداة تصدّر WebP متحركاً وWAV مباشرة من المتصفح بدون رفع أي ملف. لو متصفحك لا يدعم إنشاء WebP، جرّب Chrome أو Edge أو Firefox. ولو محتاج تزيل الصمت من مقطع أطول قبل القص، استخدم أداة إزالة الصمت من الفيديو."
              : "The tool exports an animated WebP and WAV directly from your browser with no uploads. If your browser cannot create WebP, try Chrome, Edge or Firefox. To remove silence from a longer clip before trimming, use the video silence remover."}
          </p>
        </div>

        <div className="rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
          <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
            {isArabic
              ? "أفكار ملصقات صوتية تفاعلية لمحادثاتك اليومية"
              : "Interactive audio sticker ideas for daily chats"}
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {IDEAS[locale].map((idea) => (
              <div
                key={idea.title}
                className="flex gap-3 rounded-2xl bg-[#FBF7EE] p-3"
              >
                <span className="text-2xl" aria-hidden="true">
                  {idea.emoji}
                </span>
                <div>
                  <p className="text-sm font-black text-[#083B2E]">
                    {idea.title}
                  </p>
                  <p className="mt-1 text-xs leading-6 text-[#5E6B66]">
                    {idea.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-[#E3DAC8] bg-white p-5 sm:p-7">
        <h2 className="text-xl font-black text-[#083B2E] sm:text-2xl">
          {isArabic
            ? "الأسئلة الشائعة حول ملصقات واتساب الصوتية"
            : "WhatsApp audio stickers FAQs"}
        </h2>
        <div className="mt-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-[#E3DAC8] py-1 last:border-b-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 text-start text-sm font-bold text-[#083B2E] [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <span
                  className="shrink-0 text-lg text-[#C89B3C] transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-4 text-sm leading-8 text-[#5E6B66]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {isArabic && (
        <section className="mt-6 overflow-hidden rounded-3xl border border-[#0C5A46]/15 bg-white p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[560px]">
              <p className="text-[11px] font-black uppercase tracking-wide text-[#C89B3C]">
                دليل مرتبط
              </p>
              <h2 className="mt-1 text-lg font-black text-[#083B2E] sm:text-xl">
                باقة ملصقات صوتية جاهزة للتحميل — دليل 2026
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#5E6B66]">
                شرح مفصّل لمحتويات الباقة ومواصفاتها وخطوات إضافتها على أندرويد
                وآيفون، مع رابط تنزيل مباشر للملصقات الصوتية الجاهزة.
              </p>
            </div>
            <a
              href="https://7chat.blogspot.com/2026/12/whatsapp-audio-stickers-pack.html"
              target="_blank"
              rel="noopener"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0C5A46] px-5 py-3 text-sm font-black text-white transition hover:bg-[#083B2E]"
            >
              اقرأ الدليل
              <span aria-hidden="true">←</span>
            </a>
          </div>
        </section>
      )}

      <section className="mt-4 rounded-3xl border border-[#0C5A46]/15 bg-[#FBF7EE] p-4 text-xs leading-6 text-[#5E4A2A]">
        <p className="font-black text-[#083B2E]">
          {isArabic
            ? "أدوات واتساب وميديا مجانية أخرى من أدواتك"
            : "More free WhatsApp and media tools"}
        </p>
        <p className="mt-1">
          {isArabic ? (
            <>
              هل تحتاج أدوات أخرى لمحادثاتك؟ جرّب{" "}
              <a
                href="/tools/whatsapp-link"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                مولد رابط واتساب المباشر
              </a>{" "}
              لإنشاء روابط دردشة جاهزة، أو أزل الصمت من مقطع فيديو أطول عبر{" "}
              <a
                href="/tools/video-silence-remover"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                مزيل الصمت من الفيديو
              </a>
              ، أو نظّف مقطعاً صوتياً من الصمت باستخدام{" "}
              <a
                href="/tools/silence-remover"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                مزيل الصمت من الصوت
              </a>
              .
            </>
          ) : (
            <>
              Need more chat tools? Create ready chat links with the{" "}
              <a
                href="/en/tools/whatsapp-link"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                WhatsApp Link Generator
              </a>
              , remove silence from a longer video with the{" "}
              <a
                href="/en/tools/video-silence-remover"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                Video Silence Remover
              </a>
              , or clean an audio clip with the{" "}
              <a
                href="/en/tools/silence-remover"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                Audio Silence Remover
              </a>
              .
            </>
          )}
        </p>
      </section>
    </div>
  );
}

function SpecsList({ locale }: { locale: StickerLocale }) {
  return (
    <>
      {SPECS[locale].map((spec) => (
        <div
          key={spec.label}
          className="flex items-center justify-between gap-3 rounded-xl bg-[#FBF7EE] px-3 py-2"
        >
          <span className="text-xs font-bold text-[#5E6B66]">{spec.label}</span>
          <span className="text-xs font-black text-[#083B2E]">
            {spec.value}
          </span>
        </div>
      ))}
    </>
  );
}
