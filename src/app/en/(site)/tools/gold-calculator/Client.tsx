"use client";

import { useState, useEffect } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema, howToSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

function fmt(n: number) {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

function fmtCompact(n: number) {
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toFixed(2);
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
  usd: { symbol: "$", label: "USD" },
  sar: { symbol: "﷼", label: "SAR" },
  egp: { symbol: "E£", label: "EGP" },
};

const KARAT_META: Record<number, { purity: string; fraction: number }> = {
  24: { purity: "99.9%", fraction: 1 },
  22: { purity: "91.7%", fraction: 22 / 24 },
  21: { purity: "87.5%", fraction: 21 / 24 },
  18: { purity: "75%", fraction: 18 / 24 },
};

const TAX_RATE = 0.15; // 15% VAT
const BULLION_TAX = 0.05; // 5% for bullion
const RESALE_RATE = 0.97; // 97% of spot on resale

// Craftsmanship thresholds (per gram)
const THRESHOLD_COMPETITIVE = 45;
const THRESHOLD_FAIR = 75;
const THRESHOLD_COMPARE = 110;

const faqs = [
  {
    question: "How is the gold spot price calculated?",
    answer:
      "The spot price comes from international markets tracked by the London Bullion Market Association (LBMA). Our tool fetches live prices and converts them to USD, SAR (pegged at 3.75), and EGP (the Egyptian gold-market estimate: bank rate plus a small local premium). Per-gram USD = spot ÷ 31.1035 × (karat ÷ 24); SAR = that × 3.75.",
  },
  {
    question: "What is a craftsmanship (making) charge?",
    answer:
      "The making charge is the dealer's fee above the raw gold value. It covers labor, design, marketing, and profit. Our calculator compares the dealer's total price to the raw gold value to determine how much you're paying per gram in making charges — then tells you if it's competitive (<$45/g), fair ($45-75/g), needs comparison ($75-110/g), or needs negotiation (>$110/g).",
  },
  {
    question: "Why do imported pieces cost more?",
    answer:
      "Imported gold jewelry incurs additional import duties/taxes. Our calculator applies a 1.46× multiplier on the expected making charge for imported pieces. Small items under 3g get a 1.3× multiplier (higher labor per gram), and items under 10g get a 1.15× multiplier.",
  },
  {
    question: "What's the difference between 24K, 22K, 21K, and 18K?",
    answer:
      "24K is 99.9% pure gold — soft, not ideal for jewelry. 22K (91.7%) is common for coins and bars. 21K (87.5%) is popular in Gulf jewelry. 18K (75%) is standard worldwide for fine jewelry — harder and more durable. Lower karats mean less gold and more alloy metals.",
  },
  {
    question: "How to calculate gold Zakat?",
    answer:
      "Gold Zakat is 2.5% of the market value of gold you own (if it exceeds the Nisab threshold — ~85g of 24K gold). Our Zakat calculator helps: enter your gold weight and karat, and it shows the Zakat due. Zakat is payable on gold jewelry, coins, and bars you own for investment or savings.",
  },
  {
    question: "What affects gold prices daily?",
    answer:
      "Gold prices move with: US dollar strength (inverse correlation), interest rates (lower rates = higher gold), inflation expectations, geopolitical tensions, central bank buying/selling, and jewelry demand during wedding seasons. Our chart shows 30-day trends to help spot patterns.",
  },
];

const relatedTools = [
  { title: "Live Gold &amp; Currency Prices", icon: "📈", href: "/en/tools/gold-and-currency-prices" },
  { title: "Zakat Calculator", icon: "🕌", href: "/en/tools/zakat-calculator" },
  { title: "Currency Converter", icon: "💱", href: "/en/tools/currency-converter" },
  { title: "Profit Margin", icon: "📈", href: "/en/tools/profit-margin" },
  { title: "EMI Calculator", icon: "🏦", href: "/en/tools/installment-calculator" },
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Compound Interest", icon: "📊", href: "/en/tools/compound-interest" },
];

const seoContent = [
  "Welcome to the Gold Price & Craftsmanship Calculator on adwatak.cloud — your complete tool for tracking live gold prices in USD, SAR, and EGP, calculating making charges, and estimating Zakat. Whether you're buying jewelry in Riyadh, investing in gold bars, or checking today's rate in Cairo, get instant, accurate calculations based on real-time market data from LBMA sources.",
  "The Craftsmanship Calculator is the standout feature: enter the weight, karat, and total price your dealer quotes — our tool instantly computes the raw gold value, applicable taxes (15% standard or 5% for bullion), and the precise making charge per gram. A smart verdict system tells you if the price is competitive, fair, needs comparison, or requires negotiation — empowering you to make informed purchasing decisions.",
  "Track the 30-day gold price trend with our interactive history chart, covering 24K per-gram prices. Use the Zakat calculator to determine your annual gold Zakat obligation at 2.5% of market value. All calculations respect local market conventions: SAR is pegged at 3.75/USD, Egyptian EGP prices follow the local gold-market rate rather than the bank rate alone, and craftsmanship thresholds reflect real-world Gulf and Egyptian market norms.",
];

// ─── Price Bar Component ──────────────────────────────────
function PriceBadge({
  label,
  symbol,
  value,
  color,
}: {
  label: string;
  symbol: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className={`rounded-xl p-4 text-center border ${color}`}
    >
      <p className="text-xs font-medium opacity-70 mb-1">{label}</p>
      <p className="text-xl font-extrabold tracking-tight">
        {symbol}
        {fmt(value)}
      </p>
      <p className="text-[10px] opacity-50">per gram 24K</p>
    </div>
  );
}

// ─── Simple Bar Chart ─────────────────────────────────────
function MiniChart({ data }: { data: HistoryEntry[] }) {
  if (!data.length) return null;
  const prices = data.map((d) => d.price);
  const max = Math.max(...prices);
  const min = Math.min(...prices);
  const range = max - min || 1;

  // Last 14 points
  const recent = data.slice(-14);

  return (
    <div className="flex items-end gap-1 h-32 mt-2">
      {recent.map((d, i) => {
        const heightPct = ((d.price - min) / range) * 100;
        return (
          <div key={i} className="flex-1 flex flex-col items-center">
            <div
              className="w-full rounded-t bg-gradient-to-t from-amber-500 to-yellow-400"
              style={{ height: `${Math.max(heightPct, 5)}%` }}
              title={`${d.date}: $${fmt(d.price)}`}
            />
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Tool Component ─────────────────────────────────
export default function Client() {
  const [price, setPrice] = useState<GoldPrice | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [currency, setCurrency] = useState<Currency>("usd");
  const [activeTab, setActiveTab] = useState<TabType>("price");
  const [loading, setLoading] = useState(true);
  const [hLoading, setHLoading] = useState(false);

  // Craftsmanship calculator state
  const [cWeight, setCWeight] = useState("");
  const [cKarat, setCKarat] = useState("21");
  const [cDealerPrice, setCDealerPrice] = useState("");
  const [cImported, setCImported] = useState(false);
  const [cResult, setCResult] = useState<{
    rawValue: number;
    tax: number;
    makingCharge: number;
    makingPerGram: number;
    verdict: string;
    verdictColor: string;
  } | null>(null);

  // Zakat calculator state
  const [zWeight, setZWeight] = useState("");
  const [zKarat, setZKarat] = useState("24");
  const [zResult, setZResult] = useState<{
    goldValue: number;
    zakatDue: number;
  } | null>(null);

  // Fetch price
  const fetchPrice = async () => {
    try {
      const res = await fetch("/api/gold-price", { signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        const data = await res.json();
        setPrice(data);
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    if (history.length > 0) return;
    setHLoading(true);
    try {
      const res = await fetch("/api/gold-price/history", {
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json();
        setHistory(data);
      }
    } catch {
      // silent
    } finally {
      setHLoading(false);
    }
  };

  useEffect(() => {
    fetchPrice();
    // Refresh every 120 seconds
    const interval = setInterval(fetchPrice, 120_000);
    return () => clearInterval(interval);
  }, []);

  // Craftsmanship calculation
  const calcCraftsmanship = () => {
    const weight = parseFloat(cWeight);
    const karat = parseInt(cKarat);
    const dealerPrice = parseFloat(cDealerPrice);
    if (!weight || !dealerPrice || weight <= 0 || dealerPrice <= 0) return;

    const p = price!;
    const perGramUsd = p.pricePerGram24k.usd * (karat / 24);
    const rawValue = perGramUsd * weight;

    // Tax: 15% standard, 5% for bullion (24K only, and user can specify)
    const taxRate = karat === 24 ? BULLION_TAX : TAX_RATE;
    const tax = rawValue * taxRate;

    // Making charge = dealer price - raw value - tax
    const makingCharge = dealerPrice - rawValue - tax;
    const makingPerGram = makingCharge / weight;

    // Adjustments
    let adjustedMakingPerGram = makingPerGram;
    if (cImported) adjustedMakingPerGram /= 1.46;
    if (weight < 3) adjustedMakingPerGram /= 1.3;
    else if (weight < 10) adjustedMakingPerGram /= 1.15;

    let verdict: string;
    let verdictColor: string;
    if (adjustedMakingPerGram <= THRESHOLD_COMPETITIVE) {
      verdict = "✅ Competitive — excellent price";
      verdictColor = "text-[#2E7D32] bg-[#E8F5E9] border-[#A5D6A7]";
    } else if (adjustedMakingPerGram <= THRESHOLD_FAIR) {
      verdict = "👍 Fair — reasonable price";
      verdictColor = "text-[#C8954A] bg-[#F5EDE0] border-[#D4C5A9]";
    } else if (adjustedMakingPerGram <= THRESHOLD_COMPARE) {
      verdict = "🔍 Needs comparison — shop around";
      verdictColor = "text-[#C8954A] bg-[#F5EDE0] border-[#D4C5A9]";
    } else {
      verdict = "💬 Needs negotiation — high markup";
      verdictColor = "text-red-700 bg-red-50 border-red-200";
    }

    setCResult({
      rawValue,
      tax,
      makingCharge,
      makingPerGram,
      verdict,
      verdictColor,
    });
  };

  // Zakat calculation
  const calcZakat = () => {
    const weight = parseFloat(zWeight);
    const karat = parseInt(zKarat);
    if (!weight || weight <= 0) return;

    const p = price!;
    const perGramUsd = p.pricePerGram24k.usd * (karat / 24);
    const goldValue = perGramUsd * weight;
    // Nisab: ~85g of 24K gold
    const nisab = price!.pricePerGram24k.usd * 85;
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
      <StructuredData
        data={howToSchema(
          "How to use the gold price and craftsmanship calculator",
          "Free online tool. Works directly in your browser. No registration required.",
          [
            { name: "View live price", text: "See current 24K gold price in USD, SAR, or EGP" },
            { name: "Check all karats", text: "View per-gram prices for 24K, 22K, 21K, and 18K" },
            {
              name: "Calculate craftsmanship",
              text: "Enter weight, karat, dealer price, and item type to get making charge and verdict",
            },
            {
              name: "Calculate Zakat",
              text: "Enter your gold weight and karat to determine annual Zakat obligation",
            },
          ],
          "less than a minute",
          "en"
        )}
      />
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />

      <StructuredData data={breadcrumbSchema([{"name":"Home","url":"https://adwatak.cloud/en"},{"name":"Financial Calculators","url":"https://adwatak.cloud/en/category/calculators"},{"name":"Gold Calculator","url":"https://adwatak.cloud/en/tools/gold-calculator"}])} /><Breadcrumb
        category="Financial Calculators"
        categorySlug="calculators"
        toolName="Gold Calculator"
      />

      <div className="bg-[#F5EDE0] rounded-2xl border border-[#D4C5A9] p-4 sm:p-8 mb-6 shadow-sm">
        <h1 className="text-2xl font-extrabold mb-1">🥇 Gold Price &amp; Craftsmanship Calculator</h1>
        <p className="text-sm text-[#8B7355] mb-6">
          Live gold prices, making charge analysis, and Zakat calculator
        </p>

        {/* ── Tab Navigation ── */}
        <div className="flex gap-2 mb-6 border-b border-[#E8DCC7] pb-2 overflow-x-auto">
          {[
            { id: "price" as TabType, label: "📊 Live Price" },
            { id: "craftsmanship" as TabType, label: "🔧 Craftsmanship" },
            { id: "zakat" as TabType, label: "🕌 Gold Zakat" },
            { id: "history" as TabType, label: "📈 Price History" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id === "history") fetchHistory();
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer border-none whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-[#C8954A] text-white"
                  : "bg-[#F5EDE0] text-[#8B7355] hover:bg-[#E8DCC7]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Currency Toggle ── */}
        <div className="flex gap-2 mb-6">
          {(["usd", "sar", "egp"] as Currency[]).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer border-none ${
                currency === c
                  ? "bg-[#C8954A] text-white"
                  : "bg-[#F5EDE0] text-[#8B7355] hover:bg-[#E8DCC7]"
              }`}
            >
              {CURRENCY_META[c].label}
            </button>
          ))}
        </div>

        {/* ── TAB: Live Price ── */}
        {activeTab === "price" && (
          <div>
            {loading ? (
              <div className="text-center py-10 text-[#A09080] text-sm">Loading live prices...</div>
            ) : price ? (
              <>
                {/* Price Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  <PriceBadge
                    label="24K / Gram"
                    symbol={symbol}
                    value={showPrice(price.pricePerGram24k)}
                    color="border-[#D4C5A9] bg-[#F5EDE0] text-[#3D2B1F]"
                  />
                  <PriceBadge
                    label="Ounce (24K)"
                    symbol="$"
                    value={price.priceUsdPerOz}
                    color="border-[#D4C5A9] bg-[#F5EDE0] text-[#3D2B1F]"
                  />
                  <PriceBadge
                    label="Ounce → SAR"
                    symbol="﷼"
                    value={price.priceUsdPerOz * price.fx.usdToSar}
                    color="border-[#A5D6A7] bg-[#E8F5E9] text-[#1B5E20]"
                  />
                </div>

                {/* All Karats Table */}
                <h2 className="text-base sm:text-lg font-bold mb-3">💎 Price Per Gram by Karat</h2>
                <div className="overflow-x-auto mb-6">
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
                      {price.karatPrices.map((k) => (
                        <tr key={k.karat} className="border-b border-[#E8DCC7]">
                          <td className="py-2 font-bold">{k.karat}K</td>
                          <td className="py-2 text-[#8B7355]">
                            {KARAT_META[k.karat]?.purity}
                          </td>
                          <td className="py-2 text-right font-mono">${fmt(k.usd)}</td>
                          <td className="py-2 text-right font-mono">﷼{fmt(k.sar)}</td>
                          <td className="py-2 text-right font-mono">E£{fmt(k.egp)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Last Updated */}
                <p className="text-xs text-[#A09080]">
                  Last updated: {new Date(price.updatedAt).toLocaleString("en-US")} · FX: 1 USD ={" "}
                  {price.fx.usdToSar} SAR /{" "}
                  {fmt(price.fx.bankUsdToEgp ?? price.fx.usdToEgp)} EGP bank /{" "}
                  {fmt(price.fx.usdToEgp)} EGP gold market
                </p>
              </>
            ) : (
              <div className="text-center py-10 text-red-400 text-sm">
                ⚠️ Failed to load gold prices. Check your connection and try again.
              </div>
            )}
          </div>
        )}

        {/* ── TAB: Craftsmanship Calculator ── */}
        {activeTab === "craftsmanship" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">
              Enter what a dealer quoted you — we'll calculate the raw gold value, tax, and making
              charge, then give a verdict.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">
                  Weight (grams)
                </label>
                <input
                  type="number"
                  value={cWeight}
                  onChange={(e) => setCWeight(e.target.value)}
                  className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none"
                  placeholder="21.5"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">Karat</label>
                <select
                  value={cKarat}
                  onChange={(e) => setCKarat(e.target.value)}
                  className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white"
                >
                  <option value="24">24K (99.9%)</option>
                  <option value="22">22K (91.7%)</option>
                  <option value="21">21K (87.5%)</option>
                  <option value="18">18K (75%)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">
                  Dealer&apos;s Total Price ($)
                </label>
                <input
                  type="number"
                  value={cDealerPrice}
                  onChange={(e) => setCDealerPrice(e.target.value)}
                  className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none"
                  placeholder="1250"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">
                  Item Type
                </label>
                <select
                  value={cImported ? "imported" : "local"}
                  onChange={(e) => setCImported(e.target.value === "imported")}
                  className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white"
                >
                  <option value="local">Local / Domestic</option>
                  <option value="imported">Imported (+46% adjustment)</option>
                </select>
              </div>
            </div>

            <button
              onClick={calcCraftsmanship}
              disabled={!price}
              className="bg-[#C8954A] text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {price ? "Analyze Price" : "Loading price data..."}
            </button>

            {cResult && price && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">Raw Gold Value</p>
                    <p className="text-lg font-extrabold">
                      ${fmt(cResult.rawValue)}
                    </p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">Tax ({(parseInt(cKarat) === 24 ? 5 : 15)}%)</p>
                    <p className="text-lg font-extrabold">${fmt(cResult.tax)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">Making Charge</p>
                    <p className="text-lg font-extrabold text-[#C8954A]">
                      ${fmt(cResult.makingCharge)}
                    </p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">Making / Gram</p>
                    <p className="text-lg font-extrabold text-[#C8954A]">
                      ${fmt(cResult.makingPerGram)}
                    </p>
                  </div>
                </div>

                <div className={`rounded-xl p-4 border ${cResult.verdictColor}`}>
                  <p className="font-bold text-sm">{cResult.verdict}</p>
                  <p className="text-xs opacity-70 mt-1">
                    Thresholds: Competitive &lt; $45/g · Fair $45-75 · Compare $75-110 · Negotiate &gt;$110/g
                  </p>
                </div>

                <details className="text-xs text-[#A09080] mt-2">
                  <summary className="cursor-pointer font-semibold">How it&apos;s calculated</summary>
                  <div className="mt-2 space-y-1">
                    <p>Raw value = {cWeight}g × {cKarat}K spot × (karat/24) = ${fmt(cResult.rawValue)}</p>
                    <p>Tax = {parseInt(cKarat) === 24 ? "5%" : "15%"} of raw = ${fmt(cResult.tax)}</p>
                    <p>Making = ${fmt(parseFloat(cDealerPrice))} (dealer) − ${fmt(cResult.rawValue)} (raw) − ${fmt(cResult.tax)} (tax) = ${fmt(cResult.makingCharge)}</p>
                    <p>Making/g = ${fmt(cResult.makingCharge)} / {cWeight}g = ${fmt(cResult.makingPerGram)}/g</p>
                    {cImported && <p>Adjusted for import: ×1.46</p>}
                    {parseFloat(cWeight) < 3 && <p>Adjusted for small item (&lt;3g): ×1.3</p>}
                    {parseFloat(cWeight) >= 3 && parseFloat(cWeight) < 10 && (
                      <p>Adjusted for small item (&lt;10g): ×1.15</p>
                    )}
                  </div>
                </details>
              </div>
            )}

            {!price && !loading && (
              <p className="text-xs text-red-400 mt-2">
                ⚠️ Price data unavailable — craftsmanship calculator needs live prices.
              </p>
            )}
          </div>
        )}

        {/* ── TAB: Zakat Calculator ── */}
        {activeTab === "zakat" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">
              Calculate your annual gold Zakat obligation (2.5% of market value, if above Nisab).
            </p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">
                  Gold Weight (grams)
                </label>
                <input
                  type="number"
                  value={zWeight}
                  onChange={(e) => setZWeight(e.target.value)}
                  className="w-full p-3 border-2 border-[#D4C5A9] bg-white rounded-xl text-lg outline-none"
                  placeholder="100"
                  min="0"
                  step="0.1"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#3D2B1F] mb-1.5">Karat</label>
                <select
                  value={zKarat}
                  onChange={(e) => setZKarat(e.target.value)}
                  className="w-full p-3 border-2 border-[#D4C5A9] rounded-xl text-lg outline-none bg-white"
                >
                  <option value="24">24K (99.9%)</option>
                  <option value="22">22K (91.7%)</option>
                  <option value="21">21K (87.5%)</option>
                  <option value="18">18K (75%)</option>
                </select>
              </div>
            </div>

            <button
              onClick={calcZakat}
              disabled={!price}
              className="bg-[#C8954A] text-white font-bold p-3 rounded-xl border-none text-lg w-full cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Calculate Zakat
            </button>

            {zResult && price && (
              <div className="mt-6 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#8B7355] mb-1">Gold Market Value</p>
                    <p className="text-lg font-extrabold">${fmt(zResult.goldValue)}</p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9]">
                    <p className="text-xs text-[#C8954A] mb-1">Zakat Due (2.5%)</p>
                    <p className="text-xl font-extrabold text-[#3D2B1F]">
                      {zResult.zakatDue > 0
                        ? `$${fmt(zResult.zakatDue)}`
                        : "Below Nisab"}
                    </p>
                  </div>
                </div>
                {zResult.zakatDue > 0 ? (
                  <p className="text-xs text-[#A09080]">
                    Nisab threshold: ~85g of 24K gold = ${fmt(price.pricePerGram24k.usd * 85)}. Your gold
                    value (${fmt(zResult.goldValue)}) exceeds Nisab — Zakat is due.
                  </p>
                ) : (
                  <p className="text-xs text-[#A09080]">
                    Your gold value is below the Nisab threshold (~85g of 24K gold = $
                    {fmt(price.pricePerGram24k.usd * 85)}). No Zakat is due.
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── TAB: Price History ── */}
        {activeTab === "history" && (
          <div>
            <p className="text-sm text-[#8B7355] mb-4">
              30-day gold price trend (24K per gram, USD).
            </p>
            {hLoading ? (
              <div className="text-center py-10 text-[#A09080] text-sm">Loading history...</div>
            ) : history.length > 0 ? (
              <>
                <div className="bg-[#F5EDE0] rounded-xl p-4 border border-[#D4C5A9] mb-4">
                  <MiniChart data={history} />
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-[#F5EDE0] rounded-xl p-3 text-center border border-[#D4C5A9]">
                    <p className="text-xs text-[#C8954A] mb-1">7-Day Avg</p>
                    <p className="text-lg font-extrabold text-[#3D2B1F]">
                      $
                      {fmt(
                        history
                          .slice(-7)
                          .reduce((s, d) => s + d.price, 0) / Math.min(7, history.length)
                      )}
                    </p>
                  </div>
                  <div className="bg-[#E8F5E9] rounded-xl p-3 text-center border border-[#A5D6A7]">
                    <p className="text-xs text-[#388E3C] mb-1">30-Day Avg</p>
                    <p className="text-lg font-extrabold text-[#1B5E20]">
                      $
                      {fmt(
                        history.reduce((s, d) => s + d.price, 0) / history.length
                      )}
                    </p>
                  </div>
                  <div className="bg-[#F5EDE0] rounded-xl p-3 text-center border border-[#D4C5A9]">
                    <p className="text-xs text-[#C8954A] mb-1">Trend</p>
                    <p className="text-lg font-extrabold text-[#3D2B1F]">
                      {history.length >= 2 &&
                      history[history.length - 1].price > history[0].price
                        ? "📈 Up"
                        : "📉 Down"}
                    </p>
                  </div>
                </div>
                <div className="max-h-40 overflow-y-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-[#D4C5A9]">
                        <th className="text-left py-1 font-semibold">Date</th>
                        <th className="text-right py-1 font-semibold">Price (24K/g USD)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...history].reverse().map((d) => (
                        <tr key={d.date} className="border-b border-[#E8DCC7]">
                          <td className="py-1 text-[#8B7355]">{d.date}</td>
                          <td className="py-1 text-right font-mono">${fmt(d.price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="text-center py-10 text-[#A09080] text-sm">
                No history data available.
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── SEO Content, FAQ, Related ── */}
      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons />

      <StructuredData
        data={faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer })))}
      />
    </>
  );
}
