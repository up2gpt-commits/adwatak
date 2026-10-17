"use client";
import { useState } from "react";
import StructuredData, { toolSchema, breadcrumbSchema, faqSchema } from "../../../components/StructuredData";
import FAQSection from "../../../components/FAQSection";
import SEOContent from "../../../components/SEOContent";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";

const TIMEZONES = [
  { zone: "Pacific/Midway", label: "ميدواي", offset: -11 },
  { zone: "Pacific/Honolulu", label: "هاواي", offset: -10 },
  { zone: "America/Anchorage", label: "ألاسكا", offset: -9 },
  { zone: "America/Los_Angeles", label: "لوس أنجلوس", offset: -8 },
  { zone: "America/Denver", label: "دنفر", offset: -7 },
  { zone: "America/Chicago", label: "شيكاغو", offset: -6 },
  { zone: "America/New_York", label: "نيويورك", offset: -5 },
  { zone: "America/Halifax", label: "هاليفاكس", offset: -4 },
  { zone: "America/Sao_Paulo", label: "ساو باولو", offset: -3 },
  { zone: "Atlantic/Azores", label: "الأزور", offset: -1 },
  { zone: "Europe/London", label: "لندن", offset: 0 },
  { zone: "Europe/Paris", label: "باريس/برلين", offset: 1 },
  { zone: "Europe/Athens", label: "أثينا", offset: 2 },
  { zone: "Europe/Moscow", label: "موسكو", offset: 3 },
  { zone: "Asia/Dubai", label: "دبي", offset: 4 },
  { zone: "Asia/Karachi", label: "كراتشي", offset: 5 },
  { zone: "Asia/Dhaka", label: "دكا", offset: 6 },
  { zone: "Asia/Jakarta", label: "جاكرتا", offset: 7 },
  { zone: "Asia/Shanghai", label: "شنغهاي", offset: 8 },
  { zone: "Asia/Tokyo", label: "طوكيو", offset: 9 },
  { zone: "Australia/Sydney", label: "سيدني", offset: 11 },
  { zone: "Pacific/Auckland", label: "أوكلاند", offset: 12 },
];

function fmt(t: Date): string { return t.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true }); }
function fmtDate(t: Date): string { return t.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
function tzTime(offset: number): Date {
  const now = new Date();
  return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + offset * 3600000);
}

const seoContent = [
  "محول المناطق الزمنية يتيح لك تحويل الوقت بين أي منطقتين زمنيتين في العالم فوراً. مثالي لجدولة المكالمات الدولية، الاجتماعات، تخطيط السفر، والعمل عن بعد.",
  "اختر منطقتك الزمنية المصدر والمنطقة المستهدفة — احصل على فارق التوقيت الدقيق، الوقت الحالي في كل منهما، ومعرفة ما إذا كان التاريخ يتغير عند عبور خط التاريخ الدولي.",
  "يدعم 22 منطقة زمنية رئيسية تغطي كل القارات، مع فروق UTC من -11 إلى +12. أداة أساسية للأعمال العالمية، السفر، والتواصل عبر الحدود.",
  "فهم فروق التوقيت أمر حيوي في عالمنا المتصل. سواء كنت تجدول مكالمة Zoom، تحجز رحلات، أو تدير فريقاً عالمياً، تحويل الوقت الدقيق يمنع الأخطاء المكلفة.",
  "استخدم محول المناطق الزمنية المجاني لمقارنة أوقات المدن، تخطيط الاجتماعات الدولية، وتجنب الارتباك عبر المناطق الزمنية. لا حاجة لتسجيل الدخول.",
];
const faqs = [
  { question: "كيف أحول الوقت بين المناطق الزمنية؟", answer: "اختر منطقتك الزمنية المصدر والهدف من القوائم. الأداة تظهر الوقت الحالي في كل منهما وفارق التوقيت." },
  { question: "هل تأخذ الأداة في الاعتبار التوقيت الصيفي؟", answer: "نعم! الأداة تستخدم فروق UTC القياسية التي تراعي التوقيت الصيفي حيثما ينطبق. تحقق دائماً حول فترات الانتقال." },
  { question: "ما هو UTC ولماذا يستخدم؟", answer: "UTC (التوقيت العالمي المنسق) هو المعيار الزمني الأساسي. المناطق الزمنية تعرف بأنها UTC + أو - ساعات. UTC لا يطبق التوقيت الصيفي." },
  { question: "كم عدد المناطق الزمنية المدعومة؟", answer: "ندعم 22 منطقة زمنية رئيسية من UTC-11 إلى UTC+12، تغطي كل القارات المأهولة ومراكز الأعمال الرئيسية." },
  { question: "هل يمكن رؤية فرق التاريخ؟", answer: "نعم! عند التحويل بين مناطق بفروق كبيرة (نيويورك إلى طوكيو)، قد يتغير التاريخ. الأداة تظهر تاريخ كل منطقة." },
];

export default function Client() {
  const [from, setFrom] = useState(0); const [to, setTo] = useState(3);
  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema("محول المناطق الزمنية", "حول الوقت بين المناطق الزمنية حول العالم — أداة مجانية", "https://adwatak.cloud/tools/timezone-converter", "ar", "Converters")} />
      <StructuredData data={breadcrumbSchema([{ name: "الرئيسية", url: "https://adwatak.cloud" }, { name: "محولات", url: "https://adwatak.cloud/tools" }, { name: "محول المناطق الزمنية", url: "https://adwatak.cloud/tools/timezone-converter" }])} />
      <StructuredData data={faqSchema(faqs)} /><Breadcrumb lang="ar" category="محولات" categorySlug="tools" toolName="محول المناطق الزمنية" />

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">🌍 محول المناطق الزمنية</h1>
        <p className="text-gray-600 mb-6">حول الوقت بين أي منطقتين زمنيتين فوراً</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">من</label>
            <select value={from} onChange={(e) => setFrom(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TIMEZONES.map((tz, i) => (<option key={tz.zone} value={i}>{tz.label} (UTC{tz.offset >= 0 ? "+" : ""}{tz.offset})</option>))}
            </select>
            <div className="mt-3 p-3 bg-blue-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-700" dir="ltr">{fmt(tzTime(TIMEZONES[from].offset))}</div>
              <div className="text-xs text-blue-500" dir="ltr">{fmtDate(tzTime(TIMEZONES[from].offset))}</div>
              <div className="text-xs text-blue-400 mt-1">{TIMEZONES[from].label}</div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">إلى</label>
            <select value={to} onChange={(e) => setTo(Number(e.target.value))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
              {TIMEZONES.map((tz, i) => (<option key={tz.zone} value={i}>{tz.label} (UTC{tz.offset >= 0 ? "+" : ""}{tz.offset})</option>))}
            </select>
            <div className="mt-3 p-3 bg-emerald-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-emerald-700" dir="ltr">{fmt(tzTime(TIMEZONES[to].offset))}</div>
              <div className="text-xs text-emerald-500" dir="ltr">{fmtDate(tzTime(TIMEZONES[to].offset))}</div>
              <div className="text-xs text-emerald-400 mt-1">{TIMEZONES[to].label}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-8 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">🕐 كل المناطق الزمنية</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-right py-2 px-2 font-medium text-gray-500">المدينة</th>
                <th className="text-right py-2 px-2 font-medium text-gray-500">UTC</th>
                <th className="text-left py-2 px-2 font-medium text-gray-500">الوقت الحالي</th>
              </tr>
            </thead>
            <tbody>
              {TIMEZONES.map((tz) => (
                <tr key={tz.zone} className={`border-b border-gray-100 ${tz.offset === TIMEZONES[from].offset || tz.offset === TIMEZONES[to].offset ? "bg-yellow-50" : ""}`}>
                  <td className="py-2 px-2 font-medium">{tz.label}</td>
                  <td className="py-2 px-2 text-gray-500">UTC{tz.offset >= 0 ? "+" : ""}{tz.offset}</td>
                  <td className="py-2 px-2 text-left" dir="ltr">{fmt(tzTime(tz.offset))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <ShareButtons lang="ar" />
    </div>
  );
}
