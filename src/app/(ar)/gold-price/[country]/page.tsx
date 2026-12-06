import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import DailyGoldChart from "@/app/components/DailyGoldChart";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, { breadcrumbSchema, faqSchema } from "@/app/components/StructuredData";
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

function tzFor(country: GoldCountryKey): string {
  return country === "egypt"
    ? "Africa/Cairo"
    : country === "uae"
      ? "Asia/Dubai"
      : "Asia/Riyadh";
}

function formatDate(date: { y: number; m: number; d: number }): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.y, date.m - 1, date.d)));
}

function formatUpdated(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

export function generateStaticParams() {
  return VALID_COUNTRIES.map((country) => ({ country }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { country } = await params;
  if (!isCountry(country)) return {};
  const info = GOLD_COUNTRIES[country];
  const data = await getGoldDaily(country);
  const title = `سعر الذهب اليوم في ${info.name} — عيار 21 و24 | أدواتك`;
  const description = data
    ? `سعر جرام الذهب اليوم في ${info.name}: عيار 21 بـ ${data.current.k21} ${info.symbol} وعيار 24 بـ ${data.current.k24} ${info.symbol}، مع حركة آخر 30 يومًا وجدول آخر 7 أيام.`
    : `سعر الذهب اليوم في ${info.name} بعيارات 21 و24 و22 و18، مع حركة السعر وجدول آخر 7 أيام.`;
  const url = `https://adwatak.cloud/gold-price/${country}`;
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
    question: "كيف يتم حساب سعر الذهب اليوم؟",
    answer:
      "نحوّل سعر الأونصة العالمي بالدولار إلى سعر الجرام، ثم نضربه في سعر صرف العملة المحلية وفي نسبة نقاء العيار. عيار 21 مثلًا = سعر الجرام 24 × 0.875.",
  },
  {
    question: "هل السعر المعروض يشمل المصنعية والضريبة؟",
    answer:
      "لا. السعر استرشادي لقيمة المعدن فقط، ولا يشمل مصنعية الصاغة أو ضريبة المشغولات أو هامش التاجر عند الشراء.",
  },
  {
    question: "ما الفرق بين عيار 21 وعيار 24؟",
    answer:
      "عيار 24 هو ذهب خالص بنسبة 99.9%، وعيار 21 يحتوي على 87.5% ذهب مع معادن أخرى لزيادة الصلابة. لذلك سعر جرام 21 أقل من 24 بنفس النسبة تقريبًا.",
  },
  {
    question: "متى يتم تحديث السعر؟",
    answer:
      "نحدّث بيانات السوق دوريًا خلال ساعات العمل، ويظهر وقت آخر تحديث أعلى الصفحة. عند تعطل المصدر نعرض آخر قيمة مع وقتها الحقيقي ولا نقدّمها كسعر اليوم.",
  },
  {
    question: "كيف أحسب زكاة الذهب؟",
    answer:
      "إذا بلغ الذهب النصاب (85 جرامًا من الذهب الخالص) وحال عليه الحول، تجب الزكاة بنسبة 2.5%. استخدم حاسبة الزكاة لإدخال الوزن والعيار وسعر اليوم.",
  },
];

export default async function GoldCountryPage({ params }: PageProps) {
  const { country } = await params;
  if (!isCountry(country)) notFound();
  const info = GOLD_COUNTRIES[country];
  const data = await getGoldDaily(country);
  const hijri = getHijriToday();
  const url = `https://adwatak.cloud/gold-price/${country}`;
  const tz = tzFor(country);

  const related = [
    {
      title: "حاسبة الذهب",
      icon: "🥇",
      href: "/tools/gold-calculator",
    },
    {
      title: "حاسبة الزكاة",
      icon: "🕌",
      href: "/tools/zakat-calculator",
    },
    {
      title: "محول العملات",
      icon: "💱",
      href: "/tools/currency-converter",
    },
    ...VALID_COUNTRIES.filter((key) => key !== country).map((key) => ({
      title: `سعر الذهب في ${GOLD_COUNTRIES[key].name}`,
      icon: "📍",
      href: `/gold-price/${key}`,
    })),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `سعر الذهب اليوم في ${info.name}`,
    description: `سعر جرام الذهب اليوم في ${info.name} بعيارات 21 و24 و22 و18.`,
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
          سعر الذهب · {info.name}
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          سعر الذهب اليوم في {info.name}
        </h1>
        <p className="mt-2 text-sm text-[#5E6B66]">
          {formatDate(hijri.gregorian)} · {hijri.longLabel}
        </p>
      </header>

      {!data ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-center text-sm font-bold text-amber-900">
          تعذّر تحديث بيانات السوق الآن. جرّب تحديث الصفحة بعد قليل، ولا تعتمد على
          رقم قديم كسعر اليوم.
        </div>
      ) : (
        <>
          <section className="overflow-hidden rounded-3xl border border-[#C89B3C]/25 bg-gradient-to-br from-[#0B3B2E] via-[#0A3328] to-[#061E17] p-6 text-white shadow-[0_24px_70px_-40px_rgba(11,59,46,0.9)] sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#E9CB84]">
                  عيار 21 / جرام
                </p>
                <p className="mt-1 text-4xl font-black tabular-nums text-[#F8F2E6] sm:text-5xl">
                  {data.current.k21.toLocaleString("ar-EG-u-nu-latn")}{" "}
                  <span className="text-lg font-bold text-[#E9CB84]">{info.symbol}</span>
                </p>
                <p className={`mt-2 text-sm font-bold ${data.changePercent >= 0 ? "text-emerald-300" : "text-rose-300"}`}>
                  {data.changePercent >= 0 ? "▲" : "▼"}{" "}
                  {Math.abs(data.changePercent).toFixed(2)}% عن آخر إغلاق
                  <span className="ms-2 font-medium text-white/65">
                    ({data.change24 >= 0 ? "+" : ""}
                    {data.change24.toFixed(2)} {info.symbol})
                  </span>
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs leading-6 text-white/80">
                <p>
                  آخر تحديث:{" "}
                  <span className="font-bold text-[#F8F2E6]">
                    {formatUpdated(data.updatedAt, tz)}
                  </span>
                </p>
                <p>السوق: {info.currency}</p>
                <p>الأونصة: {data.current.ounce.toLocaleString("ar-EG-u-nu-latn")} {info.symbol}</p>
                <p className="text-white/70">الطريقة: أونصة ÷ 31.1035 × سعر الصرف</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "عيار 24", value: data.current.k24 },
                { label: "عيار 22", value: data.current.k22 },
                { label: "عيار 18", value: data.current.k18 },
                { label: "كيلو 24", value: data.current.kg24 },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-3.5">
                  <p className="text-[10px] text-white/65">{item.label}</p>
                  <p className="mt-1 text-base font-extrabold tabular-nums text-[#F8F2E6]">
                    {item.value.toLocaleString("ar-EG-u-nu-latn")}{" "}
                    <span className="text-[10px] font-medium text-[#E9CB84]">{info.symbol}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-6">
            <DailyGoldChart history={data.history} symbol={info.symbol} />
            {country === "egypt" && (
              <p className="mt-2 px-1 text-[10px] leading-5 text-[#6B5B45]">
                ملاحظة: سجل الحركة مبني على سعر الجرام بالريال السعودي، ويُحوّل
                إلى الجنيه بسعر صرف اليوم؛ قد يختلف عن سعر الصرف في التاريخ
                نفسه.
              </p>
            )}
          </div>

          <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-black text-[#083B2E]">آخر 7 أيام</h2>
                <p className="mt-1 text-xs text-[#5E6B66]">
                  سعر جرام عيار 21 بالعملة المحلية
                </p>
              </div>
              <Link href="/gold-price" className="text-xs font-bold text-[#0C5A46] underline underline-offset-4">
                كل الدول
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#EDE4D3] text-right text-xs text-[#6B5B45]">
                    <th className="py-2 font-bold">التاريخ</th>
                    <th className="py-2 font-bold">عيار 21</th>
                    <th className="py-2 font-bold">عيار 24</th>
                    <th className="py-2 font-bold">التغير</th>
                  </tr>
                </thead>
                <tbody>
                  {data.last7.map((point, index) => {
                    const previous = data.last7[index - 1];
                    const change = previous
                      ? ((point.price21 - previous.price21) / previous.price21) * 100
                      : 0;
                    return (
                      <tr key={point.date} className="border-b border-[#F3EDE1] last:border-0">
                        <td className="py-2.5 text-xs font-semibold text-[#5E6B66]">{point.date}</td>
                        <td className="py-2.5 font-bold tabular-nums text-[#083B2E]">{point.price21.toLocaleString("ar-EG-u-nu-latn")}</td>
                        <td className="py-2.5 font-bold tabular-nums text-[#083B2E]">{point.price24.toLocaleString("ar-EG-u-nu-latn")}</td>
                        <td className={`py-2.5 text-xs font-bold tabular-nums ${change >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
                          {previous ? `${change >= 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(1)}%` : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link href="/tools/gold-calculator" className="rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 transition hover:border-[#C89B3C]">
              <p className="text-xs font-black text-[#8A5A12]">أداة مرتبطة</p>
              <h2 className="mt-1 text-lg font-black text-[#083B2E]">احسب قيمة ذهبك</h2>
              <p className="mt-1 text-xs leading-6 text-[#5E6B66]">أدخل الوزن والعيار لتحصل على القيمة بسعر اليوم.</p>
            </Link>
            <Link href="/tools/zakat-calculator" className="rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 transition hover:border-[#C89B3C]">
              <p className="text-xs font-black text-[#8A5A12]">أداة مرتبطة</p>
              <h2 className="mt-1 text-lg font-black text-[#083B2E]">احسب زكاة الذهب</h2>
              <p className="mt-1 text-xs leading-6 text-[#5E6B66]">تحقق من النصاب واحسب 2.5% بسعر الذهب الحالي.</p>
            </Link>
          </section>
        </>
      )}

      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={related} lang="ar" />
    </div>
  );
}
