import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, { breadcrumbSchema } from "@/app/components/StructuredData";
import {
  GOLD_COUNTRIES,
  getGoldDaily,
  type GoldCountryKey,
} from "@/lib/daily-data";
import { EGYPT_GOLD_FX_PREMIUM } from "@/lib/gold-fx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: { absolute: "سعر الذهب اليوم — السعودية ومصر والإمارات | أدواتك" },
  description:
    "سعر جرام الذهب اليوم بعيارات 21 و24 و22 و18 في السعودية ومصر والإمارات، مع حركة آخر 30 يومًا وجدول آخر 7 أيام وروابط حاسبات الذهب والزكاة.",
  alternates: { canonical: "https://adwatak.cloud/gold-price" },
};

const countries = Object.values(GOLD_COUNTRIES);

function tzFor(country: GoldCountryKey): string {
  return country === "egypt"
    ? "Africa/Cairo"
    : country === "uae"
      ? "Asia/Dubai"
      : "Asia/Riyadh";
}

function formatUpdated(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

function formatNumber(value: number): string {
  return value.toLocaleString("ar-EG-u-nu-latn");
}

export default async function GoldHubPage() {
  const rows = await Promise.all(
    countries.map(async (country) => ({
      country,
      data: await getGoldDaily(country.key),
    }))
  );
  const latest = rows
    .map((row) => row.data?.updatedAt)
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "سعر الذهب اليوم في السعودية ومصر والإمارات",
    description:
      "سعر جرام الذهب اليوم بعيارات 21 و24 و22 و18 في السعودية ومصر والإمارات.",
    url: "https://adwatak.cloud/gold-price",
    inLanguage: "ar",
    dateModified: latest ?? new Date().toISOString(),
    isPartOf: {
      "@type": "WebSite",
      name: "أدواتك",
      url: "https://adwatak.cloud",
    },
  };

  return (
    <div className="mx-auto max-w-5xl">
      <StructuredData data={schema} />
      <StructuredData
        data={breadcrumbSchema([
          { name: "الرئيسية", url: "https://adwatak.cloud" },
          { name: "سعر الذهب اليوم", url: "https://adwatak.cloud/gold-price" },
        ])}
      />
      <Breadcrumb
        lang="ar"
        category="الصفحات اليومية"
        categorySlug="daily"
        toolName="سعر الذهب اليوم"
      />
      <header className="mb-6 text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          أسعار يومية
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          سعر الذهب اليوم في السعودية ومصر والإمارات
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#5E6B66]">
          صفحات يومية تعرض سعر الجرام بعيارات 21 و24 و22 و18، مع التغير عن آخر
          إغلاق وحركة آخر 30 يومًا. الأسعار استرشادية لقيمة المعدن ولا تشمل
          المصنعية. في مصر تُحسب على دولار الصاغة التقديري (سعر البنك +{" "}
          {EGYPT_GOLD_FX_PREMIUM} ج.م)، مع إظهار السعر العالمي العادل بجانبه.
        </p>
        {latest && (
          <p className="mt-2 text-[11px] font-semibold text-[#6B5B45]">
            آخر تحديث: {formatUpdated(latest, "Asia/Riyadh")} بتوقيت الرياض
          </p>
        )}
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        {rows.map(({ country, data }) => (
          <Link
            key={country.key}
            href={`/gold-price/${country.key}`}
            className="group rounded-3xl border border-[#E3D8C0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C89B3C] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl">🥇</span>
              <span className="rounded-full bg-[#FBF7EE] px-2.5 py-1 text-[10px] font-bold text-[#8A5A12]">
                {country.currency}
              </span>
            </div>
            <h2 className="mt-3 text-lg font-black text-[#083B2E] group-hover:text-[#0C5A46]">
              سعر الذهب في {country.name}
            </h2>
            {data ? (
              <>
                <p className="mt-2 text-3xl font-black tabular-nums text-[#083B2E]">
                  {formatNumber(data.current.k21)}{" "}
                  <span className="text-sm font-bold text-[#8A5A12]">
                    {country.symbol}
                  </span>
                </p>
                <p className="text-[11px] font-bold text-[#5E6B66]">
                  عيار 21 / جرام
                  {country.key === "egypt" ? " — تقدير محلي" : ""}
                </p>
                <p
                  className={`mt-1 text-xs font-bold ${
                    data.changePercent >= 0
                      ? "text-emerald-700"
                      : "text-rose-700"
                  }`}
                >
                  {data.changePercent >= 0 ? "▲" : "▼"}{" "}
                  {Math.abs(data.changePercent).toFixed(2)}% عن آخر إغلاق
                </p>
                <p className="mt-2 text-[10px] text-[#6B5B45]">
                  آخر تحديث: {formatUpdated(data.updatedAt, tzFor(country.key))}
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs font-bold leading-6 text-amber-700">
                تعذّر تحديث السعر الآن — لا نعرض رقمًا قديمًا كسعر اليوم.
              </p>
            )}
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-[#8A5A12]">
              كل العيارات
              <span aria-hidden="true">←</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5 text-sm leading-7 text-[#5E6B66]">
        <h2 className="text-lg font-black text-[#083B2E]">كيف تقرأ السعر؟</h2>
        <p className="mt-2">
          سعر الجرام = سعر الأونصة العالمي ÷ 31.1035 × سعر صرف العملة × نسبة
          العيار. عيار 21 = 87.5% من الذهب الخالص، وعيار 24 = 99.9%. السعر
          المعروض لا يشمل مصنعية الصاغة أو الضريبة، لذلك سعر الشراء من المحل
          يكون أعلى عادة. في مصر نستخدم دولار الصاغة التقديري (سعر البنك +{" "}
          {EGYPT_GOLD_FX_PREMIUM} ج.م) لأن السوق المحلي يتسعّر أعلى من البنك،
          ونوضح السعر العالمي العادل والفرق في صفحة كل دولة.
        </p>
        <p className="mt-2">
          لو أردت حساب قيمة قطعة محددة أو زكاتها، استخدم حاسبة الذهب وحاسبة
          الزكاة المرتبطتين بالصفحة.
        </p>
      </section>

      <RelatedTools
        tools={[
          { title: "تحليل الذهب اليوم", icon: "📈", href: "/analysis" },
          { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
          { title: "حاسبة الزكاة", icon: "🕌", href: "/tools/zakat-calculator" },
          { title: "محول العملات", icon: "💱", href: "/tools/currency-converter" },
        ]}
        lang="ar"
      />
    </div>
  );
}
