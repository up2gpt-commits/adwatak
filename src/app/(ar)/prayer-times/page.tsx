import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, { breadcrumbSchema } from "@/app/components/StructuredData";
import { PRAYER_CITIES, getPrayerData } from "@/lib/daily-data";

export const revalidate = 900;

export const metadata: Metadata = {
  title: { absolute: "مواقيت الصلاة اليوم — الرياض ومكة والقاهرة ودبي | أدواتك" },
  description:
    "مواقيت الصلاة اليوم في الرياض ومكة المكرمة والقاهرة ودبي، مع جدول الشهر واتجاه القبلة وطريقة الحساب المعتمدة لكل مدينة.",
  alternates: { canonical: "https://adwatak.cloud/prayer-times" },
};

const cities = Object.values(PRAYER_CITIES);
const HUB_PRAYER_KEYS = ["Fajr", "Maghrib", "Isha"];

function formatUpdated(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(new Date(iso));
}

export default async function PrayerHubPage() {
  const rows = await Promise.all(
    cities.map(async (city) => ({
      city,
      data: await getPrayerData(city.key),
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
    name: "مواقيت الصلاة اليوم في أهم مدن المنطقة",
    description:
      "مواقيت الصلاة اليوم في الرياض ومكة المكرمة والقاهرة ودبي مع جدول الشهر واتجاه القبلة.",
    url: "https://adwatak.cloud/prayer-times",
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
          { name: "مواقيت الصلاة", url: "https://adwatak.cloud/prayer-times" },
        ])}
      />
      <Breadcrumb
        lang="ar"
        category="الأدوات الإسلامية"
        categorySlug="islamic"
        toolName="مواقيت الصلاة اليوم"
      />
      <header className="mb-6 text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          مواقيت يومية
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          مواقيت الصلاة اليوم في أهم مدن المنطقة
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-[#5E6B66]">
          اختر مدينتك لعرض مواقيت اليوم بالتفصيل، مع الصلاة القادمة وعدّاد
          متبقٍ، وجدول الشهر كاملًا، وزاوية القبلة.
        </p>
        {latest && (
          <p className="mt-2 text-[11px] font-semibold text-[#6B5B45]">
            آخر تحديث: {formatUpdated(latest, "Asia/Riyadh")} بتوقيت الرياض
          </p>
        )}
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {rows.map(({ city, data }) => (
          <Link
            key={city.key}
            href={`/prayer-times/${city.key}`}
            className="group rounded-3xl border border-[#E3D8C0] bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C89B3C] hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-2xl">🕌</span>
                <h2 className="mt-2 text-lg font-black text-[#083B2E] group-hover:text-[#0C5A46]">
                  مواقيت الصلاة في {city.name}
                </h2>
                <p className="mt-1 text-xs leading-6 text-[#5E6B66]">
                  {city.country} · {city.methodName}
                </p>
              </div>
              <span className="rounded-full bg-[#FBF7EE] px-3 py-1 text-[10px] font-bold text-[#8A5A12]">
                اليوم
              </span>
            </div>

            {data ? (
              <>
                <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-[#FBF7EE] p-2 text-center">
                  {HUB_PRAYER_KEYS.map((key) => {
                    const timing = data.today.timings.find(
                      (item) => item.key === key
                    );
                    if (!timing) return null;
                    return (
                      <div key={key}>
                        <p className="text-[9px] font-bold text-[#6B5B45]">
                          {timing.label}
                        </p>
                        <p className="text-sm font-black tabular-nums text-[#083B2E]">
                          {timing.time}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-[10px] text-[#6B5B45]">
                  آخر تحديث: {formatUpdated(data.updatedAt, city.timezone)}
                </p>
              </>
            ) : (
              <p className="mt-2 text-xs font-bold leading-6 text-amber-700">
                تعذّر تحميل المواقيت الآن. جرّب تحديث الصفحة بعد قليل.
              </p>
            )}

            <span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-[#8A5A12]">
              اعرض المواقيت كاملة
              <span aria-hidden="true">←</span>
            </span>
          </Link>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-[#FBF7EE] p-5 text-sm leading-7 text-[#5E6B66]">
        <h2 className="text-lg font-black text-[#083B2E]">عن طريقة الحساب</h2>
        <p className="mt-2">
          تختلف طرق حساب الفجر والعشاء بين الدول، لذلك تعرض كل صفحة اسم الطريقة
          المستخدمة: أم القرى للسعودية، الهيئة المصرية العامة للمساحة لمصر،
          وطريقة دول الخليج للإمارات. الفروق عادة دقائق قليلة، وتُحدّث المواقيت
          دوريًا.
        </p>
      </section>

      <RelatedTools
        tools={[
          { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
          { title: "اتجاه القبلة بالكاميرا", icon: "📸", href: "/tools/qibla-camera" },
          { title: "التاريخ الهجري اليوم", icon: "🌙", href: "/hijri-date/today" },
          { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter" },
        ]}
        lang="ar"
      />
    </div>
  );
}
