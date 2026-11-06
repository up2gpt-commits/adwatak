"use client";

import { useState, useEffect } from "react";
import StructuredData, {
  toolSchema,
  faqSchema,
  breadcrumbSchema,
  howToSchema,
} from "../../../components/StructuredData";
import Breadcrumb from "../../../components/Breadcrumb";
import ShareButtons from "../../../components/ShareButtons";
import FAQSection from "../../../components/FAQSection";
import RelatedTools from "../../../components/RelatedTools";
import SEOContent from "../../../components/SEOContent";

function fmt(n: number, digits = 2) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

// ─── Types ─────────────────────────────────────────────────
interface KaratPrice {
  karat: number;
  usd: number;
  sar: number;
  egp: number;
}

interface GoldData {
  priceUsdPerOz: number;
  pricePerGram24k: { usd: number; sar: number; egp: number };
  karatPrices: KaratPrice[];
  fx: { usdToSar: number; usdToEgp: number };
  updatedAt: string;
}

interface RateRow {
  code: string;
  rate: number;
}

interface FxData {
  base: string;
  date: string;
  rates: RateRow[];
  updatedAt: string;
}

interface HistoryEntry {
  date: string;
  price: number;
}

type TabType = "gold" | "currency" | "history";

const CURRENCY_META: Record<string, { nameAr: string; symbol: string }> = {
  egp: { nameAr: "جنيه مصري", symbol: "ج.م" },
  sar: { nameAr: "ريال سعودي", symbol: "ر.س" },
  aed: { nameAr: "درهم إماراتي", symbol: "د.إ" },
  kwd: { nameAr: "دينار كويتي", symbol: "د.ك" },
  qar: { nameAr: "ريال قطري", symbol: "ر.ق" },
  jod: { nameAr: "دينار أردني", symbol: "د.أ" },
  mad: { nameAr: "درهم مغربي", symbol: "د.م" },
  dzd: { nameAr: "دينار جزائري", symbol: "د.ج" },
  tnd: { nameAr: "دينار تونسي", symbol: "د.ت" },
  iqd: { nameAr: "دينار عراقي", symbol: "د.ع" },
  try: { nameAr: "ليرة تركية", symbol: "₺" },
  eur: { nameAr: "يورو", symbol: "€" },
  gbp: { nameAr: "جنيه إسترليني", symbol: "£" },
  idr: { nameAr: "روبية إندونيسية", symbol: "Rp" },
};

const KARAT_CURRENCY: ("usd" | "sar" | "egp")[] = ["usd", "sar", "egp"];
const KARAT_LABEL: Record<string, string> = {
  usd: "دولار",
  sar: "ريال",
  egp: "جنيه",
};
const KARAT_SYMBOL: Record<string, string> = {
  usd: "$",
  sar: "ر.س",
  egp: "ج.م",
};

const GOLD_XAU = 31.1035;

const faqs = [
  {
    question: "كيف يتم حساب سعر الذهب اليوم؟",
    answer:
      "السعر العالمي للأونصة يأتي لحظياً من سوق لندن (LBMA) عبر واجهة برمجية مباشرة، ثم يُحوَّل إلى سعر الجرام بالقسمة على 31.1035 ومن ثم ضربه في العيار ÷ 24. أما التحويل للريال فبسعر الصرف الثابت 3.75، وللجنيه المصري بسعر الصرف الحي.",
  },
  {
    question: "ما مصدر أسعار العملات في الجدول؟",
    answer:
      "أسعار الصرف مسحوبة من قاعدة بيانات currency-api المفتوحة التي تجمع أسعار البنوك المركزية وبيانات السوق، وتُحدَّث يومياً. الأرقام تعني كم وحدة من العملة الأجنبية تساوي 1 دولار أمريكي.",
  },
  {
    question: "لماذا يتغير السعر عندي كل فترة؟",
    answer:
      "سعر الذهب يتغير كل ثانية خلال ساعات التداول العالمية، وأسعار الصرف تتحرك طوال اليوم. تحدّث الصفحة تلقائياً كل دقيقتين لتحصل على أحدث رقم، ويمكنك الضغط على زر التحديث يدوياً.",
  },
  {
    question: "هل الفرق بين سعر الشراء والبيع مهم؟",
    answer:
      "نعم، وهذا يسمى الفارق (Spread). عند بيع الذهب المستعمل يتلقى التاجر سعراً أقل بنحو 2-3% من السعر المعلن، وعند شراء المشغولات يضيف رسوم المصنعية. استخدم تبويب العيارات وضرب سعر الجرام في الوزن لتقدير قيمة قطعتك، واخصم الفارق عند البيع.",
  },
  {
    question: "هل الأسعار دقيقة بما يكفي للتداول؟",
    answer:
      "الأرقام موثوقة للتقدير والمقارنة والمتابعة اليومية، لكنها ليست نصيحة مالية. القرارات الاستثمارية والسعر النهائي للصاغة يختلفان حسب التاجر والموقع وحالة السوق، فتحقق من جهة موثوقة قبل أي معاملة كبيرة.",
  },
];

export default function Client() {
  const [gold, setGold] = useState<GoldData | null>(null);
  const [fx, setFx] = useState<FxData | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [hLoading, setHLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("gold");
  const [lastUpdated, setLastUpdated] = useState<string>("");

  async function fetchGold() {
    try {
      const r = await fetch("/api/gold-price", { cache: "no-store" });
      if (r.ok) setGold(await r.json());
    } catch {
      /* keep last known */
    }
  }

  async function fetchFx() {
    try {
      const r = await fetch("/api/exchange-rates", { cache: "no-store" });
      if (r.ok) setFx(await r.json());
    } catch {
      /* ignore */
    }
  }

  async function fetchHistory() {
    setHLoading(true);
    try {
      const r = await fetch("/api/gold-price/history", { cache: "no-store" });
      if (r.ok) setHistory(await r.json());
    } catch {
      /* ignore */
    } finally {
      setHLoading(false);
    }
  }

  useEffect(() => {
    let alive = true;
    (async () => {
      await Promise.all([fetchGold(), fetchFx()]);
      if (alive) {
        setLoading(false);
        setLastUpdated(new Date().toISOString());
      }
    })();
    const t = setInterval(() => {
      fetchGold();
      fetchFx();
      setLastUpdated(new Date().toISOString());
    }, 120000); // 2 minutes
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  useEffect(() => {
    if (activeTab === "history" && history.length === 0) fetchHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const gram21 = gold ? gold.pricePerGram24k.egp * (21 / 24) : 0;
  const ounceEgp = gold ? gold.priceUsdPerOz * gold.fx.usdToEgp : 0;
  const coin21 = gram21 * 8;

  const egpRow = fx?.rates.find((r) => r.code === "egp");
  const bestRate = history.length
    ? Math.max(...history.map((h) => h.price))
    : 0;
  const worstRate = history.length
    ? Math.min(...history.map((h) => h.price))
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6" dir="rtl">
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={howToSchema(
          "كيفية متابعة سعر الذهب وأسعار العملات",
          "أداة مجانية تعمل مباشرة في المتصفح بدون تسجيل.",
          [
            { name: "شاهد سعر الذهب الحي", text: "اطّلع على سعر الجرام بعيارات 24 و22 و21 و18 بالدولار والريال والجنيه" },
            { name: "راجع جدول العملات", text: "انتقل لتبويب أسعار العملات لمقارنة الجنيه المصري والريال والدرهم وغيرها مقابل الدولار" },
            { name: "تابع الاتجاه", text: "افتح تبويب تاريخ الأسعار لرؤية حركة سعر الجرام خلال الشهر الماضي" },
          ],
          "أقل من دقيقة",
          "ar"
        )}
      />

      <StructuredData
        data={breadcrumbSchema([
          { name: "الرئيسية", url: "https://adwatak.cloud" },
          { name: "أدوات مالية", url: "https://adwatak.cloud/category/calculators" },
          { name: "سعر الذهب والعملات اليوم", url: "https://adwatak.cloud/tools/gold-and-currency-prices" },
        ])}
      />

      <Breadcrumb category="أدوات مالية" categorySlug="calculators" toolName="سعر الذهب والعملات اليوم" lang="ar" />

      <header className="mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📈 سعر الذهب والعملات اليوم</h1>
        <p className="text-sm text-[#6B5A45]">
          أسعار حية للذهب بالدولار والريال والجنيه، وجدول أسعار العملات العربية والأجنبية — تحديث تلقائي.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-[#E8DCC7] pb-2 overflow-x-auto">
        {[
          { id: "gold" as TabType, label: "🥇 أسعار الذهب" },
          { id: "currency" as TabType, label: "💱 أسعار العملات" },
          { id: "history" as TabType, label: "📊 تاريخ الأسعار" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-[#C8954A] text-[#083B2E]"
                : "bg-gray-100 text-[#6B5A45] hover:bg-[#E8DCC7]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB: GOLD */}
      {activeTab === "gold" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">جاري تحميل الأسعار...</div>
          ) : gold ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">عيار 21 / جرام (جنيه)</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">
                    {fmt(gram21, 0)} ج.م
                  </div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">الأونصة (دولار)</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">
                    ${fmt(gold.priceUsdPerOz, 2)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#A5D6A7] bg-[#E8F5E9] p-4 text-center">
                  <div className="text-xs text-[#1B5E20] mb-1">جنيه الذهب عيار 21</div>
                  <div className="text-xl font-extrabold text-[#1B5E20]" dir="ltr">
                    {fmt(coin21, 0)} ج.م
                  </div>
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-bold mb-3">💎 سعر الجرام حسب العيار</h2>
              <div className="overflow-x-auto mb-4">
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
                    {gold.karatPrices.map((k) => (
                      <tr key={k.karat} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold text-right">{k.karat}K</td>
                        <td className="py-2 text-[#6B5A45] text-right">
                          {k.karat === 24 ? "99.9%" : k.karat === 22 ? "91.7%" : k.karat === 21 ? "87.5%" : "75%"}
                        </td>
                        <td className="py-2 text-left font-mono" dir="ltr">${fmt(k.usd)}</td>
                        <td className="py-2 text-left font-mono" dir="ltr">{fmt(k.sar)}</td>
                        <td className="py-2 text-left font-mono" dir="ltr">{fmt(k.egp, 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#A09080] mb-6">
                آخر تحديث: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString("en-GB") : "—"} · الصرف: 1 دولار ={" "}
                <span dir="ltr">{fmt(gold.fx.usdToSar)}</span> ريال /{" "}
                <span dir="ltr">{fmt(gold.fx.usdToEgp)}</span> جنيه
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">
              ⚠️ فشل تحميل الأسعار. تحقق من اتصالك ثم حدّث الصفحة.
            </div>
          )}
        </div>
      )}

      {/* TAB: CURRENCY */}
      {activeTab === "currency" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">جاري تحميل أسعار العملات...</div>
          ) : fx ? (
            <>
              <p className="text-xs text-[#6B5A45] mb-3">
                الأرقام تعني: كم وحدة من العملة تساوي <strong>1 دولار أمريكي</strong> · تاريخ البيانات{" "}
                <span dir="ltr">{fx.date}</span>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#D4C5A9]">
                      <th className="text-right py-2 font-semibold">العملة</th>
                      <th className="text-right py-2 font-semibold">الرمز</th>
                      <th className="text-left py-2 font-semibold">لكل 1 دولار</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fx.rates.map((r) => (
                      <tr key={r.code} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold text-right">
                          {CURRENCY_META[r.code]?.nameAr || r.code.toUpperCase()}
                        </td>
                        <td className="py-2 text-[#6B5A45] text-right">
                          {CURRENCY_META[r.code]?.symbol || "—"}
                        </td>
                        <td className="py-2 text-left font-mono" dir="ltr">
                          {fmt(r.rate, r.rate > 100 ? 2 : 4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#A09080] mt-4">
                يُحدَّث تلقائياً كل دقيقتين · لديك مبلغ بعملة أخرى؟ استخدم{" "}
                <a href="/tools/currency-converter" className="text-[#8B5E1F] font-semibold">
                  محوّل العملات
                </a>{" "}
                للتحويل بين أي عملتين.
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">
              ⚠️ فشل تحميل أسعار العملات. حاول تحديث الصفحة.
            </div>
          )}
        </div>
      )}

      {/* TAB: HISTORY */}
      {activeTab === "history" && (
        <div>
          {hLoading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">جاري تحميل تاريخ الأسعار...</div>
          ) : history.length ? (
            <>
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">أعلى سعر</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{fmt(bestRate, 0)}</div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">أدنى سعر</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{fmt(worstRate, 0)}</div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">عدد الأيام</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{history.length}</div>
                </div>
              </div>

              {/* Simple bar chart */}
              <div className="flex items-end gap-[2px] h-40 mb-4 border-b border-[#E8DCC7] pb-1">
                {history.slice(-30).map((h, i) => {
                  const span = bestRate - worstRate || 1;
                  const pct = ((h.price - worstRate) / span) * 80 + 20;
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-[#C8954A] rounded-t-sm min-w-[3px]"
                      style={{ height: `${pct}%` }}
                      title={`${h.date}: ${fmt(h.price, 1)}`}
                    />
                  );
                })}
              </div>
              <p className="text-xs text-[#A09080]">
                حركة سعر جرام الذهب عيار 24 بالريال السعودي — آخر 30 يوماً ·
                الفرق بين الأعلى والأدنى: <span dir="ltr">{fmt(bestRate - worstRate, 1)}</span> ريال
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-[#A09080] text-sm">
              لا يوجد تاريخ أسعار متاح حالياً.
            </div>
          )}
        </div>
      )}

      <ShareButtons
        url="https://adwatak.cloud/tools/gold-and-currency-prices"
        title="سعر الذهب والعملات اليوم"
        lang="ar"
      />

      <FAQSection faqs={faqs} lang="ar" />

      <SEOContent
        lang="ar"
        content={[
          "متابعة سعر الذهب وأسعار العملات من أكثر المهام اليومية تكراراً في المنطقة العربية، سواء كنت تاجراً في الصاغة، أو مستثمراً يشتري السبائك، أو مسافراً يحتاج معرفة سعر الصرف قبل التحويل، أو موظفاً يستلم تحويلاً بالدولار ويحتاج معرفة قيمته بالجنيه. الصفحة تجمع الأمرين في مكان واحد بتحديث تلقائي، بدلاً من التنقل بين عدة مواقع وقراءة أرقام قديمة.",
          "قسم الذهب يعرض سعر الجرام لجميع العيارات المتداولة — 24 و22 و21 و18 — بثلاث عملات في نفس الجدول: الدولار (السعر العالمي)، والريال السعودي (المربوط عند 3.75)، والجنيه المصري (بسعر الصرف الحي). تحصل أيضاً على سعر الأونصة، وسعر جنيه الذهب عيار 21 المكوّن من 8 جرامات، وهي الوحدات التي يتعامل بها السوق المصري فعلياً.",
          "قسم العملات يعرض أسعار الصرف مقابل الدولار الأميركي لعملات المنطقة: الجنيه المصري، والريال السعودي، والدرهم الإماراتي، والدينار الكويتي، والريال القطري، والدينار الأردني، والدرهم المغربي، والدينار الجزائري، والتونسي، والعراقي، إضافة إلى الليرة التركية واليورو والجنيه الإسترليني والروبية الإندونيسية.",
          "قسم التاريخ يعرض حركة سعر الجرام خلال الثلاثين يوماً الماضية مع أعلى وأدنى سعر، لتقرر بوعي هل الوقت مناسب للشراء أم الانتظار. لاحظ أن الفارق بين سعر الشراء والبيع لدى التجار — المعروف بالمصنعية — يُقدَّر بنحو 2 إلى 3 بالمئة على الذهب المستعمل، وأكثر على المشغولات الجديدة.",
          "تحدّث الصفحة أرقامها تلقائياً كل دقيقتين. الأرقام للتقدير والمقارنة اليومية وليست نصيحة مالية، والسعر النهائي لديك يحدده التاجر. لحساب قيمة قطعة محددة بوزنها ومصنعيتها واستخراج الزكاة الواجبة عليها، انتقل إلى حاسبة الذهب.",
        ]}
      />

      <RelatedTools
        tools={[
          { title: "حاسبة الذهب", href: "/tools/gold-calculator", icon: "🥇", desc: "قيمة الذهب والمصنعية والزكاة" },
          { title: "محوّل العملات", href: "/tools/currency-converter", icon: "💱", desc: "تحويل بين أي عملتين" },
          { title: "حاسبة القرض", href: "/tools/loan-calculator", icon: "🏦", desc: "الأقساط والفائدة" },
          { title: "حاسبة الزكاة", href: "/tools/zakat-calculator", icon: "🕌", desc: "زكاة المال والذهب" },
          { title: "حاسبة العمر", href: "/tools/age-calculator", icon: "🎂", desc: "عمرك بالتفصيل" },
          { title: "محوّل التاريخ", href: "/tools/hijri-converter", icon: "🌙", desc: "هجري وميلادي" },
        ]}
        lang="ar"
      />
    </div>
  );
}
