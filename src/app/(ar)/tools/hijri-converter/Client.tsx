"use client";
import { useState } from "react";
import StructuredData, { howToSchema, speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import { toGregorian, toHijri } from "@/lib/hijri";

const faqs = [
  { question: "ما هو التقويم الهجري؟", answer: "التقويم الهجري هو التقويم الإسلامي القمري الذي يبدأ من هجرة النبي محمد ﷺ من مكة إلى المدينة عام 622 ميلادي. يتكون من 12 شهراً قمرياً و354 أو 355 يوماً. يُستخدم رسمياً في السعودية للمعاملات الحكومية والمناسبات الدينية." },
  { question: "ما هي الأشهر الهجرية؟", answer: "محرم، صفر، ربيع الأول، ربيع الثاني، جمادى الأولى، جمادى الآخرة، رجب، شعبان، رمضان، شوال، ذو القعدة، ذو الحجة. الأشهر الحرم: محرم، رجب، ذو القعدة، ذو الحجة." },
  { question: "لماذا التاريخ الهجري يتقدم كل سنة؟", answer: "السنة الهجرية أقصر بـ 11 يوم من الميلادية (354 vs 365 يوماً). فتتقدم حوالي 11 يوم سنوياً. مثلاً رمضان 1446 كان في مارس 2025، ورمضان 1447 سيكون في فبراير 2026." },
  { question: "هل السعودية تستخدم التقويم الهجري رسمياً؟", answer: "نعم، في المعاملات الحكومية (الرواتب، العقود الحكومية، التأشيرات) يُستخدم التقويم الهجري. القطاع الخاص غالباً يستخدم الميلادي. تقويم أم القرى هو المرجع الرسمي في السعودية." },
  { question: "ما هو تقويم أم القرى؟", answer: "تقويم أم القرى هو التقويم الرسمي في السعودية يعتمد على الحساب الفلكي الدقيق لتحديد بدايات الشهور الهجرية. طورته المملكة منذ عام 1346 هـ ويعتمد على معايير فلكية مثل إمكانية رؤية الهلال." },
  { question: "كيف أحسب عمري بالهجري؟", answer: "اطرح سنة ميلادك الهجرية من السنة الهجرية الحالية. لكن أسهل طريقة: استخدم حاسبة العمر في أدواتك — أدخل تاريخ ميلادك وستحصل على عمرك بالهجري والميلادي فوراً." },
  { question: "ما الفرق بين السنة الهجرية والميلادية في الأيام؟", answer: "السنة الهجرية 354-355 يوماً (12 دورة قمرية كاملة). السنة الميلادية 365-366 يوماً (دورة الأرض حول الشمس). الفرق ≈ 11 يوم سنوياً، وكل 33 سنة تتقدم الهجرية سنة كاملة عن الميلادية." },
  { question: "هل الأشهر الهجرية كلها 29 أو 30 يوم؟", answer: "نعم، الشهر القمري إما 29 أو 30 يوماً حسب رؤية الهلال. لا يوجد شهر 28 أو 31 يوم في التقويم الهجري. هذا يختلف عن التقويم الميلادي الذي فيه شهور 28، 30، 31 يوم." },
  { question: "كيف يتم تحديد بداية شهر رمضان؟", answer: "يعتمد على رؤية الهلال بعد غروب شمس اليوم 29 من شعبان. إذا رؤي الهلال — اليوم التالي هو أول رمضان. إذا لم يُرَ — يكمل شعبان 30 يوماً. في السعودية، المحكمة العليا هي المسؤولة عن إعلان ثبوت الرؤية." },
  { question: "هل تحويل التاريخ مهم في المعاملات الرسمية؟", answer: "نعم، في السعودية، العقود الحكومية، عقود الإيجار، التأشيرات، شهادات الميلاد والوفاة، وصكوك الطلاق — كلها تستخدم التقويم الهجري. تصاريح الإقامة وتجديد الاستمارات أيضاً تعتمد على التاريخ الهجري." },
  { question: "ما الفرق بين التاريخ الهجري والإسلامي؟", answer: "التقويم الهجري هو نفسه التقويم الإسلامي — كلاهما يعتمد على الهجرة النبوية. يُسمى هجرياً نسبة للهجرة، وإسلامياً لأنه تقويم المسلمين. في إيران وأفغانستان، يُستخدم تقويم هجري شمسي مختلف قليلاً." },
  { question: "هل يمكن تحويل التاريخ الهجري بسهولة؟", answer: "نعم، باستخدام أداة تحويل التاريخ في أدواتك. اختر الاتجاه (هجري → ميلادي أو العكس)، أدخل اليوم والشهر والسنة، واضغط حوّل. النتيجة تظهر فوراً. يمكنك تحويل أي تاريخ بين 1300 هـ و1500 هـ." },
];

const relatedTools = [

  { title: "التاريخ الهجري اليوم", icon: "🌙", href: "/hijri-date/today" },
  { title: "حاسبة العمر", icon: "🎂", href: "/tools/age-calculator" },
  { title: "مواقيت الصلاة", icon: "🕐", href: "/tools/prayer-times" },
  { title: "حاسبة الزكاة", icon: "🕌", href: "/tools/zakat-calculator" },
  { title: "تحويل الأرقام لحروف", icon: "🔢", href: "/tools/number-to-words" },
  { title: "حاسبة الميراث", icon: "📜", href: "/tools/inheritance-calculator" },
  { title: "حاسبة الذهب", icon: "🥇", href: "/tools/gold-calculator" },
  { title: "اتجاه القبلة بالكاميرا", icon: "📸", href: "/tools/qibla-camera" },
    { title: "اتجاه القبلة", icon: "🧭", href: "/tools/qibla-direction" },
    { title: "حاسبة العمرة", icon: "🕋", href: "/tools/umrah-calculator" },
    { title: "المسبحة الإلكترونية", icon: "📿", href: "/tools/tasbeeh-counter" },
    { title: "حاسبة الفدية والكفارة", icon: "🌲", href: "/tools/fidyah-kaffarah" },
];

const seoContent = [
  "أداة تحويل التاريخ الهجري إلى الميلادي والعكس — دقيقة ومجانية بالكامل. التقويم الهجري يبدأ من هجرة النبي محمد ﷺ من مكة إلى المدينة عام 622 ميلادي. يستخدم التقويم الهجري في جميع المعاملات الرسمية والمناسبات الدينية في المملكة العربية السعودية.",
  "يتكون التقويم الهجري من 12 شهراً قمرياً: محرم، صفر، ربيع الأول، ربيع الثاني، جمادى الأولى، جمادى الآخرة، رجب، شعبان، رمضان، شوال، ذو القعدة، ذو الحجة. أربعة منها أشهر حرم: محرم، رجب، ذو القعدة، ذو الحجة — يحرم فيها القتال.",
  "الفرق بين التقويمين: السنة الهجرية 354-355 يوماً والسنة الميلادية 365-366 يوماً — فرق 11 يوم سنوياً. لهذا السبب يتقدم رمضان 11 يوم كل سنة في التقويم الميلادي. رمضان 1446 كان في مارس 2025، ورمضان 1447 سيكون في فبراير 2026.",
  "تقويم أم القرى هو المرجع الرسمي في السعودية لتحديد أشهر السنة الهجرية. يعتمد على معايير فلكية دقيقة من تطوير المملكة منذ 1346 هـ. يُستخدم في تحديد بداية الأشهر الهجرية والمناسبات الدينية والإجازات الرسمية.",
  "استخدامات عملية: تحديد مواعيد العقود الحكومية (السعودية تستخدم الهجري رسمياً)، حساب زكاة المال (تمر الحول الهجري شرط)، معرفة تواريخ المناسبات الإسلامية (رمضان، عيد الأضحى)، تحويل شهادات الميلاد والوفاة، وحساب العمر بالهجري والميلادي.",
  "حاسبتنا تدعم التحويل بين الهجري والميلادي. اختر اتجاه التحويل (هجري → ميلادي أو ميلادي → هجري)، أدخل اليوم والشهر والسنة، واحصل على النتيجة فوراً. تستخدم الحاسبة تحويلاً حسابياً جدولياً (خوارزمية كويتية)، وليس تقويم أم القرى الرسمي؛ قد يختلف التاريخ بيوم واحد."
];

const monthNames = ["محرم","صفر","ربيع الأول","ربيع الثاني","جمادى الأولى","جمادى الآخرة","رجب","شعبان","رمضان","شوال","ذو القعدة","ذو الحجة"];

type ConversionResult = {
  from: string;
  to: string;
  input: string;
  output: string;
};

export default function Client() {
  const [mode, setMode] = useState<"h2g" | "g2h">("h2g");
  const [year, setYear] = useState("1448");
  const [month, setMonth] = useState("1");
  const [day, setDay] = useState("1");
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const convert = () => {
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);

    if (
      !Number.isInteger(y) ||
      !Number.isInteger(m) ||
      !Number.isInteger(d) ||
      y < 1 ||
      m < 1 ||
      m > 12 ||
      d < 1
    ) {
      setError("أدخل اليوم والشهر والسنة أولاً بقيم صحيحة.");
      setResult(null);
      return;
    }

    try {
      if (mode === "h2g") {
        if (d > 30) {
          setError("اليوم في التاريخ الهجري لازم يكون بين 1 و30.");
          setResult(null);
          return;
        }
        const r = toGregorian(y, m, d);
        if (![r.y, r.m, r.d].every(Number.isFinite)) {
          setError("التاريخ الهجري غير صالح. راجع اليوم والشهر والسنة.");
          setResult(null);
          return;
        }
        setError(null);
        setResult({
          from: `${d} ${monthNames[m - 1]} ${y} هـ`,
          to: `${r.d}/${r.m}/${r.y} م`,
          input: "هجري",
          output: "ميلادي",
        });
      } else {
        const daysInMonth = new Date(y, m, 0).getDate();
        if (d > daysInMonth) {
          setError("اليوم غير صالح للشهر الميلادي المحدد.");
          setResult(null);
          return;
        }
        const r = toHijri(y, m, d);
        if (![r.y, r.m, r.d].every(Number.isFinite)) {
          setError("التاريخ الميلادي غير صالح. راجع اليوم والشهر والسنة.");
          setResult(null);
          return;
        }
        setError(null);
        setResult({
          from: `${d}/${m}/${y} م`,
          to: `${r.d} ${monthNames[r.m - 1]} ${r.y} هـ`,
          input: "ميلادي",
          output: "هجري",
        });
      }
    } catch {
      setError("تعذّر تحويل التاريخ. راجع اليوم والشهر والسنة وحاول تاني.");
      setResult(null);
    }
  };

  const schemaName = "تحويل هجري ↔ ميلادي";
const schemaDesc = `Online تحويل هجري ↔ ميلادي - free tool`;
const schemaCategory = "Utility";
const schemaUrl = "https://adwatak.cloud/tools/hijri-converter";
const breadcrumbItems = [
  { name: "الرئيسية", url: "https://adwatak.cloud" },
  { name: "محولات", url: "https://adwatak.cloud/category/calculators" },
  { name: "تحويل هجري ↔ ميلادي", url: "https://adwatak.cloud/tools/hijri-converter" },
];
return (
    <div className="max-w-[760px] mx-auto">
        <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'ar', schemaCategory)} />
        <StructuredData data={faqSchema(faqs)} />
        <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])}
      />
      <Breadcrumb lang="ar" category="أدوات إسلامية" categorySlug="islamic" toolName="تحويل هجري ميلادي" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📅 تحويل هجري ↔ ميلادي</h1>
        <p className="text-sm text-gray-500 mb-6">حوّل التاريخ بين الهجري والميلادي بدقة</p>
        <div className="flex gap-2 mb-4">
          <button onClick={() => { setMode("h2g"); setError(null); setResult(null); }}
            className={`flex-1 p-3 rounded-xl border-2 font-semibold cursor-pointer font-inherit ${mode === "h2g" ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
            هجري → ميلادي
          </button>
          <button onClick={() => { setMode("g2h"); setError(null); setResult(null); }}
            className={`flex-1 p-3 rounded-xl border-2 font-semibold cursor-pointer font-inherit ${mode === "g2h" ? "bg-blue-600 border-blue-600 text-white" : "bg-white border-gray-200 text-gray-700"}`}>
            ميلادي → هجري
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">اليوم</label><input type="number" value={day} onChange={(e) => { setDay(e.target.value); setError(null); }} min={1} max={mode === "h2g" ? 30 : 31} inputMode="numeric" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">الشهر</label><input type="number" value={month} onChange={(e) => { setMonth(e.target.value); setError(null); }} min={1} max={12} inputMode="numeric" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1" /></div>
          <div><label className="block text-sm font-semibold text-gray-700 mb-1.5">السنة</label><input type="number" value={year} onChange={(e) => { setYear(e.target.value); setError(null); }} min={1} inputMode="numeric" className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1448" /></div>
        </div>
        <button onClick={convert}
          className="bg-blue-600 text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer">
          حوّل
        </button>
      </div>
      {error && (
        <div role="alert" className="bg-red-50 rounded-xl p-4 text-center border border-red-200 mb-6 text-sm font-semibold text-red-700">
          {error}
        </div>
      )}
      {result && (
        <div aria-live="polite" className="bg-green-50 rounded-xl p-6 text-center border border-green-200 mb-6">
          <p className="text-xs text-green-600">{result.from}</p>
          <p className="text-xs text-gray-400 my-1">↓ التحويل ↓</p>
          <p className="text-xl font-extrabold text-green-900">{result.to}</p>
        </div>
      )}
      <RelatedTools tools={relatedTools} lang="ar" />
      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
    <ShareButtons lang="ar" />
    </div>
  );
}
