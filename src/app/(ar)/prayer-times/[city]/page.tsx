import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import FAQSection from "@/app/components/FAQSection";
import PrayerCountdown from "@/app/components/PrayerCountdown";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, { breadcrumbSchema, faqSchema } from "@/app/components/StructuredData";
import {
  PRAYER_CITIES,
  getPrayerData,
  type PrayerCityKey,
} from "@/lib/daily-data";

type PageProps = { params: Promise<{ city: string }> };

export const revalidate = 900;

const CITY_KEYS = Object.keys(PRAYER_CITIES) as PrayerCityKey[];

function isCity(value: string): value is PrayerCityKey {
  return CITY_KEYS.includes(value as PrayerCityKey);
}

function formatGregorian(value: string): string {
  const [d, m, y] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function formatUpdated(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

export function generateStaticParams() {
  return CITY_KEYS.map((city) => ({ city }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  if (!isCity(city)) return {};
  const info = PRAYER_CITIES[city];
  const data = await getPrayerData(city);
  const title = `مواقيت الصلاة اليوم في ${info.name} — الفجر والظهر والعصر | أدواتك`;
  const description = data
    ? `مواقيت الصلاة اليوم في ${info.name} بطريقة ${info.methodName}: الفجر ${data.today.timings[0].time}، الظهر ${data.today.timings[2].time}، العصر ${data.today.timings[3].time}، المغرب ${data.today.timings[4].time}، العشاء ${data.today.timings[5].time}.`
    : `مواقيت الصلاة اليوم في ${info.name} مع جدول الشهر واتجاه القبلة.`;
  const url = `https://adwatak.cloud/prayer-times/${city}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: "أدواتك",
      title,
      description,
      url,
      images: [{ url: "https://adwatak.cloud/og-ar.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["https://adwatak.cloud/og-ar.png"] },
  };
}

const faqs = [
  {
    question: "كيف يتم حساب مواقيت الصلاة؟",
    answer:
      "تُحسب المواقيت من إحداثيات المدينة وتاريخ اليوم وزوايا الشمس، ثم تُعرض بتوقيت المدينة المحلي. تختلف الدقائق قليلًا حسب طريقة الحساب المعتمدة، وهذه الصفحة تعرض اسم الطريقة المستخدمة.",
  },
  {
    question: "لماذا تختلف المواقيت بين التطبيقات؟",
    answer:
      "الاختلاف يأتي غالبًا من طريقة حساب الفجر والعشاء (الزوايا) أو من اعتماد الرؤية بدل الحساب. الفروق عادة دقائق قليلة، والصفحة توضح الطريقة المستخدمة لكل مدينة.",
  },
  {
    question: "هل مواقيت اليوم تتحدث تلقائيًا؟",
    answer:
      "نعم، تُبنى مواقيت اليوم من جدول الشهر المحفوظ، ويُحدّث الجدول دوريًا. عند فتح الصفحة ترى مواقيت اليوم الحالي وليس تاريخًا قديمًا.",
  },
  {
    question: "كيف أعرف اتجاه القبلة من مدينتي؟",
    answer:
      "تعرض الصفحة زاوية القبلة بالدرجات من الشمال. استخدم أداة اتجاه القبلة بالكاميرا أو البوصلة لتحويل الزاوية إلى اتجاه عملي على الهاتف.",
  },
  {
    question: "هل الصفحة تصلح لرمضان والإمساكية؟",
    answer:
      "نعم، يعرض الجدول الشهري مواقيت الفجر والمغرب التي يُبنى عليها الإمساك والإفطار. راجع إعلان الجهة الشرعية في بلدك عند اختلاف الرؤية.",
  },
];

export default async function PrayerCityPage({ params }: PageProps) {
  const { city } = await params;
  if (!isCity(city)) notFound();
  const info = PRAYER_CITIES[city];
  const data = await getPrayerData(city);
  const url = `https://adwatak.cloud/prayer-times/${city}`;

  const related = [
    { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
    { title: "اتجاه القبلة بالكاميرا", icon: "📸", href: "/tools/qibla-camera" },
    { title: "التاريخ الهجري اليوم", icon: "🌙", href: "/hijri-date/today" },
    { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter" },
    ...CITY_KEYS.filter((key) => key !== city).map((key) => ({
      title: `مواقيت الصلاة في ${PRAYER_CITIES[key].name}`,
      icon: "🕌",
      href: `/prayer-times/${key}`,
    })),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `مواقيت الصلاة اليوم في ${info.name}`,
    description: `مواقيت الصلاة اليوم في ${info.name} بطريقة ${info.methodName}.`,
    url,
    inLanguage: "ar",
    dateModified: data?.updatedAt ?? new Date().toISOString(),
    isPartOf: { "@type": "WebSite", name: "أدواتك", url: "https://adwatak.cloud" },
  };

  return (
    <div className="mx-auto max-w-5xl">
      <StructuredData data={schema} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: "الرئيسية", url: "https://adwatak.cloud" },
          { name: "مواقيت الصلاة", url: "https://adwatak.cloud/prayer-times" },
          { name: `مواقيت الصلاة في ${info.name}`, url },
        ])}
      />
      <Breadcrumb
        lang="ar"
        category="مواقيت الصلاة"
        categorySlug="islamic"
        categoryHref="/prayer-times"
        toolName={`مواقيت الصلاة في ${info.name}`}
      />

      <header className="mb-6 text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          مواقيت الصلاة · {info.country}
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          مواقيت الصلاة اليوم في {info.name}
        </h1>
        <p className="mt-2 text-sm text-[#5E6B66]">
          {data ? formatGregorian(data.today.gregorianDate) : "تحديث دوري"}
        </p>
        {data && (
          <p className="mt-1 text-[11px] font-semibold text-[#6B5B45]">
            آخر تحديث: {formatUpdated(data.updatedAt, info.timezone)} · طريقة الحساب:{" "}
            {info.methodName}
          </p>
        )}
      </header>

      {!data ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm font-bold text-amber-900">
          تعذّر تحميل مواقيت الصلاة الآن. جرّب تحديث الصفحة بعد قليل.
        </div>
      ) : (
        <>
          <PrayerCountdown
            timings={data.today.timings}
            timeZone={info.timezone}
          />

          <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {data.today.timings.map((timing) => (
              <div
                key={timing.key}
                className={`rounded-2xl border p-4 text-center ${
                  timing.key === "Sunrise"
                    ? "border-[#E3D8C0] bg-[#FBF7EE]"
                    : "border-[#0C5A46]/15 bg-white"
                }`}
              >
                <p className="text-xs font-bold text-[#5E6B66]">{timing.label}</p>
                <p className="mt-1 text-2xl font-black tabular-nums text-[#083B2E]">
                  {timing.time}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-black text-[#083B2E]">
                  جدول مواقيت الشهر
                </h2>
                <p className="mt-1 text-xs text-[#5E6B66]">
                  {info.name} · {data.today.hijriMonth} {data.today.hijriYear} هـ
                </p>
              </div>
              <Link href="/prayer-times" className="text-xs font-bold text-[#0C5A46] underline underline-offset-4">
                كل المدن
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#EDE4D3] text-right text-[#6B5B45]">
                    <th className="py-2 font-bold">م</th>
                    <th className="py-2 font-bold">التاريخ</th>
                    <th className="py-2 font-bold">هجري</th>
                    {data.today.timings.map((timing) => (
                      <th key={timing.key} className="py-2 font-bold">
                        {timing.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.monthDays.map((day) => {
                    const isToday = day.gregorianDate === data.today.gregorianDate;
                    const [d, m] = day.gregorianDate.split("-");
                    return (
                      <tr
                        key={day.gregorianDate}
                        className={`border-b border-[#F3EDE1] last:border-0 ${
                          isToday ? "bg-[#FBF7EE] font-bold" : ""
                        }`}
                      >
                        <td className="py-2 text-[#6B5B45]">{d}</td>
                        <td className="py-2 text-[#5E6B66]">{d}/{m}</td>
                        <td className="py-2 text-[#6B5B45]">{day.hijriDate.slice(0, 5)}</td>
                        {day.timings.map((timing) => (
                          <td key={timing.key} className="py-2 tabular-nums text-[#083B2E]">
                            {timing.time}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 sm:flex-row">
            <div>
              <p className="text-xs font-black text-[#8A5A12]">اتجاه القبلة</p>
              <p className="mt-1 text-2xl font-black text-[#083B2E]">
                {data.qibla}° من الشمال
              </p>
              <p className="mt-1 text-xs text-[#5E6B66]">
                من {info.name} إلى الكعبة المشرفة
              </p>
            </div>
            <Link
              href="/tools/qibla-camera"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0C5A46] px-5 text-sm font-black text-white"
            >
              جرّب اتجاه القبلة بالكاميرا
            </Link>
          </section>
        </>
      )}

      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={related} lang="ar" />
    </div>
  );
}
