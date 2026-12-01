"use client";
import { useState, useEffect } from "react";
import StructuredData, { speakableSchema, toolSchema, faqSchema, breadcrumbSchema } from "../../../../components/StructuredData";
import Breadcrumb from "../../../../components/Breadcrumb";
import ShareButtons from "../../../../components/ShareButtons";
import FAQSection from "../../../../components/FAQSection";
import RelatedTools from "../../../../components/RelatedTools";
import SEOContent from "../../../../components/SEOContent";

const currencies = [
  { code: "SAR", name: "Saudi Riyal", flag: "🇸🇦" },
  { code: "AED", name: "UAE Dirham", flag: "🇦🇪" },
  { code: "EGP", name: "Egyptian Pound", flag: "🇪🇬" },
  { code: "KWD", name: "Kuwaiti Dinar", flag: "🇰🇼" },
  { code: "QAR", name: "Qatari Riyal", flag: "🇶🇦" },
  { code: "OMR", name: "Omani Rial", flag: "🇴🇲" },
  { code: "BHD", name: "Bahraini Dinar", flag: "🇧🇭" },
  { code: "JOD", name: "Jordanian Dinar", flag: "🇯🇴" },
  { code: "TRY", name: "Turkish Lira", flag: "🇹🇷" },
  { code: "USD", name: "US Dollar", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", flag: "🇬🇧" },
  { code: "CNY", name: "Chinese Yuan", flag: "🇨🇳" },
  { code: "INR", name: "Indian Rupee", flag: "🇮🇳" },
];

const faqs = [
  { question: "Where do the exchange rates come from?", answer: "Live rates come from the Frankfurter API, updated daily from the European Central Bank. The figures are mid-market rates. Banks and exchange offices add a profit margin of 1–5%." },
  { question: "Why does the rate differ from my banking app?", answer: "Banks and exchange offices add a margin to the market rate. Our figure is the base market rate; a bank may show a rate 2–3% lower." },
  { question: "Are some currencies pegged to the dollar?", answer: "Some currencies are pegged to the dollar or to a basket, while others float. A peg keeps the cross-rate stable; check whether the pair is pegged before comparing quotes." },
  { question: "How often are the rates updated?", answer: "Once a day on weekdays. Foreign-exchange markets close at the weekend." },
  { question: "Is the tool free?", answer: "Yes, 100% free. The live rates come from an open API at no cost." },
  { question: "How do I get the best exchange rate?", answer: "Avoid airport exchange counters, which add 2–5%. Use online banks or transfer apps, and contact your bank for large amounts." },
];;

const relatedTools = [
  { title: "VAT Calculator", icon: "🏛️", href: "/en/tools/vat-calculator" },
  { title: "Profit Margin", icon: "📈", href: "/en/tools/profit-margin" },
  { title: "Gold Calculator", icon: "🥇", href: "/en/tools/gold-calculator" },
  { title: "Loan Calculator", icon: "💰", href: "/en/tools/loan-calculator" },
  { title: "Unit Converter", icon: "📏", href: "/en/tools/unit-converter" },
  { title: "Salary Calculator", icon: "💵", href: "/en/tools/salary-calculator" },
];

const seoContent = [
  "Welcome to the free Currency Converter on adwatak.cloud, supporting Saudi Riyal (SAR), UAE Dirham (AED), Egyptian Pound (EGP), US Dollar (USD), Euro (EUR), British Pound (GBP), and Kuwaiti Dinar (KWD). Whether you're planning a trip or tracking international transfers, our tool delivers instant, accurate conversions using live mid-market rates for all seven currencies.",
  "Exchange rates represent the value of one currency against another and fluctuate constantly due to supply and demand. Our converter uses the mid-market rate\u2014the midpoint between the buy and sell prices on global markets\u2014to give you the fairest possible conversion, free from the hidden markups often added by banks and exchange services.",
  "Several GCC currencies, including the Saudi Riyal (SAR), UAE Dirham (AED), and Kuwaiti Dinar (KWD), are pegged to the US Dollar. This means their values remain stable against the USD, offering predictability for businesses and travelers. Our tool reflects these pegged rates accurately, helping you plan with confidence.",
  "Travelers heading to the Middle East, Europe, or the US can rely on our converter to budget effectively. Quickly check how many Dirhams you'll get for your Euros, or see the Riyal equivalent of your Pounds. With support for EGP, you can also manage expenses for trips to Egypt, all in one place.",
  "Unlike many currency tools that show inflated rates, we prioritize transparency by displaying the mid-market rate. This is the same rate you'll find on Google or Reuters. While banks and exchange kiosks add a margin, our converter shows the true benchmark, empowering you to spot unfair fees instantly.",
  "From floating currencies to pegged pairs and major global crosses such as EUR/USD and GBP/USD, our converter covers the essentials. Bookmark adwatak.cloud for quick, reliable conversions whenever you need to check live rates without guesswork or hidden costs.",
];

export default function Client() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("SAR");
  const [to, setTo] = useState("USD");
  const [result, setResult] = useState<number | null>(null);
  const [rate, setRate] = useState<number | null>(null);
  const [lastUpdated, setLastUpdated] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRate = async (f: string, t: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/currency-proxy");
      const data = await res.json();
      const rates = data?.usd;
      const fromLower = f.toLowerCase();
      const toLower = t.toLowerCase();
      if (rates?.[fromLower] && rates?.[toLower]) {
        // Cross rate: rate = rates[to] / rates[from]
        const crossRate = rates[toLower] / rates[fromLower];
        setRate(crossRate);
        setLastUpdated(data.date || "");
      } else {
        setError("Unable to get exchange rate");
      }
    } catch {
      setError("Failed to connect to rates service");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRate(from, to);
  }, [from, to]);

  useEffect(() => {
    if (rate !== null && amount) {
      const a = parseFloat(amount);
      setResult(isNaN(a) ? null : a * rate);
    } else {
      setResult(null);
    }
  }, [rate, amount]);

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const schemaName = "Currency Converter";
  const schemaDesc = "Online Currency Converter — live mid-market rates";
  const schemaCategory = "Utility";
  const schemaUrl = "https://adwatak.cloud/en/tools/currency-converter";
  const breadcrumbItems = [
    { name: "Home", url: "https://adwatak.cloud/en" },
    { name: "Converters", url: "https://adwatak.cloud/en/category/converters" },
    { name: "Currency Converter", url: "https://adwatak.cloud/en/tools/currency-converter" },
  ];

  return (
    <div className="max-w-[760px] mx-auto">
      <StructuredData data={toolSchema(schemaName, schemaDesc, schemaUrl, 'en', schemaCategory)} />
      <StructuredData data={faqSchema(faqs)} />
      <StructuredData data={breadcrumbSchema(breadcrumbItems)} />
      {/* GEO: Speakable — marks key content for AI/voice engines (ChatGPT, Perplexity, Google Assistant) */}
      <StructuredData data={speakableSchema(["h1", "h2", "main"])} />
      
      
      {/* GEO: Speakable — AI/voice engines */}
      <StructuredData data={speakableSchema(["h1","h2","main"])} />

      <Breadcrumb category="Converters" categorySlug="converters" toolName="Currency Converter" />
      <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-6">
        <h1 className="text-2xl font-extrabold mb-1">💱 Currency Converter</h1>
        <p className="text-sm text-gray-500 mb-6">Live exchange rates — updated daily</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Amount</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 border-2 border-gray-200 rounded-xl text-lg outline-none" placeholder="1,000" />
          </div>

          <div className="grid grid-cols-[1fr,auto,1fr] gap-3 items-end">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">From</label>
              <select value={from} onChange={(e) => setFrom(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none font-inherit bg-white">
                {currencies.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
              </select>
            </div>
            <button onClick={swap}
              className="bg-gray-200 hover:bg-gray-300 rounded-xl p-3 text-lg transition-all cursor-pointer border-none mb-0.5">
              🔄
            </button>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">To</label>
              <select value={to} onChange={(e) => setTo(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl text-base outline-none font-inherit bg-white">
                {currencies.map((c) => <option key={c.code} value={c.code}>{c.flag} {c.code} — {c.name}</option>)}
              </select>
            </div>
          </div>

          {loading && <p className="text-sm text-gray-400 text-center">⏳ Loading rates...</p>}
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}

          {result !== null && !loading && !error && (
            <div className="bg-green-50 rounded-xl p-6 text-center border border-green-200">
              <p className="text-xs text-green-600">{parseFloat(amount || "0").toLocaleString("en-US")} {from} =</p>
              <p className="text-3xl font-black text-green-900 my-2">{result.toLocaleString("en-US", { maximumFractionDigits: 2 })} {to}</p>
              <p className="text-xs text-gray-500">Rate: 1 {from} = {(rate || 0).toFixed(6)} {to}</p>
              {lastUpdated && <p className="text-xs text-gray-400 mt-1">📅 Last updated: {lastUpdated}</p>}
            </div>
          )}

          {!loading && !error && rate === null && (
            <p className="text-sm text-gray-400 text-center">This currency pair is not supported. Try another pair.</p>
          )}
        </div>
      </div>
      <SEOContent content={seoContent} lang="en" />
      <FAQSection faqs={faqs} lang="en" />
      <RelatedTools tools={relatedTools} lang="en" />
      <ShareButtons lang="en" />
    </div>
  );
}
