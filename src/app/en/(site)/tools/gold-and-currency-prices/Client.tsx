"use client";

import { useState, useEffect } from "react";
import StructuredData, {
  toolSchema,
  faqSchema,
  breadcrumbSchema,
  howToSchema,
} from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number, digits = 2) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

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
  fx: {
    usdToSar: number;
    usdToEgp: number;
    bankUsdToEgp?: number;
    goldPremiumEgp?: number;
  };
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

const CURRENCY_META: Record<string, { name: string; symbol: string }> = {
  egp: { name: "Egyptian Pound", symbol: "EGP" },
  sar: { name: "Saudi Riyal", symbol: "SAR" },
  aed: { name: "UAE Dirham", symbol: "AED" },
  kwd: { name: "Kuwaiti Dinar", symbol: "KWD" },
  qar: { name: "Qatari Riyal", symbol: "QAR" },
  jod: { name: "Jordanian Dinar", symbol: "JOD" },
  mad: { name: "Moroccan Dirham", symbol: "MAD" },
  dzd: { name: "Algerian Dinar", symbol: "DZD" },
  tnd: { name: "Tunisian Dinar", symbol: "TND" },
  iqd: { name: "Iraqi Dinar", symbol: "IQD" },
  try: { name: "Turkish Lira", symbol: "TRY" },
  eur: { name: "Euro", symbol: "EUR" },
  gbp: { name: "British Pound", symbol: "GBP" },
  idr: { name: "Indonesian Rupiah", symbol: "IDR" },
};

const faqs = [
  {
    question: "How is today's gold price calculated?",
    answer:
      "The global ounce price comes from the London bullion market (LBMA) through a direct API, then converts to a per-gram price by dividing by 31.1035 and multiplying by karat ÷ 24. The local currency conversion uses the current exchange rate; the table is a reference, not a dealer quote.",
  },
  {
    question: "Where do the currency rates in the table come from?",
    answer:
      "Exchange rates are pulled from the open currency-api database, which aggregates central bank and market data and updates daily. The numbers mean how many units of that currency equal 1 US Dollar.",
  },
  {
    question: "Why does the price keep changing?",
    answer:
      "Gold moves every second during global trading hours, and exchange rates shift all day. This page refreshes automatically every two minutes, and you can refresh manually at any time.",
  },
  {
    question: "Does the buy/sell spread matter?",
    answer:
      "Yes, this is called the spread. When selling second-hand gold, a dealer typically pays 2-3% below the quoted price, and buying new jewellery adds a making charge. Use the karat tab and multiply the gram price by your weight to estimate a piece's value, then subtract the spread when selling.",
  },
  {
    question: "Are these prices accurate enough for trading?",
    answer:
      "The figures are reliable for estimating, comparing and daily tracking, but they are not financial advice. Investment decisions and the final price at a dealer vary by shop, location and market conditions — verify with a trusted source before any large transaction.",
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
    }, 120000);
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

  const bestRate = history.length ? Math.max(...history.map((h) => h.price)) : 0;
  const worstRate = history.length ? Math.min(...history.map((h) => h.price)) : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData
        data={howToSchema(
          "How to track gold and currency prices",
          "A free tool that runs directly in your browser with no registration.",
          [
            { name: "Check the live gold price", text: "See the per-gram price for 24, 22, 21 and 18 karat in the supported currencies" },
            { name: "Review the currency table", text: "Switch to the currency tab to compare world currencies against the US Dollar" },
            { name: "Follow the trend", text: "Open the price history tab to see how the per-gram price moved over the last month" },
          ],
          "under a minute",
          "en"
        )}
      />

      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: "https://adwatak.cloud/en" },
          { name: "Financial Tools", url: "https://adwatak.cloud/en/category/calculators" },
          { name: "Gold & Currency Prices Today", url: "https://adwatak.cloud/en/tools/gold-and-currency-prices" },
        ])}
      />

      <Breadcrumb category="Financial Tools" categorySlug="calculators" toolName="Gold &amp; Currency Prices Today" lang="en" />

      <header className="mb-6">
        <h1 className="text-2xl font-extrabold mb-1">📈 Gold &amp; Currency Prices Today</h1>
        <p className="text-sm text-[#6B5A45]">
          Live gold prices in USD, SAR and EGP, plus a table of Arab and world currency rates — refreshed automatically.
        </p>
      </header>

      <div className="flex gap-2 mb-6 border-b border-[#E8DCC7] pb-2 overflow-x-auto">
        {[
          { id: "gold" as TabType, label: "🥇 Gold Prices" },
          { id: "currency" as TabType, label: "💱 Currency Rates" },
          { id: "history" as TabType, label: "📊 Price History" },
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

      {activeTab === "gold" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">Loading prices...</div>
          ) : gold ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">21K per gram (EGP)</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">{fmt(gram21, 0)}</div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-4 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">Ounce (USD)</div>
                  <div className="text-xl font-extrabold text-[#3D2B1F]" dir="ltr">${fmt(gold.priceUsdPerOz, 2)}</div>
                </div>
                <div className="rounded-xl border border-[#A5D6A7] bg-[#E8F5E9] p-4 text-center">
                  <div className="text-xs text-[#1B5E20] mb-1">Gold coin 21K (EGP)</div>
                  <div className="text-xl font-extrabold text-[#1B5E20]" dir="ltr">{fmt(coin21, 0)}</div>
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-bold mb-3">💎 Price per gram by karat</h2>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#D4C5A9]">
                      <th className="text-left py-2 font-semibold">Karat</th>
                      <th className="text-left py-2 font-semibold">Purity</th>
                      <th className="text-right py-2 font-semibold">USD</th>
                      <th className="text-right py-2 font-semibold">SAR</th>
                      <th className="text-right py-2 font-semibold">EGP</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gold.karatPrices.map((k) => (
                      <tr key={k.karat} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold">{k.karat}K</td>
                        <td className="py-2 text-[#6B5A45]">
                          {k.karat === 24 ? "99.9%" : k.karat === 22 ? "91.7%" : k.karat === 21 ? "87.5%" : "75%"}
                        </td>
                        <td className="py-2 text-right font-mono" dir="ltr">${fmt(k.usd)}</td>
                        <td className="py-2 text-right font-mono" dir="ltr">{fmt(k.sar)}</td>
                        <td className="py-2 text-right font-mono" dir="ltr">{fmt(k.egp, 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-[#A09080] mb-6">
                Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleTimeString("en-GB") : "—"} · FX: 1 USD ={" "}
                <span dir="ltr">{fmt(gold.fx.usdToSar)}</span> SAR /{" "}
                <span dir="ltr">{fmt(gold.fx.bankUsdToEgp ?? gold.fx.usdToEgp)}</span>{" "}
                EGP bank / <span dir="ltr">{fmt(gold.fx.usdToEgp)}</span> EGP gold market
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">
              ⚠️ Could not load prices. Check your connection and refresh.
            </div>
          )}
        </div>
      )}

      {activeTab === "currency" && (
        <div>
          {loading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">Loading exchange rates...</div>
          ) : fx ? (
            <>
              <p className="text-xs text-[#6B5A45] mb-3">
                Each figure is how many units of that currency equal <strong>1 US Dollar</strong> · data date{" "}
                <span dir="ltr">{fx.date}</span>
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#D4C5A9]">
                      <th className="text-left py-2 font-semibold">Currency</th>
                      <th className="text-left py-2 font-semibold">Code</th>
                      <th className="text-right py-2 font-semibold">Per 1 USD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fx.rates.map((r) => (
                      <tr key={r.code} className="border-b border-[#E8DCC7]">
                        <td className="py-2 font-bold">{CURRENCY_META[r.code]?.name || r.code.toUpperCase()}</td>
                        <td className="py-2 text-[#6B5A45]">{CURRENCY_META[r.code]?.symbol || "—"}</td>
                        <td className="py-2 text-right font-mono" dir="ltr">{fmt(r.rate, r.rate > 100 ? 2 : 4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#A09080] mt-4">
                Auto-refreshed every two minutes · Need a specific amount? Use the{" "}
                <a href="/en/tools/currency-converter" className="text-[#8B5E1F] font-semibold">
                  currency converter
                </a>{" "}
                to convert between any two currencies.
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-red-400 text-sm">
              ⚠️ Could not load exchange rates. Try refreshing the page.
            </div>
          )}
        </div>
      )}

      {activeTab === "history" && (
        <div>
          {hLoading ? (
            <div className="text-center py-10 text-[#A09080] text-sm">Loading price history...</div>
          ) : history.length ? (
            <>
              <div className="grid grid-cols-3 gap-3 mb-5">
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">Highest</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{fmt(bestRate, 0)}</div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">Lowest</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{fmt(worstRate, 0)}</div>
                </div>
                <div className="rounded-xl border border-[#D4C5A9] bg-[#F5EDE0] p-3 text-center">
                  <div className="text-xs text-[#6B5A45] mb-1">Days</div>
                  <div className="text-base font-extrabold text-[#3D2B1F]" dir="ltr">{history.length}</div>
                </div>
              </div>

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
                Movement of 24K gold per gram in Saudi Riyal — last 30 days · Range:{" "}
                <span dir="ltr">{fmt(bestRate - worstRate, 1)}</span> SAR
              </p>
            </>
          ) : (
            <div className="text-center py-10 text-[#A09080] text-sm">No price history available right now.</div>
          )}
        </div>
      )}

      <ShareButtons
        url="https://adwatak.cloud/en/tools/gold-and-currency-prices"
        title="Gold & Currency Prices Today"
        lang="en"
      />

      <FAQSection faqs={faqs} lang="en" />

      <SEOContent
        lang="en"
        content={[
          "Tracking gold and currency prices is one of the most repeated daily tasks across the Arab world — whether you trade in the gold souk, invest in bullion, travel and need the exchange rate before converting, or receive a remittance in dollars and want to know what it is worth locally. This page combines both in one place with automatic refreshing, instead of switching between several sites and reading stale numbers.",
          "The gold section shows the per-gram price for every traded karat — 24, 22, 21 and 18 — in three currencies in the same table: US Dollar (the global price), Saudi Riyal (pegged at 3.75) and Egyptian Pound (at the live exchange rate). You also get the ounce price and the price of the 21-karat gold coin, which is how the local market actually trades.",
          "The currency section shows exchange rates against the US Dollar for the currencies the tool supports, including major global currencies. The table is a reference and updates automatically.",
          "The history section shows how the per-gram price moved over the past thirty days with its high and low, so you can judge whether it is a good time to buy or better to wait. Note that the gap between dealer buy and sell prices — the making charge — runs about 2 to 3 percent on second-hand gold, and more on new jewellery.",
          "The page refreshes its figures automatically every two minutes. The numbers are for estimating and daily comparison and are not financial advice; your final price is set by the dealer. To value a specific piece by weight and making charge, and to work out the zakat due on it, use the gold calculator.",
        ]}
      />

      <RelatedTools
        tools={[
          { title: "Gold Calculator", href: "/en/tools/gold-calculator", icon: "🥇", desc: "Gold value, making charge and zakat" },
          { title: "Currency Converter", href: "/en/tools/currency-converter", icon: "💱", desc: "Convert between any two currencies" },
          { title: "Loan Calculator", href: "/en/tools/loan-calculator", icon: "🏦", desc: "Instalments and interest" },
          { title: "Zakat Calculator", href: "/en/tools/zakat-calculator", icon: "🕌", desc: "Zakat on wealth and gold" },
          { title: "Age Calculator", href: "/en/tools/age-calculator", icon: "🎂", desc: "Your age in detail" },
          { title: "Hijri Converter", href: "/en/tools/hijri-converter", icon: "🌙", desc: "Hijri and Gregorian dates" },
        ]}
        lang="en"
      />
    </div>
  );
}
