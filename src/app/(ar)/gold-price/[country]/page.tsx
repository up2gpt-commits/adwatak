import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import DailyGoldChart from "@/app/components/DailyGoldChart";
import FAQSection from "@/app/components/FAQSection";
import GoldQuickCalculator from "@/app/components/GoldQuickCalculator";
import HistoryTable from "@/app/components/HistoryTable";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, {
  breadcrumbSchema,
  faqSchema,
  speakableSchema,
} from "@/app/components/StructuredData";
import {
  GOLD_COUNTRIES,
  getGoldDaily,
  getHijriToday,
  type GoldCountryKey,
} from "@/lib/daily-data";

type PageProps = { params: Promise<{ country: string }> };

export const revalidate = 900;

const VALID_COUNTRIES = Object.keys(GOLD_COUNTRIES) as GoldCountryKey[];

function isCountry(value: string): value is GoldCountryKey {
  return VALID_COUNTRIES.includes(value as GoldCountryKey);
}

function formatDate(date: { y: number; m: number; d: number }, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.y, date.m - 1, date.d)));
}

function formatShortDate(date: { y: number; m: number; d: number }, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.y, date.m - 1, date.d)));
}

function formatUpdated(iso: string, timeZone: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    calendar: "gregory",
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

// محتوى محلي موثوق (E-E-A-T) مخصص لكل سوق
const MARKET_GUIDES: Record<
  GoldCountryKey,
  {
    heading: string;
    cards: Array<{ title: string; body: string }>;
  }
> = {
  "saudi-arabia": {
    heading: "معلومات مهمة قبل شراء أو بيع الذهب في السعودية",
    cards: [
      {
        title: "السعر موحّد في كل مدن المملكة",
        body: "سعر الذهب الخام واحد في الرياض وجدة والدمام ومكة والمدينة لارتباط الريال بالدولار (3.75 ر.س)، والاختلاف بين المحلات يكون في قيمة المصنعية فقط.",
      },
      {
        title: "ضريبة القيمة المضافة (ZATCA)",
        body: "تُعفى سبائك الذهب الاستثمارية عيار 24 (نقاء 99% فأكثر) من الضريبة بنسبة 0%، بينما تُطبّق ضريبة 15% على المشغولات الذهبية والمصنعية.",
      },
      {
        title: "فرق البيع والشراء",
        body: "عند بيع الذهب المستعمل يشتري المحل على أساس سعر الجرام الخام ناقصًا هامشًا بسيطًا بدون احتساب المصنعية التي دفعتها عند الشراء.",
      },
    ],
  },
  egypt: {
    heading: "دليل سريع لسوق الذهب والصاغة في مصر",
    cards: [
      {
        title: "السعر العالمي مقابل سعر الصاغة",
        body: "الأسعار المعروضة هنا مبنية على سعر الأونصة العالمي محوّلًا بسعر الصرف السائد؛ وقد يختلف سعر الصاغة المحلي في مصر قليلًا صعودًا أو هبوطًا حسب العرض والطلب وفارق البيع والشراء.",
      },
      {
        title: "المصنعية والدمغة في مصر",
        body: "تختلف المصنعية والدمغة في السوق المصري حسب العيار ونوع القطعة؛ وتكون عادةً أقل في السبائك والجنيه الذهب، وأعلى في المشغولات عيار 18 و21 ذات التصاميم الدقيقة.",
      },
      {
        title: "عيار 21 و18 والجنيه الذهب",
        body: "عيار 21 هو الأكثر تداولًا في محافظات مصر والجنيه الذهب (8 جرامات)، بينما يكثر الإقبال على عيار 18 في القاهرة والإسكندرية، والسبائك عيار 24 للادخار طويل الأجل.",
      },
    ],
  },
  uae: {
    heading: "معلومات مهمة قبل شراء أو بيع الذهب في الإمارات",
    cards: [
      {
        title: "سوق دبي والربط الرسمي للدرهم",
        body: "يرتبط الدرهم الإماراتي بالدولار بسعر ثابت (3.6725 د.إ)، ما يجعل سعر الذهب الخام موحّدًا وشفافًا في دبي وأبوظبي والشارقة وبقية الإمارات.",
      },
      {
        title: "ضريبة 5% واسترداد السياح",
        body: "تُعفى سبائك الذهب الاستثمارية عيار 24 (نقاء 99% فأكثر) من ضريبة القيمة المضافة بنسبة 0%، بينما تخضع المشغولات لضريبة 5%، مع إمكانية استرداد جزء منها للسياح وفق شروط برنامج استرداد الضريبة عند المغادرة.",
      },
      {
        title: "انتشار عيار 22 وعيار 24",
        body: "يشتهر سوق الذهب في الإمارات بالإقبال الكبير على مجوهرات عيار 22 إلى جانب عيار 21، بينما تبقى السبائك السويسرية والمحلية عيار 24 الخيار الأول للاستثمار.",
      },
    ],
  },
};

export function generateStaticParams() {
  return VALID_COUNTRIES.map((country) => ({ country }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  if (!isCountry(country)) return {};
  const info = GOLD_COUNTRIES[country];
  const data = await getGoldDaily(country);
  const hijri = getHijriToday(new Date(), info.timezone);
  const shortDate = formatShortDate(hijri.gregorian, info.intlLocale);

  let title: string;
  let description: string;

  if (country === "egypt") {
    title = data
      ? `سعر الذهب اليوم في مصر ${shortDate} — عيار 21 بـ ${data.current.k21} ج.م بدون مصنعية | أدواتك`
      : `سعر الذهب اليوم في مصر عيار 21 و18 و24 والجنيه الذهب | أدواتك`;
    description = data
      ? `تحديث مباشر لسعر الذهب اليوم في مصر (${shortDate}): عيار 21 بـ ${data.current.k21} ج.م، عيار 18 بـ ${data.current.k18} ج.م، عيار 24 بـ ${data.current.k24} ج.م، والجنيه الذهب بـ ${data.pounds.p21} ج.م مع أسعار السبائك وحاسبة المصنعية.`
      : `سعر الذهب اليوم في مصر بجميع العيارات (24، 21، 18، 14) وسعر الجنيه الذهب والسبائك وحاسبة المصنعية والدمغة.`;
  } else if (country === "uae") {
    title = data
      ? `سعر الذهب اليوم في الإمارات ${shortDate} — عيار 22 بـ ${data.current.k22} وعيار 21 بـ ${data.current.k21} د.إ | أدواتك`
      : `سعر الذهب اليوم في الإمارات ودبي — عيار 24 و22 و21 | أدواتك`;
    description = data
      ? `تحديث مباشر لسعر الذهب اليوم في الإمارات ودبي (${shortDate}): عيار 24 بـ ${data.current.k24} د.إ، عيار 22 بـ ${data.current.k22} د.إ، عيار 21 بـ ${data.current.k21} د.إ، مع أسعار السبائك وحاسبة المصنعية وضريبة 5%.`
      : `سعر الذهب اليوم في الإمارات ودبي بعيارات 24 و22 و21 و18 مع أسعار السبائك وجدول آخر 30 يومًا.`;
  } else {
    title = data
      ? `سعر الذهب اليوم في ${info.name} ${shortDate} — عيار 21 بـ ${data.current.k21} ${info.symbol} | أدواتك`
      : `سعر الذهب اليوم في ${info.name} — عيار 21 و24 والسبائك | أدواتك`;
    description = data
      ? `تحديث مباشر لسعر الذهب اليوم في ${info.name} (${shortDate}): عيار 21 بـ ${data.current.k21} ${info.symbol}، عيار 24 بـ ${data.current.k24} ${info.symbol}، والجنيه الذهب بـ ${data.pounds.p21} ${info.symbol}، مع أسعار السبائك وحاسبة المصنعية وجدول آخر 30 يومًا.`
      : `سعر الذهب اليوم في ${info.name} بعيارات 24 و22 و21 و18 و14 مع أسعار السبائك والجنيه الذهب وحركة آخر 30 يومًا.`;
  }

  const url = `https://adwatak.cloud/gold-price/${country}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: info.ogLocale,
      siteName: "أدواتك",
      title,
      description,
      url,
      images: [
        {
          url: "https://adwatak.cloud/og-ar.png",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://adwatak.cloud/og-ar.png"],
    },
  };
}

const staticFaqs = [
  {
    question: "كيف يتم حساب سعر الذهب اليوم؟",
    answer:
      "نحوّل سعر الأونصة العالمي الفوري بالدولار إلى سعر الجرام (بالقسمة على 31.1035)، ثم نضربه في سعر صرف العملة المحلية وفي نسبة نقاء العيار. عيار 21 مثلًا يساوي سعر جرام 24 × 0.875.",
  },
  {
    question: "هل السعر المعروض يشمل المصنعية والضريبة؟",
    answer:
      "لا. السعر المعروض هو قيمة الذهب الخام (سعر البورصة العالمي محوّلًا للعملة المحلية) ولا يشمل مصنعية الصاغة أو الضريبة. يمكنك استخدام الحاسبة المدمجة أعلى الصفحة لحساب السعر النهائي بالمصنعية والضريبة حسب بلدك.",
  },
  {
    question: "ما الفرق بين عيار 21 وعيار 24؟",
    answer:
      "عيار 24 ذهب خالص بنسبة نقاء 99.9% ويُستخدم غالبًا في السبائك الاستثمارية، أما عيار 21 فيحتوي على 87.5% ذهب خالص مع معادن أخرى لزيادة الصلابة وهو الأكثر شيوعًا في المشغولات.",
  },
  {
    question: "متى يتم تحديث سعر الذهب في الصفحة؟",
    answer:
      "تُحدّث بيانات السوق تلقائيًا كل 15 دقيقة خلال ساعات التداول العالمية، ويظهر وقت آخر تحديث فعلي أعلى البطاقة الرئيسية.",
  },
  {
    question: "كيف أحسب زكاة الذهب؟",
    answer:
      "تجب الزكاة بنسبة 2.5% إذا بلغ ما تملكه من الذهب النصاب (85 جرامًا من الذهب الخالص عيار 24) وحال عليه حول هجري كامل. تجد قيمة النصاب اليوم محسوبة تلقائيًا في الصفحة مع رابط حاسبة الزكاة.",
  },
];

export default async function GoldCountryPage({ params }: PageProps) {
  const { country } = await params;
  if (!isCountry(country)) notFound();
  const info = GOLD_COUNTRIES[country];
  // ملاحظة: لو رغبت في تفعيل الاحتفاظ بالكاش القديم عند تعطل المصدر أثناء ISR،
  // مرّر { throwOnFailure: true } بعد التأكد من وجود نسخة مبنية مسبقًا.
  const data = await getGoldDaily(country);
  const hijri = getHijriToday(new Date(), info.timezone);
  const url = `https://adwatak.cloud/gold-price/${country}`;
  const fullGregorian = formatDate(hijri.gregorian, info.intlLocale);
  const marketGuide = MARKET_GUIDES[country];

  const countrySpecificFaqs =
    country === "saudi-arabia"
      ? [
          {
            question: "هل سبائك الذهب معفاة من ضريبة القيمة المضافة في السعودية؟",
            answer:
              "نعم. وفقًا لضوابط هيئة الزكاة والضريبة والجمارك، تخضع سبائك الذهب الاستثمارية عيار 24 (بنسبة نقاء 99% فأكثر القابلة للتداول العالمي) لنسبة 0% ضريبة قيمة مضافة، بينما تخضع المشغولات الذهبية (عيار 21 و18) لضريبة 15%.",
          },
        ]
      : country === "egypt"
        ? [
            {
              question: "ما الفرق بين سعر الذهب العالمي وسعر الصاغة في مصر؟",
              answer:
                "السعر المعروض هنا يعتمد على سعر الأونصة العالمي محوّلًا بسعر الصرف السائد، أما سعر الصاغة المحلي في مصر فيتحرك أيضًا بعوامل العرض والطلب المحلي وفارق البيع والشراء بين التجار.",
            },
            {
              question: "كيف أحسب سعر الذهب بالمصنعية والدمغة في مصر؟",
              answer:
                "أضف قيمة المصنعية والدمغة لكل جرام إلى سعر الجرام الخام ثم اضرب الناتج في الوزن. استخدم الحاسبة المدمجة أعلى الصفحة لإدخال الوزن والعيار وقيمة المصنعية والحصول على الإجمالي فورًا.",
            },
          ]
        : [
            {
              question: "ما هي ضريبة القيمة المضافة على الذهب في الإمارات؟",
              answer:
                "تُعفى سبائك الذهب الاستثمارية عيار 24 (نقاء 99% فأكثر) من الضريبة بنسبة 0% في الإمارات، بينما تخضع المجوهرات والمشغولات الذهبية لضريبة قيمة مضافة 5%، مع إمكانية استرداد جزء منها للسياح وفق شروط برنامج استرداد الضريبة.",
            },
            {
              question: "لماذا يشتهر عيار 22 في الإمارات وسوق دبي للذهب؟",
              answer:
                "يجمع عيار 22 بين نسبة نقاء عالية (91.6% ذهب خالص) وصلابة مناسبة لصياغة المجوهرات، لذلك يُعد من أكثر الأعيرة مبيعًا في دبي وأبوظبي إلى جانب عيار 21 وسبائك عيار 24.",
            },
          ];

  const dynamicFaqs = [
    ...(data
      ? [
          {
            question: `كم سعر جرام الذهب عيار 21 اليوم في ${info.name}؟`,
            answer: `سجل سعر جرام الذهب عيار 21 اليوم ${fullGregorian} في ${info.name} نحو ${data.current.k21.toLocaleString(info.intlLocale)} ${info.symbol} (${data.currentUsd.k21} دولار)، بينما سجل عيار 24 نحو ${data.current.k24.toLocaleString(info.intlLocale)} ${info.symbol} وعيار 18 نحو ${data.current.k18.toLocaleString(info.intlLocale)} ${info.symbol} قبل المصنعية.`,
          },
          {
            question: `كم سعر الجنيه الذهب وسبيكة 10 جرام اليوم في ${info.name}؟`,
            answer: `بلغ سعر الجنيه الذهب (8 جرام عيار 21) اليوم في ${info.name} نحو ${data.pounds.p21.toLocaleString(info.intlLocale)} ${info.symbol}، وسجلت قيمة الذهب الخام في سبيكة 10 جرام عيار 24 نحو ${(data.bullion.find((b) => b.grams === 10)?.price ?? data.current.k24 * 10).toLocaleString(info.intlLocale)} ${info.symbol}.`,
          },
        ]
      : []),
    ...countrySpecificFaqs,
    ...staticFaqs,
  ];

  const related = [
    { title: "تحليل وتوقعات الذهب اليوم", icon: "📈", href: "/analysis" },
    { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
    { title: "حاسبة الزكاة", icon: "🕌", href: "/tools/zakat-calculator" },
    { title: "محول العملات", icon: "💱", href: "/tools/currency-converter" },
    ...VALID_COUNTRIES.filter((key) => key !== country).map((key) => ({
      title: `سعر الذهب في ${GOLD_COUNTRIES[key].name}`,
      icon: "📍",
      href: `/gold-price/${key}`,
    })),
  ];

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `سعر الذهب اليوم في ${info.name}`,
    description: `سعر جرام الذهب اليوم في ${info.name} بعيارات 24 و22 و21 و18 و14 مع أسعار السبائك والجنيه الذهب.`,
    url,
    inLanguage: "ar",
    dateModified: data?.updatedAt ?? new Date().toISOString(),
    speakable: speakableSchema(["h1", ".gold-summary"]),
    isPartOf: { "@type": "WebSite", name: "أدواتك", url: "https://adwatak.cloud" },
  };

  const karatRows = data
    ? [
        { label: "عيار 24", purity: "99.9%", local: data.current.k24, usd: data.currentUsd.k24 },
        { label: "عيار 22", purity: "91.6%", local: data.current.k22, usd: data.currentUsd.k22 },
        { label: "عيار 21", purity: "87.5%", local: data.current.k21, usd: data.currentUsd.k21 },
        { label: "عيار 18", purity: "75.0%", local: data.current.k18, usd: data.currentUsd.k18 },
        { label: "عيار 14", purity: "58.3%", local: data.current.k14, usd: data.currentUsd.k14 },
        { label: "عيار 12", purity: "50.0%", local: data.current.k12, usd: data.currentUsd.k12 },
      ]
    : [];

  const trendLabel =
    !data
      ? ""
      : Math.abs(data.changePercent) < 0.05
        ? "مستقر"
        : data.changePercent > 0
          ? "مرتفع"
          : "منخفض";

  return (
    <div className="mx-auto max-w-5xl">
      <StructuredData data={webPageSchema} />
      <StructuredData data={faqSchema(dynamicFaqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: "الرئيسية", url: "https://adwatak.cloud" },
          { name: "سعر الذهب اليوم", url: "https://adwatak.cloud/gold-price" },
          { name: `سعر الذهب في ${info.name}`, url },
        ])}
      />

      <Breadcrumb
        lang="ar"
        category="سعر الذهب اليوم"
        categorySlug="daily"
        categoryHref="/gold-price"
        toolName={`سعر الذهب اليوم في ${info.name}`}
      />

      <header className="mb-6 text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          سعر الذهب المباشر · {info.name}
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          سعر الذهب اليوم في {info.name}
        </h1>
        <p className="mt-2 text-sm text-[#5E6B66]">
          {fullGregorian} · {hijri.longLabel}
        </p>
      </header>

      {!data ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm font-bold text-amber-900">
          تعذّر تحديث بيانات السوق الآن. جرّب تحديث الصفحة بعد قليل، ولا تعتمد على
          رقم قديم كسعر اليوم.
        </div>
      ) : (
        <>
          {/* البطاقة الرئيسية للسعر */}
          <section className="overflow-hidden rounded-3xl border border-[#C89B3C]/25 bg-gradient-to-br from-[#0B3B2E] via-[#0A3328] to-[#061E17] p-6 text-white shadow-[0_24px_70px_-40px_rgba(11,59,46,0.9)] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#E9CB84]">
                  سعر جرام الذهب عيار 21 اليوم
                </p>
                <p className="mt-1 text-4xl font-black tabular-nums text-[#F8F2E6] sm:text-5xl">
                  {data.current.k21.toLocaleString(info.intlLocale)}{" "}
                  <span className="text-lg font-bold text-[#E9CB84]">{info.symbol}</span>
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-white/55">
                  سعر خام قبل المصنعية والضريبة وهامش التاجر
                </p>
                <p
                  className={`mt-2 text-sm font-bold ${
                    data.changePercent >= 0 ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {data.changePercent >= 0 ? "▲" : "▼"}{" "}
                  {Math.abs(data.changePercent).toFixed(2)}% عن آخر إغلاق
                  <span className="ms-2 font-medium text-white/70">
                    ({data.change21 >= 0 ? "+" : ""}
                    {data.change21.toFixed(2)} {info.symbol})
                  </span>
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs leading-6 text-white/85">
                <p>
                  آخر تحديث:{" "}
                  <span className="font-bold text-[#F8F2E6]">
                    {formatUpdated(data.updatedAt, info.timezone, info.intlLocale)}
                  </span>
                </p>
                <p>
                  الأونصة عالميًا:{" "}
                  <span className="font-bold text-[#F8F2E6]">
                    ${data.usdPerOz.toLocaleString("en-US")}
                  </span>
                </p>
                <p>
                  الأونصة محليًا:{" "}
                  {data.current.ounce.toLocaleString(info.intlLocale)} {info.symbol}
                </p>
                <p className="text-white/70">
                  سعر الصرف: 1$ = {data.fxRate} {info.symbol}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-[#E9CB84]">
                  السعر = الأونصة العالمية × سعر الصرف × نقاء العيار، قبل
                  المصنعية والضريبة.
                </p>
                {country === "egypt" && (
                  <p className="mt-1 text-[11px] leading-5 text-[#E9CB84]">
                    قد يختلف سعر الصاغة بسبب سعر الصرف المحلي والمصنعية والدمغة.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "عيار 24", value: data.current.k24 },
                { label: "عيار 22", value: data.current.k22 },
                { label: "عيار 18", value: data.current.k18 },
                { label: "الجنيه الذهب (21)", value: data.pounds.p21 },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] p-3.5"
                >
                  <p className="text-[10px] text-white/65">{item.label}</p>
                  <p className="mt-1 text-base font-extrabold tabular-nums text-[#F8F2E6]">
                    {item.value.toLocaleString(info.intlLocale)}{" "}
                    <span className="text-[10px] font-medium text-[#E9CB84]">{info.symbol}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ملخص السوق اليومي التلقائي (مخصص للـ Featured Snippets و AI Overviews) */}
          <section className="gold-summary mt-5 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-4 text-sm leading-7 text-[#083B2E] sm:p-5">
            <strong>هل الذهب مرتفع أم منخفض اليوم في {info.name}؟</strong>{" "}
            الذهب <strong>{trendLabel}</strong> اليوم {fullGregorian} عند{" "}
            <strong className="tabular-nums">
              {data.current.k21.toLocaleString(info.intlLocale)} {info.symbol}
            </strong>{" "}
            لجرام عيار 21 و
            <strong className="tabular-nums">
              {data.current.k24.toLocaleString(info.intlLocale)} {info.symbol}
            </strong>{" "}
            لعيار 24، بتغير يومي{" "}
            <strong className="tabular-nums">
              {data.changePercent >= 0 ? "+" : ""}
              {data.changePercent.toFixed(2)}%
            </strong>
            {data.weekChangePercent !== null && (
              <>
                {" "}
                وتغير أسبوعي{" "}
                <strong className="tabular-nums">
                  {data.weekChangePercent >= 0 ? "+" : ""}
                  {data.weekChangePercent.toFixed(2)}%
                </strong>
              </>
            )}
            . الأسعار تمثل قيمة المعدن الخام قبل المصنعية والضريبة.
          </section>

          {/* توضيح الفرق بين سعر الخام وسعر السوق المحلي */}
          <section className="mt-5 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
            <h2 className="text-xl font-black text-[#083B2E]">
              لماذا يختلف سعر الموقع عن سعر السوق المحلي؟
            </h2>
            <p className="mt-2 text-sm leading-8 text-[#5E6B66]">
              السعر المعروض هنا هو سعر الذهب الخام محسوبًا من سعر الأونصة
              العالمي وسعر الصرف ونقاء العيار، وليس سعر البيع النهائي في محلات
              الصاغة. الفرق مع السوق المحلي طبيعي ويرجع إلى:
            </p>
            <ul className="mt-3 list-disc space-y-2 pe-6 text-sm leading-7 text-[#3A3129]">
              <li>
                <strong>المصنعية:</strong> أجرة الصاغة على التشكيل والتصنيع
                تُضاف لكل جرام أو لكل قطعة، وتختلف حسب التصميم والعلامة التجارية.
              </li>
              <li>
                <strong>الضريبة والدمغة:</strong>{" "}
                {info.jewelryVatRate > 0
                  ? `تضاف ضريبة قيمة مضافة ${Math.round(info.jewelryVatRate * 100)}% على المشغولات في ${info.name}، بينما تُعفى السبائك الاستثمارية عيار 24 غالبًا.`
                  : "في مصر تختلف المعاملة الضريبية حسب نوع القطعة، وتُضاف الدمغة والمصنعية إلى سعر الجرام."}
              </li>
              <li>
                <strong>هامش التاجر وفرق البيع والشراء:</strong> سعر الشراء من
                المحل أقل عادة من سعر البيع، كما يضيف التاجر هامش ربح ورسوم
                تشغيل.
              </li>
              <li>
                <strong>سعر الصرف:</strong>{" "}
                {country === "egypt"
                  ? "قد يختلف سعر الصرف المستخدم في السوق المحلي عن السعر المرجعي المستخدم في الحساب، وهو أحد أسباب الفرق في مصر."
                  : "سعر الصرف في السعودية والإمارات شبه ثابت، لذلك يكون الفرق عادةً في المصنعية والضريبة وهامش التاجر."}
              </li>
              <li>
                <strong>توقيت التحديث:</strong> يتحدث سعر الأونصة تلقائيًا كل
                15 دقيقة تقريبًا، وقد يتغير سعر المحل خلال اليوم قبل أو بعد هذا
                التحديث.
              </li>
            </ul>
            <p className="mt-3 text-xs leading-6 text-[#5E6B66]">
              لحساب سعر تقريبي للمشغولات، استخدم{" "}
              <a
                href="#quick-calc-heading"
                className="font-bold text-[#0C5A46] underline underline-offset-4"
              >
                الحاسبة المدمجة
              </a>{" "}
              وأدخل المصنعية والضريبة المناسبة لنوع القطعة.
            </p>
          </section>

          {/* جدول العيارات الكامل (بالعملة المحلية والدولار) */}
          <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
            <h2 className="text-xl font-black text-[#083B2E]">
              جدول أسعار جرام الذهب اليوم في {info.name} بجميع العيارات
            </h2>
            <p className="mt-1 text-xs text-[#5E6B66]">
              سعر الجرام الخام بـ {info.currency} والدولار الأمريكي بدون مصنعية
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#EDE4D3] text-right text-[11px] text-[#6B5B45] sm:text-xs">
                    <th className="py-2 font-bold sm:py-2.5">العيار</th>
                    <th className="py-2 font-bold sm:py-2.5">نسبة النقاء</th>
                    <th className="py-2 font-bold sm:py-2.5">السعر ({info.symbol})</th>
                    <th className="hidden py-2.5 font-bold sm:table-cell">
                      السعر بالدولار ($)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {karatRows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-b border-[#F3EDE1] last:border-0"
                    >
                      <td className="py-2 font-bold text-[#083B2E] sm:py-2.5">
                        {row.label}
                      </td>
                      <td className="py-2 text-[11px] text-[#5E6B66] sm:py-2.5 sm:text-xs">
                        {row.purity}
                      </td>
                      <td className="py-2 font-extrabold tabular-nums text-[#083B2E] sm:py-2.5">
                        {row.local.toLocaleString(info.intlLocale)} {info.symbol}
                        <span className="mt-0.5 block text-[10px] font-semibold text-[#5E6B66] sm:hidden">
                          ${row.usd.toLocaleString("en-US")}
                        </span>
                      </td>
                      <td className="hidden py-2.5 font-semibold tabular-nums text-[#5E6B66] sm:table-cell">
                        ${row.usd.toLocaleString("en-US")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* الحاسبة المدمجة */}
          <GoldQuickCalculator
            countryKey={country}
            prices={{
              k24: data.current.k24,
              k22: data.current.k22,
              k21: data.current.k21,
              k18: data.current.k18,
              k14: data.current.k14,
            }}
            symbol={info.symbol}
            locale={info.intlLocale}
            countryName={info.name}
            jewelryVatRate={info.jewelryVatRate}
          />

          {/* جدول السبائك الذهبية والجنيه الذهب */}
          <section className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="min-w-0 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6 lg:col-span-2">
              <h2 className="text-xl font-black text-[#083B2E]">
                أسعار سبائك الذهب اليوم في {info.name} (عيار 24)
              </h2>
              <p className="mt-1 text-xs text-[#5E6B66]">
                قيمة الذهب الخالص (نقاء 999.9) قبل مصنعية السبائك
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#EDE4D3] text-right text-[11px] text-[#6B5B45] sm:text-xs">
                      <th className="py-2 font-bold">وزن السبيكة</th>
                      <th className="py-2 font-bold">السعر ({info.symbol})</th>
                      <th className="hidden py-2 font-bold sm:table-cell">
                        بالدولار ($)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.bullion.map((item) => (
                      <tr
                        key={item.label}
                        className="border-b border-[#F3EDE1] last:border-0"
                      >
                        <td className="py-2.5 font-bold text-[#083B2E]">{item.label}</td>
                        <td className="py-2.5 font-extrabold tabular-nums text-[#083B2E]">
                          {item.price.toLocaleString(info.intlLocale)} {info.symbol}
                          <span className="mt-0.5 block text-[10px] font-semibold text-[#5E6B66] sm:hidden">
                            ${item.usd.toLocaleString("en-US")}
                          </span>
                        </td>
                        <td className="hidden py-2.5 text-xs font-semibold tabular-nums text-[#5E6B66] sm:table-cell">
                          ${item.usd.toLocaleString("en-US")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-4">
              <div className="rounded-2xl border border-[#E3D8C0] bg-white p-5">
                <h2 className="text-lg font-black text-[#083B2E]">
                  سعر الجنيه الذهب اليوم
                </h2>
                <p className="mt-1 text-xs text-[#5E6B66]">الوزن القياسي 8 جرامات</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-[#F3EDE1] pb-2">
                    <dt className="font-semibold text-[#5E6B66]">جنيه عيار 21 (8ج)</dt>
                    <dd className="font-extrabold tabular-nums text-[#083B2E]">
                      {data.pounds.p21.toLocaleString(info.intlLocale)} {info.symbol}
                    </dd>
                  </div>
                  {country === "egypt" && (
                    <>
                      <div className="flex items-center justify-between border-b border-[#F3EDE1] pb-2">
                        <dt className="font-semibold text-[#5E6B66]">نصف جنيه عيار 21 (4ج)</dt>
                        <dd className="font-extrabold tabular-nums text-[#083B2E]">
                          {data.pounds.half21.toLocaleString(info.intlLocale)} {info.symbol}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between border-b border-[#F3EDE1] pb-2">
                        <dt className="font-semibold text-[#5E6B66]">ربع جنيه عيار 21 (2ج)</dt>
                        <dd className="font-extrabold tabular-nums text-[#083B2E]">
                          {data.pounds.quarter21.toLocaleString(info.intlLocale)} {info.symbol}
                        </dd>
                      </div>
                    </>
                  )}
                  <div className="flex items-center justify-between border-b border-[#F3EDE1] pb-2">
                    <dt className="font-semibold text-[#5E6B66]">جنيه عيار 22 (8ج)</dt>
                    <dd className="font-extrabold tabular-nums text-[#083B2E]">
                      {data.pounds.p22.toLocaleString(info.intlLocale)} {info.symbol}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="font-semibold text-[#5E6B66]">جنيه عيار 24 (8ج)</dt>
                    <dd className="font-extrabold tabular-nums text-[#083B2E]">
                      {data.pounds.p24.toLocaleString(info.intlLocale)} {info.symbol}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5">
                <p className="text-xs font-black text-[#8A5A12]">نصاب الزكاة اليوم</p>
                <p className="mt-1 text-2xl font-black tabular-nums text-[#083B2E]">
                  {data.zakatNisab.toLocaleString(info.intlLocale)}{" "}
                  <span className="text-sm font-bold text-[#8A5A12]">{info.symbol}</span>
                </p>
                <p className="mt-1.5 text-xs leading-6 text-[#5E6B66]">
                  يعادل قيمة 85 جرامًا من الذهب الخالص (عيار 24) بسعر اليوم. إذا
                  بلغ مالك هذا النصاب وحال عليه الحول تجب الزكاة بنسبة 2.5%.
                </p>
                <Link
                  href="/tools/zakat-calculator"
                  className="mt-3 inline-block text-xs font-bold text-[#0C5A46] underline underline-offset-4"
                >
                  احسب زكاتك الآن ←
                </Link>
              </div>
            </div>
          </section>

          {/* الرسم البياني */}
          <div className="mt-6">
            <DailyGoldChart
              history={data.history}
              symbol={info.symbol}
              locale={info.intlLocale}
            />
            {country === "egypt" && (
              <p className="mt-2 px-1 text-[10px] leading-5 text-[#6B5B45]">
                ملاحظة: سجل الحركة مبني على سعر الجرام بالريال السعودي، ويُحوّل
                إلى الجنيه بسعر صرف اليوم؛ قد يختلف عن سعر الصرف في التاريخ
                نفسه.
              </p>
            )}
          </div>

          {/* الجدول التاريخي 7 / 30 يومًا */}
          <HistoryTable
            rows={data.last30}
            symbol={info.symbol}
            locale={info.intlLocale}
            countryName={info.name}
          />

          {/* محتوى محلي موثوق (E-E-A-T) مخصص لكل دولة */}
          <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
            <h2 className="text-xl font-black text-[#083B2E]">
              {marketGuide.heading}
            </h2>
            <div className="mt-3 grid gap-4 text-sm leading-7 text-[#5E6B66] sm:grid-cols-3">
              {marketGuide.cards.map((card) => (
                <div key={card.title}>
                  <h3 className="font-extrabold text-[#083B2E]">{card.title}</h3>
                  <p className="mt-1 text-xs leading-6">{card.body}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <FAQSection faqs={dynamicFaqs} lang="ar" />
      <RelatedTools tools={related} lang="ar" />
    </div>
  );
}
