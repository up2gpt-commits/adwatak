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

const PAGE_URL = "https://adwatak.cloud/tools/audio-extractor";
const TITLE =
  "استخراج الصوت من الفيديو وتحويل MP4 إلى MP3 وWAV | أدواتك";
const DESCRIPTION =
  "حوّل الفيديو إلى صوت MP3 أو استخرج الصوت من الفيديو بصيغة WAV مجاناً. تحويل MP4 إلى MP3 وفصل الصوت عن الفيديو داخل متصفحك بجودة حتى 320 kbps وبدون رفع ملفات أو تسجيل.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "استخراج الصوت من الفيديو",
    "تحويل الفيديو إلى صوت",
    "تحويل الفيديو الى MP3",
    "تحويل MP4 إلى MP3",
    "فصل الصوت عن الفيديو",
    "استخراج الصوت من الفيديو أونلاين",
    "تحويل الفيديو إلى WAV",
    "فصل الصوت عن الفيديو بدون برامج",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      ar: PAGE_URL,
      en: "https://adwatak.cloud/en/tools/audio-extractor",
      "x-default": "https://adwatak.cloud/en/tools/audio-extractor",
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
    locale: "ar_EG",
    siteName: "أدواتك",
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: "https://adwatak.cloud/og-ar.png",
        width: 1200,
        height: 630,
        alt: "أداة استخراج الصوت من الفيديو وتحويله إلى MP3 وWAV أونلاين — أدواتك",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["https://adwatak.cloud/og-ar.png"],
  },
};

const steps = [
  {
    name: "اختر ملف الفيديو",
    text: "اسحب ملف الفيديو (MP4 أو WebM أو MOV أو M4V أو OGV) وأفلته في الأداة، أو اضغط «اختيار فيديو» من جهازك أو هاتفك.",
  },
  {
    name: "حدد صيغة الصوت والجودة",
    text: "اختر MP3 مع جودة 128 أو 192 أو 320 kbps لحجم صغير ومشاركة سريعة، أو اختر WAV (16-bit PCM) لجودة غير مضغوطة.",
  },
  {
    name: "ابدأ استخراج الصوت محلياً",
    text: "اضغط «استخراج الصوت» وتابع شريط التقدم؛ تتم قراءة وفك مسار الصوت وتحويله داخل متصفحك دون رفع الفيديو لأي خادم.",
  },
  {
    name: "استمع للمعاينة وحمّل الملف",
    text: "شغّل المقطع الصوتي للتأكد من النتيجة، ثم اضغط زر التحميل لحفظ ملف MP3 أو WAV مباشرة على جهازك.",
  },
];

const faqs = [
  {
    question: "كيف أستخرج الصوت من الفيديو أونلاين بدون برامج؟",
    answer:
      "اختر ملف الفيديو من جهازك أو اسحبه إلى الأداة، حدد الصيغة المطلوبة (MP3 أو WAV) ومعدل الجودة، ثم اضغط «استخراج الصوت». ستفك الأداة مسار الصوت داخل المتصفح وتوفر لك مشغلاً للمعاينة وزر تحميل مباشر خلال ثوانٍ دون تثبيت أي برنامج.",
  },
  {
    question: "هل يمكن تحويل الفيديو إلى MP3 على الآيفون والأندرويد؟",
    answer:
      "نعم، الأداة تعمل مباشرة من متصفح الهاتف (Chrome على أندرويد وSafari على آيفون) دون الحاجة لتطبيقات خارجية. يمكنك اختيار أي فيديو من الاستوديو وتحويله إلى MP3 أو WAV وحفظه فوراً على هاتفك.",
  },
  {
    question: "هل يتم رفع الفيديو إلى السيرفر أو حفظ نسخة منه؟",
    answer:
      "لا على الإطلاق. كل عمليات فك الصوت والترميز تتم محلياً داخل متصفحك باستخدام Web Audio API ومُرمّز lamejs المحلي، ولا يغادر الملف جهازك أبداً، مما يضمن خصوصية كاملة لفيديوهاتك الشخصية والمهنية.",
  },
  {
    question: "ما الفرق بين MP3 وWAV وأي جودة أختار؟",
    answer:
      "صيغة MP3 مضغوطة وحجمها صغير ومثالية للاستماع والمشاركة عبر واتساب وتيليجرام؛ يُنصح بجودة 128 kbps للمحاضرات والصوت الكلامي، و192 kbps للاستخدام المتوازن، و320 kbps للموسيقى وأعلى نقاء. أما WAV (16-bit PCM) فغير مضغوطة وحجمها أكبر، وتُعد الخيار الأفضل للمونتاج والهندسة الصوتية.",
  },
  {
    question: "ما صيغ الفيديو المدعومة في أداة فصل الصوت؟",
    answer:
      "تدعم الأداة صيغ الفيديو الشائعة مثل MP4 وWebM وMOV وM4V وOGV. تعتمد قراءة الصوت على دعم المتصفح للكودك داخل الفيديو؛ يدعم Chrome وEdge صيغ MP4/AAC وWebM/Opus بكفاءة عالية، بينما يتفوق Safari مع MP4/AAC وMOV.",
  },
  {
    question: "ما الحد الأقصى لحجم ومدة الفيديو؟",
    answer:
      "الحد الأقصى هو 250 ميجابايت ومدة 30 دقيقة للفيديو الواحد لضمان استقرار ذاكرة المتصفح وسرعة التحويل. وبالنسبة لصيغة WAV غير المضغوطة، الحد العملي للناتج 180 ميجابايت (نحو 16 دقيقة ستيريو)؛ وللفيديوهات الأطول يُفضّل اختيار MP3.",
  },
  {
    question: "لماذا ظهرت رسالة أن المتصفح لا يستطيع قراءة الصوت؟",
    answer:
      "يحدث ذلك غالباً لسببين: إما أن الفيديو لا يحتوي على مسار صوتي أصلاً، أو أن الفيديو مضغوط بكودك صوتي لا يدعمه متصفحك الحالي (مثل بعض ملفات MKV أو MOV القديمة). جرّب فتح الأداة في Chrome أو Edge، أو تحويل الفيديو إلى MP4 أولاً.",
  },
  {
    question: "هل تنخفض جودة الصوت عند استخراجه من الفيديو؟",
    answer:
      "إذا اخترت صيغة WAV فستحصل على صوت غير مضغوط مطابق لجودة مسار الصوت المفكوك من الفيديو دون فقد إضافي. وإذا اخترت MP3 بمعدل 320 kbps فستحافظ على نقاء صوتي ممتاز يصعب تمييزه عن الأصل مع حجم أصغر بكثير.",
  },
  {
    question: "كيف أستخرج الصوت من فيديو أطول من 30 دقيقة؟",
    answer:
      "للفيديوهات الطويلة جداً (أكثر من 30 دقيقة أو 250 ميجابايت)، يُنصح بتقسيم الفيديو إلى جزأين قبل الاستخراج حتى لا تستهلك الذاكرة الكاملة للمتصفح، ثم تحويل كل جزء إلى MP3 بسهولة.",
  },
  {
    question: "هل أداة تحويل الفيديو إلى صوت مجانية وبدون تسجيل؟",
    answer:
      "نعم، الأداة مجانية 100% بدون إنشاء حساب، وبدون حدود يومية، وبدون أي علامة مائية أو إضافات على الملف الصوتي الناتج.",
  },
];

export default function AudioExtractorPage() {
  const schemas = [
    toolSchema(
      "استخراج الصوت من الفيديو وتحويله إلى MP3 وWAV",
      DESCRIPTION,
      PAGE_URL,
      "ar",
      "MultimediaApplication"
    ),
    faqSchema(faqs),
    breadcrumbSchema([
      { name: "الرئيسية", url: "https://adwatak.cloud" },
      { name: "الأدوات", url: "https://adwatak.cloud/tools" },
      { name: "استخراج الصوت من الفيديو", url: PAGE_URL },
    ]),
    howToSchema(
      "كيفية استخراج الصوت من الفيديو وتحويله إلى MP3 أو WAV أونلاين",
      DESCRIPTION,
      steps,
      "PT1M",
      "ar"
    ),
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {schemas.map((schema, index) => (
        <StructuredData key={index} data={schema} />
      ))}

      <Breadcrumb
        category="محولات"
        categorySlug="converters"
        toolName="استخراج الصوت من الفيديو"
        lang="ar"
      />

      <header className="text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          تحويل الفيديو إلى صوت · MP3 و WAV
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          استخراج الصوت من الفيديو وتحويل MP4 إلى MP3 وWAV أونلاين
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-[#5E6B66] sm:text-base">
          افصل الصوت عن أي فيديو MP4 أو WebM أو MOV وحوّله إلى ملف صوتي نقي
          بصيغة MP3 أو WAV مجاناً. المعالجة تتم بالكامل داخل متصفحك دون رفع
          ملفاتك إلى أي خادم ودون تسجيل.
        </p>

        <ul className="mx-auto mt-4 flex max-w-2xl flex-wrap items-center justify-center gap-2 text-xs font-bold text-[#083B2E]">
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            🔒 معالجة محلية 100%
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            🎵 MP3 حتى 320 kbps و WAV
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            ⚡ بدون برامج أو تسجيل
          </li>
          <li className="rounded-full border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1">
            📱 يعمل على الكمبيوتر والهاتف
          </li>
        </ul>
      </header>

      <Client />

      <article className="mx-auto mt-12 max-w-3xl space-y-8 text-[#3A3129]">
        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            كيفية استخراج الصوت من الفيديو وتحويله إلى MP3 خطوة بخطوة
          </h2>
          <p className="text-sm leading-8">
            سواء كنت تريد تحويل محاضرة مسجّلة إلى ملف صوتي أو فصل الموسيقى
            والتعليق الصوتي من مقطع قصير، يمكنك إتمام التحويل في 4 خطوات سريعة:
          </p>
          <ol className="list-decimal space-y-2 pe-6 text-sm leading-8">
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
            تحويل MP4 إلى MP3 وتحويل الفيديو إلى صوت MP3
          </h2>
          <p className="text-sm leading-8">
            إذا كان لديك ملف MP4 أو WebM أو MOV وتريد تحويله إلى MP3، أضفه
            مباشرة إلى الأداة واختر جودة MP3 المناسبة (128 أو 192 أو 320
            kbps). تفصل الأداة مسار الصوت عن الفيديو وتحوّله إلى ملف صوت MP3
            مستقل داخل متصفحك، ويمكنك بدلاً من ذلك اختيار WAV إذا كنت تحتاج
            جودة غير مضغوطة للمونتاج.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            الفرق بين MP3 وWAV: أي صيغة تختار عند فصل الصوت؟
          </h2>
          <p className="text-sm leading-8">
            اختيار الصيغة المناسبة يعتمد على هدفك من الملف الصوتي؛ للمشاركة
            والاستماع اليومي اختر <strong>MP3</strong>، وللمونتاج وإعادة
            المعالجة الصوتية اختر <strong>WAV</strong>:
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3D8C0] bg-[#FBF7EE] text-right text-xs text-[#6B5B45]">
                  <th className="px-4 py-3 font-bold">الصيغة / الجودة</th>
                  <th className="px-4 py-3 font-bold">الحجم التقريبي لكل دقيقة</th>
                  <th className="px-4 py-3 font-bold">الاستخدام الأنسب</th>
                </tr>
              </thead>
              <tbody className="text-[#3A3129]">
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 128 kbps
                  </td>
                  <td className="px-4 py-3">~1 ميجابايت</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    المحاضرات، التسجيلات الصوتية، والمشاركة السريعة على واتساب
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 192 kbps
                  </td>
                  <td className="px-4 py-3">~1.4 ميجابايت</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    التوازن المثالي بين النقاء والحجم (مناسب للبودكاست والفيديوهات)
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    MP3 — 320 kbps
                  </td>
                  <td className="px-4 py-3">~2.4 ميجابايت</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    الموسيقى والمقاطع التي تحتاج أعلى جودة ممكنة بصيغة MP3
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold text-[#083B2E]">
                    WAV — 16-bit PCM
                  </td>
                  <td className="px-4 py-3">~10 ميجابايت</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    صوت غير مضغوط ومثالي لبرامج المونتاج والهندسة الصوتية
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            صيغ الفيديو المدعومة وتوافق المتصفحات
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#E3D8C0] bg-white">
            <table className="w-full min-w-[440px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3D8C0] bg-[#FBF7EE] text-right text-xs text-[#6B5B45]">
                  <th className="px-4 py-3 font-bold">البند</th>
                  <th className="px-4 py-3 font-bold">التفاصيل</th>
                  <th className="px-4 py-3 font-bold">ملاحظات مهمة</th>
                </tr>
              </thead>
              <tbody className="text-[#3A3129]">
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold">صيغ الإدخال</td>
                  <td className="px-4 py-3">MP4 · WebM · MOV · M4V · OGV</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    Chrome وEdge يدعمان MP4/AAC وWebM/Opus؛ Safari يفضّل MP4 وMOV
                  </td>
                </tr>
                <tr className="border-b border-[#F3EDE1]">
                  <td className="px-4 py-3 font-bold">صيغ الإخراج</td>
                  <td className="px-4 py-3">MP3 (128/192/320) · WAV</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    تحويل مباشر مع معاينة فورية قبل الحفظ
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-bold">الحدود التقنية</td>
                  <td className="px-4 py-3">حتى 250 ميجابايت · 30 دقيقة</td>
                  <td className="px-4 py-3 text-xs leading-6 text-[#5E6B66]">
                    الحد العملي لملف WAV الناتج 180 ميجابايت للحفاظ على ذاكرة المتصفح
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            أشهر استخدامات أداة فصل الصوت عن الفيديو
          </h2>
          <ul className="list-disc space-y-2 pe-6 text-sm leading-8">
            <li>
              <strong>تحويل المحاضرات والاجتماعات إلى صوت:</strong> استمع إلى
              الدروس الجامعية أو اجتماعات Zoom وMeet المسجّلة أثناء التنقل
              بمساحة تخزين أقل بكثير من الفيديو.
            </li>
            <li>
              <strong>استخراج الصوت من ريلز وفيديوهات السوشيال ميديا:</strong>{" "}
              افصل التعليق الصوتي أو الخلفية الموسيقية لاستخدامها في مونتاج
              جديد.
            </li>
            <li>
              <strong>مشاركة الصوت عبر واتساب وتيليجرام:</strong> حوّل ملف
              الفيديو الضخم إلى ملف MP3 خفيف يُرسل في ثوانٍ دون استهلاك الباقة.
            </li>
            <li>
              <strong>تجهيز الصوت للمعالجة المتقدمة:</strong> بعد استخراج الصوت
              يمكنك تنظيف الفراغات تلقائياً عبر{" "}
              <Link
                href="/tools/silence-remover"
                className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
              >
                أداة إزالة الصمت من الصوت
              </Link>
              ، أو تحويل مقطع قصير إلى ستيكر ناطق عبر{" "}
              <Link
                href="/tools/whatsapp-audio-stickers"
                className="font-bold text-[#0C5A46] underline decoration-[#C89B3C] underline-offset-4 hover:text-[#083B2E]"
              >
                صانع ملصقات واتساب بالصوت
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-black text-[#083B2E]">
            الخصوصية والأمان: لماذا المعالجة داخل المتصفح أفضل؟
          </h2>
          <p className="text-sm leading-8">
            على عكس مواقع تحويل الفيديو التقليدية التي تطلب رفع ملفك إلى خوادم
            خارجية ثم الانتظار في طابور التحويل، تعمل أداة استخراج الصوت في
            أدواتك محلياً بالكامل باستخدام تقنية{" "}
            <strong>Web Audio API</strong> ومُرمّز <strong>lamejs</strong> داخل
            متصفحك. يعني ذلك سرعة أعلى دون استهلاك إنترنت لرفع الفيديو، وضمان
            بقاء ملفاتك الخاصة على جهازك فقط.
          </p>
        </section>

        <section className="space-y-3 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5">
          <h2 className="text-lg font-black text-[#083B2E]">
            حلول سريعة إذا واجهت مشكلة أثناء استخراج الصوت
          </h2>
          <ul className="list-disc space-y-2 pe-6 text-sm leading-7">
            <li>
              <strong>رسالة «تعذّر قراءة الصوت»:</strong> تأكد أن الفيديو يحتوي
              على صوت بالفعل، أو جرّب فتح الصفحة في Chrome أو Edge خاصة مع ملفات
              WebM.
            </li>
            <li>
              <strong>ملف WAV كبير جداً:</strong> إذا تجاوز الفيديو 15 دقيقة،
              اختر صيغة MP3 بجودة 192 أو 320 kbps للحصول على جودة ممتازة وحجم
              مناسب.
            </li>
            <li>
              <strong>فيديو بصيغة MKV أو AVI:</strong> بعض المتصفحات لا تفك
              ترميز هذه الحاويات مباشرة؛ حوّل الفيديو أولاً إلى MP4 أو WebM ثم
              أعد المحاولة.
            </li>
          </ul>
        </section>
      </article>

      <FAQSection faqs={faqs} lang="ar" />

      <RelatedTools
        tools={[
          {
            title: "إزالة الصمت من الصوت",
            icon: "🔇",
            href: "/tools/silence-remover",
          },
          {
            title: "إزالة الصمت من الفيديو",
            icon: "🎬",
            href: "/tools/video-silence-remover",
          },
          {
            title: "صانع ملصقات واتساب بالصوت",
            icon: "✨",
            href: "/tools/whatsapp-audio-stickers",
          },
          {
            title: "مكتبة ستيكرات واتساب الصوتية",
            icon: "🎧",
            href: "/tools/egyptian-audio-stickers",
          },
        ]}
        lang="ar"
      />
    </div>
  );
}
