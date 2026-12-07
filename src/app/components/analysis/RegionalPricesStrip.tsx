import Link from "next/link";
import { deriveRegionalPrices, formatPriceNumber } from "./format";
import type { AnalysisLang, AnalysisSnapshot } from "./types";

export function RegionalPricesStrip({
  snapshot,
  lang = "ar",
}: {
  snapshot: AnalysisSnapshot;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const prices = deriveRegionalPrices(snapshot);

  const markets = [
    {
      key: "saudi",
      flag: "🇸🇦",
      title: isEn ? "Saudi Arabia (SAR)" : "السعودية (ر.س)",
      href: "/gold-price/saudi-arabia",
      cta: isEn ? "Saudi live prices →" : "سعر الذهب اليوم في السعودية ←",
      rows: [
        { label: isEn ? "24K / g" : "عيار 24", value: `${formatPriceNumber(prices.sar.k24)} ${isEn ? "SAR" : "ر.س"}` },
        { label: isEn ? "21K / g" : "عيار 21", value: `${formatPriceNumber(prices.sar.k21)} ${isEn ? "SAR" : "ر.س"}` },
        { label: isEn ? "18K / g" : "عيار 18", value: `${formatPriceNumber(prices.sar.k18)} ${isEn ? "SAR" : "ر.س"}` },
      ],
    },
    {
      key: "uae",
      flag: "🇦🇪",
      title: isEn ? "UAE / Dubai (AED)" : "الإمارات (د.إ)",
      href: "/gold-price/uae",
      cta: isEn ? "UAE live prices →" : "سعر الذهب اليوم في الإمارات ←",
      rows: [
        { label: isEn ? "24K / g" : "عيار 24", value: `${formatPriceNumber(prices.aed.k24)} ${isEn ? "AED" : "د.إ"}` },
        { label: isEn ? "22K / g" : "عيار 22", value: `${formatPriceNumber(prices.aed.k22)} ${isEn ? "AED" : "د.إ"}` },
        { label: isEn ? "21K / g" : "عيار 21", value: `${formatPriceNumber(prices.aed.k21)} ${isEn ? "AED" : "د.إ"}` },
      ],
    },
    {
      key: "egypt",
      flag: "🇪🇬",
      title: isEn ? "Egypt (EGP)" : "مصر (ج.م)",
      href: "/gold-price/egypt",
      cta: isEn ? "Egypt live prices →" : "سعر الذهب اليوم في مصر ←",
      rows: [
        { label: isEn ? "24K / g" : "عيار 24", value: `${formatPriceNumber(prices.egp.k24)} ${isEn ? "EGP" : "ج.م"}` },
        { label: isEn ? "21K / g" : "عيار 21", value: `${formatPriceNumber(prices.egp.k21)} ${isEn ? "EGP" : "ج.م"}` },
        { label: isEn ? "18K / g" : "عيار 18", value: `${formatPriceNumber(prices.egp.k18)} ${isEn ? "EGP" : "ج.م"}` },
      ],
    },
  ];

  return (
    <section
      aria-labelledby="regional-prices-heading"
      className="mt-6 rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.2)] sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8A6A1F]">
            {isEn ? "Regional Gold Snapshot" : "أسعار الذهب المرجعية حسب السوق"}
          </p>
          <h2 id="regional-prices-heading" className="mt-0.5 text-lg font-extrabold text-[#0B3B2E]">
            {isEn
              ? "Today's Gold Gram Prices in Saudi Arabia, UAE & Egypt"
              : "أسعار جرام الذهب اليوم في السعودية والإمارات ومصر"}
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#0B3B2E]/10 bg-[#F7F3EC] px-3 py-1.5 text-[11px] font-bold tabular-nums text-[#0B3B2E]">
            XAU/USD {formatPriceNumber(prices.usd.ounce)} $
          </span>
          <Link
            href={isEn ? "/en/tools/gold-calculator" : "/tools/gold-calculator"}
            className="text-xs font-bold text-[#0B3B2E] underline underline-offset-4 hover:text-[#8A6A1F]"
          >
            {isEn ? "Gold Calculator →" : "حاسبة الذهب بالمصنعية ←"}
          </Link>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {markets.map((m) => (
          <div
            key={m.key}
            className="flex flex-col justify-between rounded-2xl border border-[#0B3B2E]/10 bg-[#F7F3EC] p-4"
          >
            <div>
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#0B3B2E]">
                <span aria-hidden="true">{m.flag}</span>
                <span>{m.title}</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs">
                {m.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-[#0B3B2E]/5 pb-1 last:border-0"
                  >
                    <dt className="text-[#77685A]">{row.label}</dt>
                    <dd className="font-extrabold tabular-nums text-[#0B3B2E]">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Link
              href={m.href}
              className="mt-3 inline-block text-xs font-bold text-[#8A6A1F] hover:text-[#0B3B2E]"
            >
              {m.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
