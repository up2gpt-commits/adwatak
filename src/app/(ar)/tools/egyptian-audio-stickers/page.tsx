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

const URL = "https://adwatak.cloud/tools/egyptian-audio-stickers";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getEgyptianStickersCatalog();
  const withAudio = catalog?.with_audio ?? 448;
  const title = `ستيكرات واتساب بالصوت مصرية — تحميل ${withAudio} ملصق صوتي جاهز`;
  const description = `مكتبة مجانية تضم ${withAudio} ستيكر واتساب بالصوت مصري جاهز للتحميل: اسمع الصوت وشوف الحركة قبل التنزيل، وحمّل ملف WebP متحرك والصوت MP3 لواتساب في ثواني بدون تسجيل.`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: URL,
      languages: {
        ar: URL,
        en: "https://adwatak.cloud/en/tools/egyptian-audio-stickers",
        "x-default": "https://adwatak.cloud/en/tools/egyptian-audio-stickers",
      },
    },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: "أدواتك",
      title,
      description,
      url: URL,
      images: [
        {
          url: IMAGE,
          width: 1200,
          height: 630,
          alt: "ستيكرات واتساب بالصوت مصرية — مكتبة أدواتك",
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
    question: "إيه هي الستيكرات الصوتية في واتساب؟",
    answer:
      "ملصقات متحركة بتطلع صوت لما تتبعت في الشات. واتساب بدأ دعمها تدريجياً على أندرويد، وملف الملصق بيكون WebP متحرك بمقاس 512×512 ومعاه ملف صوت منفصل مدته لحد 10 ثواني.",
  },
  {
    question: "إزاي أضيف الملصق الصوتي على واتساب؟",
    answer:
      "نزّل ملف الـWebP وملف الصوت MP3 من المكتبة، بعدين افتح محرر الملصقات في واتساب واختار الصورة والصوت. أو استخدم صانع الملصقات الصوتية في أدواتك وبيديك الملصق والصوت جاهزين.",
  },
  {
    question: "هل مكتبة ستيكرات واتساب الصوتية مجانية بالكامل؟",
    answer:
      "أيوه، كل الملصقات والأصوات المصرية مجانية للاستخدام الشخصي بدون تسجيل حساب ولا حدود تحميل، وكل التحميل مباشر من الموقع.",
  },
  {
    question: "الملصق مش بيطلع صوت عندي على واتساب، إيه السبب؟",
    answer:
      "ميزة الملصقات الصوتية لسه بتوصل تدريجياً لحسابات واتساب. حدّث التطبيق لآخر نسخة من المتجر، ولو لسه صامت يبقى حسابك مستني تفعيل الميزة من خوادم واتساب.",
  },
  {
    question: "هل ينفع أعدّل على الملصقات أو أغير الصوت؟",
    answer:
      "أيوه، ملفات الـWebP قابلة للتعديل بأي محرر صور بيدعم WebP، وكمان تقدر تغير الصوت أو تكتب نص على الملصق من أداة صانع الملصقات الصوتية على أدواتك.",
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
      name: item.title || `ملصق واتساب صوتي مصري #${item.id.slice(-6)}`,
      contentUrl: `${baseUrl}/${item.webp}`,
      thumbnailUrl: `${baseUrl}/${item.thumb}`,
      encodingFormat: "image/webp",
    },
  }));

  const schemas = [
    breadcrumbSchema([
      { name: "الرئيسية", url: "https://adwatak.cloud" },
      {
        name: "المحوّلات",
        url: "https://adwatak.cloud/category/converters",
      },
      { name: "ستيكرات واتساب بالصوت مصرية", url: URL },
    ]),
    faqSchema(faqs),
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `ستيكرات واتساب بالصوت مصرية — ${withAudio} ملصق جاهز`,
      description: `مكتبة مجانية تضم ${withAudio} ملصق واتساب بالصوت مصري جاهز للتحميل بصيغة WebP و MP3.`,
      url: URL,
      inLanguage: "ar",
      numberOfItems: total,
      isPartOf: {
        "@type": "WebSite",
        name: "أدواتك",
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
      dir="rtl"
    >
      {schemas.map((schema, i) => (
        <StructuredData key={i} data={schema} />
      ))}
      <Breadcrumb
        category="المحوّلات"
        categorySlug="converters"
        toolName="ستيكرات واتساب بالصوت مصرية"
        lang="ar"
      />

      <header className="mb-8 text-center">
        <h1 className="mx-auto max-w-3xl text-2xl font-black leading-[1.5] text-[#083B2E] sm:text-4xl">
          ستيكرات واتساب بالصوت مصرية — {withAudio} ملصق جاهز للتحميل
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          مكتبة ملصقات واتساب صوتية مصرية جاهزة للتحميل مجاناً: اسمع صوت كل ملصق
          وشوف حركته قبل ما تنزّله، وحمّل الـWebP والـMP3 وضيفهم في واتساب. بدون
          تسجيل وبدون حدود تحميل.
        </p>
      </header>

      <Client initialCatalog={catalog} />

      <section className="mx-auto mt-12 max-w-3xl space-y-6 text-[#3A3129]">
        <h2 className="text-xl font-black text-[#083B2E]">
          إزاي تحمّل ملصقات واتساب صوتية مصرية؟
        </h2>
        <ol className="list-decimal space-y-2 pe-6 text-sm leading-8">
          <li>
            اختار الملصق اللي عاجبك من المكتبة فوق ودوس عليه تسمع صوته وتشوف
            حركته.
          </li>
          <li>
            دوس «الملصق» تحمّل ملف WebP متحرك 512×512، ودوس «الصوت» تحمّل ملف
            MP3.
          </li>
          <li>
            افتح واتساب ← الملصقات ← إنشاء حزمة جديدة، وضيف الصورة والصوت.
          </li>
          <li>
            لو عايز تعمل ستيكر بنفسك من فيديو أو ريلز، استخدم صانع الملصقات
            الصوتية.
          </li>
        </ol>

        <h2 className="text-xl font-black text-[#083B2E]">
          الفرق بين الملصق العادي والملصق الصوتي في واتساب
        </h2>
        <p className="text-sm leading-8">
          الملصق العادي صورة متحركة بس، إنما الملصق الصوتي بيبقى ملفين: صورة
          WebP متحركة بمقاس 512×512 وحجم أقل من 500 كيلوبايت، وملف صوت منفصل
          مدته لحد 10 ثواني. المكتبة بتوفر الصوت بصيغة MP3 عشان يشتغل على أوسع
          نطاق من الأجهزة، وكل ستيكر محوّل من ملصقات صوتية حقيقية بنفس المواصفات
          الرسمية.
        </p>

        <h2 className="text-xl font-black text-[#083B2E]">
          مواصفات المكتبة قبل التحميل
        </h2>
        <ul className="list-disc space-y-2 pe-6 text-sm leading-8">
          <li>
            {withAudio} ملصق بالصوت
            {silentCount > 0 ? `، و${silentCount} ملصق بدون صوت` : ""}.
          </li>
          <li>مدة الصوت من ثانية لـ10 ثواني بجودة MP3 64kbps واضحة وخفيفة.</li>
          <li>
            أحجام ملصقات WebP خفيفة ومتوافقة تماماً مع شروط واتساب (أقل من
            500KB).
          </li>
          <li>كل الملصقات متاحة مجاناً للاستخدام الشخصي بدون أي قيود.</li>
        </ul>
      </section>

      <section className="mx-auto mt-10 max-w-3xl space-y-3">
        <h2 className="text-xl font-black text-[#083B2E]">الأسئلة الشائعة</h2>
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
          أدوات واتساب مرتبطة
        </h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <Link
            href="/tools/whatsapp-audio-stickers"
            className="rounded-full bg-[#0C5A46] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#083B2E]"
          >
            صانع ملصقات واتساب بالصوت
          </Link>
          <Link
            href="/tools/whatsapp-link"
            className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46] transition-colors hover:bg-[#0C5A46] hover:text-white"
          >
            مولّد روابط واتساب
          </Link>
          <Link
            href="/tools/qr-generator"
            className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46] transition-colors hover:bg-[#0C5A46] hover:text-white"
          >
            مولّد QR
          </Link>
        </div>
      </section>
    </div>
  );
}
