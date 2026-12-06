import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";
import FAQSection from "@/app/components/FAQSection";
import RelatedTools from "@/app/components/RelatedTools";
import StructuredData, { breadcrumbSchema, faqSchema } from "@/app/components/StructuredData";
import {
  HIJRI_WEEKDAYS,
  getHijriCountdowns,
  getHijriMonthData,
  getHijriToday,
} from "@/lib/daily-data";

type PageProps = {
  searchParams: Promise<{ hy?: string; hm?: string }>;
};

export const revalidate = 3600;

function formatGregorian(date: { y: number; m: number; d: number }): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(date.y, date.m - 1, date.d)));
}

function formatUpdated(iso: string): string {
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Riyadh",
  }).format(new Date(iso));
}

export async function generateMetadata(): Promise<Metadata> {
  const today = getHijriToday();
  const title = `التاريخ الهجري اليوم — ${today.longLabel} | أدواتك`;
  const description = `التاريخ الهجري اليوم ${today.longLabel}، الموافق ${formatGregorian(
    today.gregorian
  )}. تقويم الشهر الهجري كاملًا ومواعيد المناسبات القادمة.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: "https://adwatak.cloud/hijri-date/today" },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: "أدواتك",
      title,
      description,
      url: "https://adwatak.cloud/hijri-date/today",
      images: [{ url: "https://adwatak.cloud/og-ar.png", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["https://adwatak.cloud/og-ar.png"] },
  };
}

export default async function HijriTodayPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const today = getHijriToday();
  const requestedHy = Number(params.hy);
  const requestedHm = Number(params.hm);
  const hy =
    Number.isInteger(requestedHy) && requestedHy > 1000
      ? requestedHy
      : today.hijri.y;
  const hm =
    Number.isInteger(requestedHm) && requestedHm >= 1 && requestedHm <= 12
      ? requestedHm
      : today.hijri.m;
  const month = getHijriMonthData(hy, hm);
  const countdowns = getHijriCountdowns();
  const updatedAt = new Date().toISOString();
  const url = "https://adwatak.cloud/hijri-date/today";
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `التاريخ الهجري اليوم — ${today.longLabel}`,
    description: `التاريخ الهجري اليوم ${today.longLabel}، الموافق ${formatGregorian(today.gregorian)}.`,
    url,
    inLanguage: "ar",
    dateModified: updatedAt,
    isPartOf: { "@type": "WebSite", name: "أدواتك", url: "https://adwatak.cloud" },
  };
  const prevHref = `/hijri-date/today?hy=${month.prev.hy}&hm=${month.prev.hm}`;
  const nextHref = `/hijri-date/today?hy=${month.next.hy}&hm=${month.next.hm}`;

  const faqs = [
    {
      question: "كم التاريخ الهجري اليوم؟",
      answer: `التاريخ الهجري اليوم هو ${today.longLabel}، الموافق ${formatGregorian(
        today.gregorian
      )}. الصفحة تُحدّث التاريخ تلقائيًا كل يوم.`,
    },
    {
      question: "ما الشهر الهجري الحالي؟",
      answer: `الشهر الهجري الحالي هو ${today.label}. يعرض التقويم الشهري ${month.label} كاملًا مع تنقل للشهر السابق والتالي، واليوم الحالي مميز بلون مختلف.`,
    },
    {
      question: "هل التقويم المعروض هو تقويم أم القرى؟",
      answer:
        "نعم، يعتمد العرض على تقويم أم القرى المحسوب فلكيًا. قد يختلف يومًا عن إعلان الرؤية الشرعية في بلدك، وللعبادات والمعاملات الرسمية اتبع الجهة الشرعية في بلدك.",
    },
    {
      question: "كم باقي على رمضان؟",
      answer: countdowns[0]
        ? `أقرب مناسبة معروضة هي ${countdowns[0].label} بعد ${countdowns[0].days} يومًا (${countdowns[0].date}). وتعرض البطاقات أيضًا عيد الفطر ويوم عرفة وعيد الأضحى ورأس السنة الهجرية حسب تقويم أم القرى.`
        : "تعرض البطاقات عدد الأيام المتبقية على رمضان وعيد الفطر ويوم عرفة وعيد الأضحى ورأس السنة الهجرية، حسب تقويم أم القرى.",
    },
    {
      question: "كيف أحوّل تاريخًا بين الهجري والميلادي؟",
      answer:
        "استخدم محوّل التاريخ الهجري المرتبط بالصفحة. أدخل اليوم والشهر والسنة واختر الاتجاه، وستظهر النتيجة فورًا.",
    },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      <StructuredData data={schema} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={breadcrumbSchema([
          { name: "الرئيسية", url: "https://adwatak.cloud" },
          { name: "الأدوات الإسلامية", url: "https://adwatak.cloud/category/islamic" },
          { name: "التاريخ الهجري اليوم", url },
        ])}
      />
      <Breadcrumb
        lang="ar"
        category="الأدوات الإسلامية"
        categorySlug="islamic"
        toolName="التاريخ الهجري اليوم"
      />

      <header className="mb-6 text-center">
        <p className="text-[11px] font-black tracking-[0.14em] text-[#8A5A12]">
          التقويم الهجري
        </p>
        <h1 className="mx-auto mt-2 max-w-3xl text-3xl font-black leading-[1.35] text-[#083B2E] sm:text-4xl">
          التاريخ الهجري اليوم
        </h1>
        <p className="mt-2 text-sm text-[#5E6B66]">
          {formatGregorian(today.gregorian)}
        </p>
      </header>

      <section className="overflow-hidden rounded-3xl border border-[#C89B3C]/25 bg-gradient-to-br from-[#0B3B2E] via-[#0A3328] to-[#061E17] p-6 text-center text-white shadow-[0_24px_70px_-40px_rgba(11,59,46,0.9)] sm:p-8">
        <p className="text-sm font-bold text-[#E9CB84]">
          {HIJRI_WEEKDAYS[today.weekday]}
        </p>
        <p className="mt-2 text-4xl font-black text-[#F8F2E6] sm:text-5xl">
          {today.longLabel}
        </p>
        <p className="mt-3 text-sm text-white/75">
          الموافق {formatGregorian(today.gregorian)}
        </p>
        <p className="mx-auto mt-4 max-w-xl text-[11px] leading-6 text-white/70">
          يعتمد العرض على تقويم أم القرى المحسوب فلكيًا، وقد يختلف يومًا عن إعلان
          الرؤية الشرعية في بلدك؛ للعبادات اتبع الجهة الشرعية.
        </p>
        <p className="mt-2 text-[10px] text-white/65">
          آخر تحديث: {formatUpdated(updatedAt)} بتوقيت الرياض
        </p>
      </section>

      {countdowns.length > 0 && (
        <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {countdowns.map((item) => (
            <div key={item.label} className="rounded-2xl border border-[#E3D8C0] bg-white p-4 text-center">
              <p className="text-xs font-bold text-[#8A5A12]">{item.label}</p>
              <p className="mt-1 text-3xl font-black text-[#083B2E]">
                {item.days}
              </p>
              <p className="text-[11px] text-[#5E6B66]">يومًا متبقيًا · {item.date}</p>
            </div>
          ))}
        </section>
      )}

      <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-black text-[#083B2E]">
              {month.label}
            </h2>
            <p className="mt-1 text-xs text-[#5E6B66]">
              {month.days.length} يومًا · تقويم أم القرى
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href={prevHref} className="rounded-full border border-[#D9D0BE] px-3 py-1.5 text-xs font-bold text-[#5E6B66] hover:border-[#C89B3C]">
              الشهر السابق
            </Link>
            <Link href={nextHref} className="rounded-full border border-[#D9D0BE] px-3 py-1.5 text-xs font-bold text-[#5E6B66] hover:border-[#C89B3C]">
              الشهر التالي
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {HIJRI_WEEKDAYS.map((day) => (
            <div key={day} className="py-2 text-[10px] font-bold text-[#6B5B45]">
              {day.slice(0, 3)}
            </div>
          ))}
          {Array.from({ length: month.leading }).map((_, index) => (
            <div key={`blank-${index}`} className="min-h-[62px] rounded-xl bg-[#FBF7EE]/40" />
          ))}
          {month.days.map((day) => {
            const isToday =
              day.hijri.y === today.hijri.y &&
              day.hijri.m === today.hijri.m &&
              day.hijri.d === today.hijri.d;
            return (
              <div
                key={`${day.gregorian.y}-${day.gregorian.m}-${day.gregorian.d}`}
                className={`min-h-[62px] rounded-xl border p-1.5 ${
                  isToday
                    ? "border-[#C89B3C] bg-[#FBF7EE] shadow-[0_0_0_2px_rgba(200,155,60,0.18)]"
                    : "border-[#F0E8D8] bg-white"
                }`}
              >
                <p className={`text-lg font-black ${isToday ? "text-[#8A5A12]" : "text-[#083B2E]"}`}>
                  {day.hijri.d}
                </p>
                <p className="text-[9px] text-[#6B5B45]">
                  {day.gregorian.d}/{day.gregorian.m}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <Link href="/tools/hijri-converter" className="rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 transition hover:border-[#C89B3C]">
          <p className="text-xs font-black text-[#8A5A12]">أداة مرتبطة</p>
          <h2 className="mt-1 text-lg font-black text-[#083B2E]">حوّل أي تاريخ بين الهجري والميلادي</h2>
          <p className="mt-1 text-xs leading-6 text-[#5E6B66]">أدخل التاريخ واختر الاتجاه للحصول على النتيجة فورًا.</p>
        </Link>
        <Link href="/tools/age-calculator" className="rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 transition hover:border-[#C89B3C]">
          <p className="text-xs font-black text-[#8A5A12]">أداة مرتبطة</p>
          <h2 className="mt-1 text-lg font-black text-[#083B2E]">احسب عمرك بالهجري والميلادي</h2>
          <p className="mt-1 text-xs leading-6 text-[#5E6B66]">اعرف عمرك بالسنوات والأيام بين التاريخين.</p>
        </Link>
      </section>

      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools
        tools={[
          { title: "محوّل التاريخ الهجري", icon: "🌙", href: "/tools/hijri-converter" },
          { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
          { title: "مواقيت الصلاة في الرياض", icon: "🕌", href: "/prayer-times/riyadh" },
          { title: "سعر الذهب في السعودية", icon: "🥇", href: "/gold-price/saudi-arabia" },
          { title: "حاسبة الزكاة", icon: "☪️", href: "/tools/zakat-calculator" },
        ]}
        lang="ar"
      />
    </div>
  );
}
