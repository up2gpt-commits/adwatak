"use client";

import { useState, useEffect } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

function fmt(n: number) {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

// ─── Types ─────────────────────────────────────────────────
interface GoldPrice {
  priceUsdPerOz: number;
  pricePerGram24k: { usd: number; sar: number; egp: number };
  karatPrices: { karat: number; usd: number; sar: number; egp: number }[];
  fx: {
    usdToSar: number;
    usdToEgp: number;
    bankUsdToEgp?: number;
    goldPremiumEgp?: number;
  };
  updatedAt: string;
}

interface HistoryEntry {
  date: string;
  price: number;
}

type Currency = "usd" | "sar" | "egp";
type TabType = "price" | "craftsmanship" | "zakat" | "history";

const CURRENCY_META: Record<Currency, { symbol: string; label: string }> = {
  usd: { symbol: "$", label: "دولار" },
  sar: { symbol: "﷼", label: "ريال" },
  egp: { symbol: "ج.م", label: "جنيه" },
};

const TAX_RATE = 0.15;
const BULLION_TAX = 0.05;
const RESALE_RATE = 0.97;

const THRESHOLD_COMPETITIVE = 45;
const THRESHOLD_FAIR = 75;
const THRESHOLD_COMPARE = 110;

const faqs = [
  {
    question: "كيف يتم حساب سعر الذهب؟",
    answer:
      "سعر الذهب العالمي يتغير كل ثانية خلال ساعات التداول (24 ساعة في أيام الأسبوع). يحدده سوق لندن للذهب (LBMA). أداتنا تجلب السعر مباشر وتحوله إلى دولار وريال (مربوط عند 3.75) وجنيه (بدولار الصاغة التقديري في مصر). سعر الجرام = سعر الأونصة ÷ 31.1035 × (العيار ÷ 24).",
  },
  {
    question: "ما هي المصنعية (رسوم التصنيع)؟",
    answer:
      "المصنعية هي رسوم التاجر فوق قيمة الذهب الخام. تشمل: الأجر، التصميم، التسويق، الربح. الحاسبة تقارن سعر التاجر الكلي بقيمة الذهب الخام لتعرف المصنعية لكل جرام، ثم تقول لك هل السعر تنافسي (<$45/جم)، معقول ($45-75)، يحتاج مقارنة ($75-110)، أو يحتاج تفاوض (>$110).",
  },
  {
    question: "لماذا القطع المستوردة أغلى؟",
    answer:
      "الذهب المستورد عليه رسوم جمركية إضافية. لذلك نطبق مضاعف 1.46× على المصنعية المتوقعة للقطع المستوردة. القطع الصغيرة تحت 3 جرام لها مضاعف 1.3× (تكلفة تصنيع أعلى لكل جرام)، والقطع تحت 10 جرام لها مضاعف 1.15×.",
  },
  {
    question: "الفرق بين عيار 24 و22 و21 و18؟",
    answer:
      "عيار 24 = 99.9% ذهب نقي — ناعم جداً، غير مناسب للمجوهرات. عيار 22 = 91.7%، شائع للسبائك والعملات. عيار 21 = 87.5%، مشهور في الذهب الخليجي. عيار 18 = 75%، المعيار العالمي للمجوهرات الفاخرة — أصلب وأكثر متانة. العيار الأقل يعني ذهب أقل وسبائك أكثر.",
  },
  {
    question: "كيف أحسب زكاة الذهب؟",
    answer:
      "زكاة الذهب = 2.5% من القيمة السوقية للذهب الذي تملكه (إذا تجاوز النصاب — ~85 جرام من عيار 24). حاسبة الزكاة لدينا تساعد: أدخل وزن الذهب والعيار، وتظهر الزكاة المستحقة. الزكاة واجبة على الذهب المدخر للاستثمار أو الادخار.",
  },
  {
    question: "ما الذي يؤثر على أسعار الذهب يومياً؟",
    answer:
      "أسعار الذهب تتأثر بـ: قوة الدولار (علاقة عكسية)، أسعار الفائدة (الفائدة المنخفضة = ذهب أعلى)، توقعات التضخم، التوترات الجيوسياسية، مشتريات البنوك المركزية، الطلب على المجوهرات في مواسم الأعراس. الرسم البياني يظهر اتجاه 30 يوماً.",
  },
];

const relatedTools = [
  { title: "سعر الذهب اليوم في السعودية", icon: "🇸🇦", href: "/gold-price/saudi-arabia" },
  { title: "سعر الذهب اليوم في مصر", icon: "🇪🇬", href: "/gold-price/egypt" },
  { title: "أسعار الذهب اليوم", icon: "🥇", href: "/gold-price" },
  { title: "حاسبة الزكاة", icon: "🕌", href: "/tools/zakat-calculator" },
  { title: "محول العملات", icon: "💱", href: "/tools/currency-converter" },
  { title: "هامش الربح", icon: "📈", href: "/tools/profit-margin" },
  { title: "حاسبة القسط الشهري", icon: "🏦", href: "/tools/installment-calculator" },
  { title: "حاسبة الضريبة", icon: "🏛️", href: "/tools/vat-calculator" },
  { title: "الفائدة المركبة", icon: "📊", href: "/tools/compound-interest" },
];

const seoContent = [
  "أهلاً بك في حاسبة سعر الذهب والمصنعية على أدواتك — أداتك الشاملة لمتابعة أسعار الذهب الحية بالدولار والريال والجنيه، وحساب المصنعية، وتقدير الزكاة. سواء كنت تشتري ذهب في الرياض أو تستثمر في سبائك أو تتابع السعر في القاهرة، احصل على حسابات دقيقة فورية بناءً على بيانات السوق العالمية من LBMA.",
  "حاسبة المصنعية هي الميزة الأبرز: أدخل الوزن والعيار والسعر الذي عرضه التاجر — أداتنا تحسب فوراً قيمة الذهب الخام والضريبة (15% عادية أو 5% للسبائك) والمصنعية لكل جرام. نظام تقييم ذكي يخبرك هل السعر تنافسي، معقول، يحتاج مقارنة، أو يحتاج تفاوض — لتمكينك من قرار شراء واعٍ.",
  "تابع اتجاه سعر الذهب لآخر 30 يوماً من خلال الرسم البياني للتاريخ. استخدم حاسبة الزكاة لتحديد زكاة الذهب السنوية الواجبة (2.5% من القيمة السوقية). كل الحسابات تراعي أعراف السوق المحلي: الريال مربوط عند 3.75/دولار، وسعر الجنيه في مصر محسوب على دولار الصاغة التقديري وليس سعر البنك وحده.",
];

// ─── Price Badge ──────────────────────────────────────────
function PriceBadge({ label, symbol, value, color }: { label: string; symbol: string; value: number; color: string }) {
  return (
    <div className={`rounded-xl p-4 text-center border ${color}`}>
      <p className="text-xs font-medium opacity-70 mb-1">{label}</p>
      <p className="text-xl font-extrabold tracking-tight" dir="ltr">{symbol}{fmt(value)}</p>
      <p className="text-[10px] opacity-50">للجرام عيار 24</p>
    </div>
  );
}

// ─── MiniChart ────────────────────────────────────────────
function MiniChart({ data }: { data: HistoryEntry[] }) {
  if (!data.length) return null;
  const prices = data.map((d) => d.price);
  const max = Math.max(...prices);
  const min = Math.min(...prices);
  const range = max - min || 1;
  const recent = data.slice(-14);
  return (
    <div className="flex items-end gap-1 h-32 mt-2" dir="ltr">
      {recent.map((d, i) => {
        const heightPct = ((d.price - min) / range) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div className="w-full rounded-t bg-gradient-to-t from-amber-500 to-yellow-400" style={{ height: `${Math.max(heightPct, 5)}%` }} title={`${d.date}: $${fmt(d.price)}`} />
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────
export default function Client() {
  const [price, setPrice] = useState<GoldPrice | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currency, setCurrency] = useState<Currency>("sar");
  const [activeTab, setActiveTab] = useState<TabType>("price");
  const [loading, setLoading] = useState(true);
  const [hLoading, setHLoading] = useState(false);

  // Craftsmanship
  const [cWeight, setCWeight] = useState("");
  const [cKarat, setCKarat] = useState("21");
  const [cDealerPrice, setCDealerPrice] = useState("");
  const [cImported, setCImported] = useState(false);
  const [cResult, setCResult] = useState<{ rawValue: number; tax: number; makingCharge: number; makingPerGram: number; verdict: string; verdictColor: string } | null>(null);

  // Zakat
  const [zWeight, setZWeight] = useState("");
  const [zKarat, setZKarat] = useState("24");
  const [zResult, setZResult] = useState<{ goldValue: number; zakatDue: number } | null>(null);

  const fetchPrice = async () => {
    try {
      const res = await fetch("/api/gold-price", { signal: AbortSignal.timeout(8000) });
      if (res.ok) setPrice(await res.json());
    } catch {} finally { setLoading(false); }
  };

  const fetchHistory = async () => {
    if (history.length > 0) return;
    setHLoading(true);
    try {
      const res = await fetch("/api/gold-price/history", { signal: AbortSignal.timeout(8000) });
      if (res.ok) setHistory(await res.json());
    } catch {} finally { setHLoading(false); }
  };

  useEffect(() => {
    fetchPrice();
    const interval = setInterval(fetchPrice, 120_000);
    return () => clearInterval(interval);
  }, []);

  const calcCraftsmanship = () => {
    const weight = parseFloat(cWeight);
    const karat = parseInt(cKarat);
    const dealerPrice = parseFloat(cDealerPrice);
    if (!weight || !dealerPrice || weight <= 0 || dealerPrice <= 0) return;
    const p = price!;
    const perGramUsd = p.pricePerGram24k.usd * (karat / 24);
    const rawValue = perGramUsd * weight;
    const taxRate = karat === 24 ? BULLION_TAX : TAX_RATE;
    const tax = rawValue * taxRate;
    const makingCharge = dealerPrice - rawValue - tax;
    const makingPerGram = makingCharge / weight;
    let adj = makingPerGram;
    if (cImported) adj /= 1.46;
    if (weight < 3) adj /= 1.3;
    else if (weight < 10) adj /= 1.15;
    let verdict: string, verdictColor: string;
    if (adj <= THRESHOLD_COMPETITIVE) { verdict = "✅ تنافسي — سعر ممتاز"; verdictColor = "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]"; }
    else if (adj <= THRESHOLD_FAIR) { verdict = "👍 معقول — سعر مناسب"; verdictColor = "text-blue-700 bg-[#F5EDE0] border-[#D4C5A9]"; }
    else if (adj <= THRESHOLD_COMPARE) { verdict = "🔍 يحتاج مقارنة — تسوق أكثر"; verdictColor = "text-[#C8954A] bg-[#F5EDE0] border-[#D4C5A9]"; }
    else { verdict = "💬 يحتاج تفاوض — هامش ربح مرتفع"; verdictColor = "text-red-700 bg-red-50 border-red-200"; }
    setCResult({ rawValue, tax, makingCharge, makingPerGram, verdict, verdictColor });
  };

  const calcZakat = () => {
    const weight = parseFloat(zWeight);
    const karat = parseInt(zKarat);
    if (!weight || weight <= 0) return;
    const p = price!;
    const perGramUsd = p.pricePerGram24k.usd * (karat / 24);
    const goldValue = perGramUsd * weight;
    const nisab = p.pricePerGram24k.usd * 85;
    const zakatDue = goldValue >= nisab ? goldValue * 0.025 : 0;
    setZResult({ goldValue, zakatDue });
  };

  const cur = CURRENCY_META[currency];
  const symbol = cur.symbol;
  const showPrice = (v: { usd: number; sar: number; egp: number }) => {
    if (currency === "sar") return v.sar;
    if (currency === "egp") return v.egp;
    return v.usd;
  };

  return (
    <>
      <StructuredData data={howToSchema("كيفية استخدام حاسبة الذهب والمصنعية", "أداة مجانية بالكامل. تعمل مباشرة في المتصفح بدون تسجيل.", [{ name: "عرض السعر الحي", text: "شاهد سعر الذهب عيار 24 بالدولار والريال والجنيه" }, { name: "فحص جميع العيارات", text: "شاهد أسعار الجرام لعيارات 24 و22 و21 و18" }, { name: "حساب المصنعية", text: "أدخل الوزن والعيار وسعر التاجر لتحصل على المصنعية والتقييم" }, { name: "حساب الزكاة", text: "أدخل وزن الذهب والعيار لمعرفة الزكاة المستحقة" }], "أقل من دقيقة", "ar")} />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      <StructuredData data={breadcrumbSchema([{"name":"الرئيسية","url":"https://adwatak.cloud/"},{"name":"الحاسبات المالية","url":"https://adwatak.cloud/category/calculators"},{"name":"حاسبة الذهب","url":"https://adwatak.cloud/tools/gold-calculator"}])} /><Breadcrumb category="حاسبات مالية" categorySlug="calculators" toolName="حاسبة الذهب" />

      <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">🥇 حاسبة سعر الذهب والمصنعية</h1>
        <p className="text-sm text-[#8B7355] mb-2">أسعار الذهب الحية، تحليل المصنعية، وحساب الزكاة</p>
        <p className="text-xs text-[#8B7355] mb-6 leading-6">
          تابع السعر اللحظي حسب السوق:{" "}
          <a href="/gold-price/egypt" className="font-bold text-[#0C5A46] underline underline-offset-4">سعر الذهب اليوم في مصر</a>
          {" · "}
          <a href="/gold-price/saudi-arabia" className="font-bold text-[#0C5A46] underline underline-offset-4">سعر الذهب اليوم في السعودية</a>
          {" · "}
          <a href="/gold-price/uae" className="font-bold text-[#0C5A46] underline underline-offset-4">سعر الذهب اليوم في الإمارات</a>
        </p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-[#E8DCC7] pb-2 overflow-x-auto">
          {[
            { id: "price" as TabType, label: "📊 السعر الحي" },
            { id: "craftsmanship" as TabType, label: "🔧 المصنعية" },
            { id: "zakat" as TabType, label: "🕌 زكاة الذهب" },
            { id: "history" as TabType, label: "📈 تاريخ الأسعار" },
          ].map((tab) => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id); if (tab.id === "history") fetchHistory(); }}
              className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none whitespace-nowrap ${activeTab === tab.id ? "bg-[#C8954A] text-white" : "bg-gray-100 text-[#8B7355] hover:bg-[#E8DCC7]"}`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Currency Toggle */}
        <div className="flex gap-2 mb-6">
          {(["usd", "sar", "egp"] as Currency[]).map((c) => (
            <button key={c} onClick={() => setCurrency(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border-none ${currency === c ? "bg-[#C8954A] text-white" : "bg-gray-100 text-[#8B7355] hover:bg-[#E8DCC7]"}`}>
              {CURRENCY_META[c].label}
            </button>
          ))}
        </div>

        {/* TAB: Live Price */}
        {activeTab === "price" && (
          <div>
            {loading ? (
              <div className="text-center py-10 text-[#A09080] text-sm">جاري تحميل الأسعار...</div>
            ) : price ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <PriceBadge label="عيار 24 / جرام" symbol={symbol} value={showPrice(price.pricePerGram24k)} color="border-[#D4C5A9] bg-[#F5EDE0] text-[#3D2B1F]" />
                  <PriceBadge label="الأونصة (عيار 24)" symbol="$" value={price.priceUsdPerOz} color="border-[#D4C5A9] bg-[#F5EDE0] text-[#3D2B1F]" />
                  <PriceBadge label="الأونصة ← ريال" symbol="﷼" value={price.priceUsdPerOz * price.fx.usdToSar} color="border-[#A5D6A7] bg-[#E8F5E9] text-[#1B5E20]" />
                </div>

                <h2 className="text-base sm:text-lg font-bold mb-3">💎 سعر الجرام حسب العيار</h2>
                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-[#D4C5A9]">
                        <th className="text-right py-2 font-semibold">العيار</th>
                        <th className="text-right py-2 font-semibold">النقاء</th>
                        <th className="text-left py-2 font-semibold">دولار</th>
                        <th className="text-left py-2 font-semibold">ريال</th>
                        <th className="text-left py-2 font-semibold">جنيه</th>
                      </tr>
                    </thead>
                    <tbody>
                      {price.karatPrices.map((k) => (
                        <tr key={k.karat} className="border-b border-[#E8DCC7]">
                          <td className="py-2 font-bold text-right">{k.karat}K</td>
                          <td className="py-2 text-[#8B7355] text-right">{k.karat === 24 ? "99.9%" : k.karat === 22 ? "91.7%" : k.karat === 21 ? "87.5%" : "75%"}</td>
                          <td className="py-2 text-left font-mono" dir="ltr">${fmt(k.usd)}</td>
                          <td className="py-2 text-left font-mono" dir="ltr">﷼{fmt(k.sar)}</td>
                          <td className="py-2 text-left font-mono" dir="ltr">ج.م{fmt(k.egp)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-[#A09080]" dir="ltr">
                  آخر تحديث: {new Date(price.updatedAt).toLocaleString("ar-SA")} · الدولار = {price.fx.usdToSar} ريال /{" "}
                  {fmt(price.fx.bankUsdToEgp ?? price.fx.usdToEgp)} جنيه بنك /{" "}
                  {fmt(price.fx.usdToEgp)} جنيه صاغة
                </p>
              </>
            ) : (
              <div className="text-center py-10 text-red-400 text-sm">⚠️ فشل تحميل الأسعار. تحقق من اتصالك.</div>
            )}
          </div>
        )}

        {/* TAB: Craftsmanship */}
        {activeTab === "craftsmanship" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">أدخل السعر الذي عرضه التاجر — سنحسب قيمة الذهب الخام والضريبة والمصنعية، ثم نعطي تقييماً.</p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">الوزن (جرام)</label>
                <input type="number" value={cWeight} onChange={(e) => setCWeight(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none" placeholder="21.5" min="0" step="0.01" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">العيار</label>
                <select value={cKarat} onChange={(e) => setCKarat(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white">
                  <option value="24">24K (99.9%)</option>
                  <option value="22">22K (91.7%)</option>
                  <option value="21">21K (87.5%)</option>
                  <option value="18">18K (75%)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">السعر الإجمالي من التاجر ($)</label>
                <input type="number" value={cDealerPrice} onChange={(e) => setCDealerPrice(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none" placeholder="1250" min="0" step="0.01" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">نوع القطعة</label>
                <select value={cImported ? "imported" : "local"} onChange={(e) => setCImported(e.target.value === "imported")} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white">
                  <option value="local">محلي</option>
                  <option value="imported">مستورد (+46%)</option>
                </select>
              </div>
            </div>
            <button onClick={calcCraftsmanship} disabled={!price} className="bg-[#C8954A] text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              {price ? "تحليل السعر" : "جاري تحميل بيانات الأسعار..."}
            </button>

            {cResult && price && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">قيمة الذهب الخام</p>
                    <p className="text-lg font-extrabold" dir="ltr">${fmt(cResult.rawValue)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">الضريبة ({parseInt(cKarat) === 24 ? "5" : "15"}%)</p>
                    <p className="text-lg font-extrabold" dir="ltr">${fmt(cResult.tax)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">المصنعية</p>
                    <p className="text-lg font-extrabold text-[#C8954A]" dir="ltr">${fmt(cResult.makingCharge)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">المصنعية لكل جرام</p>
                    <p className="text-lg font-extrabold text-[#C8954A]" dir="ltr">${fmt(cResult.makingPerGram)}</p>
                  </div>
                </div>
                <div className={`rounded-xl p-4 border ${cResult.verdictColor}`}>
                  <p className="font-bold text-sm">{cResult.verdict}</p>
                  <p className="text-xs opacity-70 mt-1">الحدود: تنافسي &lt;$45 · معقول $45-75 · مقارنة $75-110 · تفاوض &gt;$110</p>
                </div>
                <details className="text-xs text-[#A09080] mt-2">
                  <summary className="cursor-pointer font-semibold">كيف يتم الحساب</summary>
                  <div className="mt-2 space-y-1">
                    <p>الخام = {cWeight}جم × {cKarat}K × (العيار/24) = ${fmt(cResult.rawValue)}</p>
                    <p>الضريبة = {parseInt(cKarat) === 24 ? "5%" : "15%"} من الخام = ${fmt(cResult.tax)}</p>
                    <p>المصنعية = ${fmt(parseFloat(cDealerPrice))} (التاجر) − ${fmt(cResult.rawValue)} (خام) − ${fmt(cResult.tax)} (ضريبة) = ${fmt(cResult.makingCharge)}</p>
                    {cImported && <p>تسوية للمستورد: ×1.46</p>}
                    {parseFloat(cWeight) < 3 && <p>تسوية للقطعة الصغيرة (&lt;3جم): ×1.3</p>}
                    {parseFloat(cWeight) >= 3 && parseFloat(cWeight) < 10 && <p>تسوية للقطعة الصغيرة (&lt;10جم): ×1.15</p>}
                  </div>
                </details>
              </div>
            )}
          </div>
        )}

        {/* TAB: Zakat */}
        {activeTab === "zakat" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">احسب زكاة الذهب السنوية المستحقة (2.5% من القيمة، إذا تجاوز النصاب).</p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">وزن الذهب (جرام)</label>
                <input type="number" value={zWeight} onChange={(e) => setZWeight(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none" placeholder="100" min="0" step="0.1" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">العيار</label>
                <select value={zKarat} onChange={(e) => setZKarat(e.target.value)} className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white">
                  <option value="24">24K (99.9%)</option>
                  <option value="22">22K (91.7%)</option>
                  <option value="21">21K (87.5%)</option>
                  <option value="18">18K (75%)</option>
                </select>
              </div>
            </div>
            <button onClick={calcZakat} disabled={!price} className="bg-[#C8954A] text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed">
              حساب الزكاة
            </button>
            {zResult && price && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">القيمة السوقية للذهب</p>
                    <p className="text-lg font-extrabold" dir="ltr">${fmt(zResult.goldValue)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#C8954A] mb-1">الزكاة المستحقة (2.5%)</p>
                    <p className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">{zResult.zakatDue > 0 ? `$${fmt(zResult.zakatDue)}` : "أقل من النصاب"}</p>
                  </div>
                </div>
                {zResult.zakatDue > 0 ? (
                  <p className="text-xs text-[#A09080]" dir="ltr">النصاب: ~85 جرام عيار 24 = ${fmt(price.pricePerGram24k.usd * 85)}. قيمة ذهبك (${fmt(zResult.goldValue)}) تتجاوز النصاب — الزكاة واجبة.</p>
                ) : (
                  <p className="text-xs text-[#A09080]" dir="ltr">قيمة ذهبك أقل من النصاب (~85 جرام عيار 24 = ${fmt(price.pricePerGram24k.usd * 85)}). لا زكاة واجبة.</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB: History */}
        {activeTab === "history" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">اتجاه سعر الذهب لآخر 30 يوماً (عيار 24، دولار للجرام).</p>
            {hLoading ? (
              <div className="text-center py-10 text-[#A09080] text-sm">جاري تحميل التاريخ...</div>
            ) : history.length > 0 ? (
              <>
                <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9] mb-4">
                  <MiniChart data={history} />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                  <div className="bg-[#F5EDE0] rounded-xl p-3 text-center border border-[#D4C5A9]">
                    <p className="text-xs text-[#C8954A] mb-1">متوسط 7 أيام</p>
                    <p className="text-lg font-extrabold text-[#3D2B1F]" dir="ltr">${fmt(history.slice(-7).reduce((s, d) => s + d.price, 0) / Math.min(7, history.length))}</p>
                  </div>
                  <div className="bg-[#E8F5E9] rounded-xl p-3 text-center border border-[#A5D6A7]">
                    <p className="text-xs text-[#388E3C] mb-1">متوسط 30 يوم</p>
                    <p className="text-lg font-extrabold text-[#1B5E20]" dir="ltr">${fmt(history.reduce((s, d) => s + d.price, 0) / history.length)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-3 text-center border border-[#D4C5A9]">
                    <p className="text-xs text-purple-600 mb-1">الاتجاه</p>
                    <p className="text-lg font-extrabold text-[#3D2B1F]">
                      {history.length >= 2 && history[history.length - 1].price > history[0].price ? "📈 صاعد" : "📉 هابط"}
                    </p>
                  </div>
                </div>
                <div className="max-h-40 overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-[#D4C5A9]">
                        <th className="text-right py-1 font-semibold">التاريخ</th>
                        <th className="text-left py-1 font-semibold">السعر (عيار24/جرام USD)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...history].reverse().map((d) => (
                        <tr key={d.date} className="border-b border-[#E8DCC7]">
                          <td className="py-1 text-[#8B7355] text-right">{d.date}</td>
                          <td className="py-1 text-left font-mono" dir="ltr">${fmt(d.price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="text-center py-10 text-[#A09080] text-sm">لا توجد بيانات تاريخية متاحة.</div>
            )}
          </div>
        )}
      </div>

      <SEOContent content={seoContent} lang="ar" />
      <FAQSection faqs={faqs} lang="ar" />
      <RelatedTools tools={relatedTools} lang="ar" />
      <ShareButtons />

      <StructuredData data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))} />
    </>
  );
}
