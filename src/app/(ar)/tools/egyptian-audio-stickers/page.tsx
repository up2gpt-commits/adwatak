import type { Metadata } from "next";
import StructuredData, { faqSchema } from "@/app/components/StructuredData";
import Breadcrumb from "@/app/components/Breadcrumb";
import Client from "./Client";

const URL = "https://adwatak.cloud/tools/egyptian-audio-stickers";
const TITLE = "ستيكرات واتساب بالصوت مصري — مكتبة 448 ملصق جاهز للتحميل";
const DESCRIPTION =
  "مكتبة مجانية فيها 448 ستيكر واتساب بصوت مصري جاهز: اسمع الملصق، حمّل الـWebP والصوت MP3، وحطهم في محرر ملصقات واتساب في ثواني.";
const IMAGE = "https://adwatak.cloud/og/whatsapp-audio-stickers.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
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
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [
      {
        url: IMAGE,
        width: 1200,
        height: 630,
        alt: "ستيكرات واتساب بالصوت مصري — مكتبة أدواتك",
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

const faqs = [
  {
    question: "إيه هي الستيكرات الصوتية في واتساب؟",
    answer:
      "ملصقات بتتحرك وبتطلع صوت لما تتبعت في الشات. واتساب بيدعمها على أندرويد من نهاية 2026 وبيوصل الدعم تدريجياً للحسابات، وملف الملصق بيبقى WebP متحرك 512×512 ومعاه ملف صوت منفصل.",
  },
  {
    question: "إزاي أضيف الملصق الصوتي على واتساب؟",
    answer:
      "نزّل ملف الـWebP وملف الصوت MP3 من المكتبة، بعدين افتح محرر الملصقات في واتساب واختار الصورة والصوت. أو استخدم صانع الملصقات الصوتية في أدواتك وبيديك الملصق والصوت جاهزين.",
  },
  {
    question: "هل المكتبة مجانية بالكامل؟",
    answer:
      "أيوه. كل الملصقات والأصوات مجانية للاستخدام الشخصي بدون تسجيل ولا حدود تحميل، ومفيش أي رفع لملفاتك — كل التحميل مباشر من الموقع.",
  },
  {
    question: "الملصق مش بيطلع صوت عندي؟",
    answer:
      "دعم الملصقات الصوتية لسه بيوصل تدريجياً على واتساب، فممكن حسابك مايكونش شغّال عليه. حدّث واتساب لآخر نسخة، ولو لسه مش شغال يبقى حسابك مستني الدعم من واتساب.",
  },
  {
    question: "ممكن أعدّل على الملصقات؟",
    answer:
      "أيوه، ملفات الـWebP قابلة للتعديل بأي محرر صور بيدعم WebP، وتقدر تضيف نص أو تغيّر الصوت من صانع الملصقات الصوتية على الموقع.",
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
      inLanguage: "ar",
      numberOfItems: 474,
      isPartOf: { "@type": "WebSite", name: "أدواتك", url: "https://adwatak.cloud" },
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
        toolName="ستيكرات واتساب بالصوت مصري"
        lang="ar"
      />

      <header className="mb-8 text-center">
        <h1 className="mx-auto max-w-3xl text-2xl font-black leading-[1.5] text-[#083B2E] sm:text-4xl">
          ستيكرات واتساب بالصوت مصري — 448 ملصق جاهز
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          مكتبة ملصقات صوتية مصرية جاهزة للتحميل مجاناً: شوف حركة كل ملصق واسمع صوته قبل ما تنزّله،
          وحمّل الـWebP والـMP3 وضيفهم في واتساب. مفيش تسجيل، مفيش رفع ملفات، ومفيش حدود.
        </p>
      </header>

      <Client />

      <section className="mx-auto mt-12 max-w-3xl space-y-6 text-[#3A3129]">
        <h2 className="text-xl font-black text-[#083B2E]">
          إزاي تحمّل ملصقات واتساب صوتية مصرية؟
        </h2>
        <ol className="list-decimal space-y-2 pe-6 text-sm leading-8">
          <li>اختار الملصق اللي عاجبك من المكتبة فوق ودوس عليه تسمع صوته.</li>
          <li>دوس «الملصق» تحمّل ملف WebP متحرك 512×512، ودوس «الصوت» تحمّل ملف MP3.</li>
          <li>افتح واتساب → الملصقات → إنشاء حزمة جديدة، وضيف الصورة والصوت.</li>
          <li>لو عايز تعمل ملصق بنفسك من فيديو، استخدم صانع الملصقات الصوتية.</li>
        </ol>

        <h2 className="text-xl font-black text-[#083B2E]">
          الفرق بين الملصق العادي والملصق الصوتي
        </h2>
        <p className="text-sm leading-8">
          الملصق العادي صورة متحركة بس، إنما الملصق الصوتي بيبقى ملفين: صورة WebP متحركة بحجم 512×512
          ومش بتزيد عن 500 كيلوبايت، وملف صوت منفصل مدته لحد 10 ثواني. المنصة بتدعم MP3 عشان يشتغل على
          أوسع نطاق من الأجهزة، وكل ملصق في المكتبة دي محوّل من ملصقات صوتية حقيقية بنفس الاصدارات
          اللي بتوصل على واتساب.
        </p>

        <h2 className="text-xl font-black text-[#083B2E]">
          حاجات لازم تعرفها قبل التحميل
        </h2>
        <ul className="list-disc space-y-2 pe-6 text-sm leading-8">
          <li>448 ملصق فيهم صوت، و26 ملصق بدون صوت (الملف الأصلي ناقص من المصدر).</li>
          <li>مدة الصوت من ثانية لـ10 ثواني، وكل الأصوات بجودة Opus محوّلة لـMP3 بسرعة 64kbps.</li>
          <li>الملصقات للاستخدام الشخصي، ومتاحة بدون أي حدود تحميل.</li>
          <li>لو الملصق مش بيطلع صوت عندك، يبقى الدعم لسه ماوصلش حسابك من واتساب.</li>
        </ul>
      </section>

      <section className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5">
        <h2 className="mb-3 text-lg font-black text-[#083B2E]">أدوات مرتبطة</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <a href="/tools/whatsapp-audio-stickers" className="rounded-full bg-[#0C5A46] px-4 py-2 font-semibold text-white">
            صانع ملصقات واتساب بالصوت
          </a>
          <a href="/tools/whatsapp-link" className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46]">
            مولّد روابط واتساب
          </a>
          <a href="/tools/qr-generator" className="rounded-full border border-[#0C5A46] px-4 py-2 font-semibold text-[#0C5A46]">
            مولّد QR
          </a>
        </div>
      </section>
    </div>
  );
}
