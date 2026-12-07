"use client";

import { useState } from "react";
import {
  convertTechnicalLevel,
  deriveRegionalPrices,
  formatDateLong,
  formatDateShort,
  formatPercent,
  type LevelMarket,
} from "./format";
import type { AnalysisLang, AnalysisReport } from "./types";
import { Badge, Money, cx } from "./ui";

export function LevelsCard({
  report,
  lang = "ar",
}: {
  report: AnalysisReport;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const [market, setMarket] = useState<LevelMarket>(isEn ? "usdOz" : "egp21");
  const regional = deriveRegionalPrices(report.snapshot);

  const tabs: Array<{ key: LevelMarket; label: string; badge: string; symbol: string; pos: "before" | "after"; current: number }> = [
    {
      key: "usdOz",
      label: isEn ? "USD/oz" : "أونصة $",
      badge: "XAU/USD",
      symbol: "$",
      pos: "before",
      current: regional.usd.ounce,
    },
    {
      key: "sar21",
      label: isEn ? "SAR 21K" : "السعودية 21",
      badge: isEn ? "SAR / 21K" : "عيار 21 ر.س",
      symbol: isEn ? "SAR" : "ر.س",
      pos: "after",
      current: regional.sar.k21,
    },
    {
      key: "aed22",
      label: isEn ? "AED 22K" : "الإمارات 22",
      badge: isEn ? "AED / 22K" : "عيار 22 د.إ",
      symbol: isEn ? "AED" : "د.إ",
      pos: "after",
      current: regional.aed.k22,
    },
    {
      key: "egp21",
      label: isEn ? "EGP 21K" : "مصر 21",
      badge: isEn ? "EGP / 21K" : "عيار 21 ج.م",
      symbol: isEn ? "EGP" : "ج.م",
      pos: "after",
      current: regional.egp.k21,
    },
  ];

  const active = tabs.find((t) => t.key === market) ?? tabs[0];

  return (
    <section className="rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-30px_rgba(11,59,46,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B3B2E]">
            {isEn ? "Key Technical Levels" : "المستويات الفنية"}
          </h2>
          <p className="mt-1 text-[11px] text-[#77685A]">
            {isEn
              ? `Based on ${formatDateShort(report.snapshot.candleDate, "en")} session`
              : `محسوبة من شمعة ${formatDateShort(report.snapshot.candleDate, "ar")}`}
          </p>
        </div>
        <Badge tone="neutral">{active.badge}</Badge>
      </div>

      {/* محوّل السوق */}
      <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            aria-pressed={market === tab.key}
            onClick={() => setMarket(tab.key)}
            className={cx(
              "rounded-xl border px-2 py-1.5 text-[11px] font-bold transition",
              market === tab.key
                ? "border-[#0B3B2E] bg-[#0B3B2E] text-white"
                : "border-[#0B3B2E]/10 bg-[#F7F3EC] text-[#0B3B2E] hover:border-[#C9A24B]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-2xl bg-[#0B3B2E] px-4 py-3 text-white">
        <div className="text-[10px] text-white/70">
          {isEn ? "Reference Price" : "السعر الحالي"}
        </div>
        <div className="mt-1 text-lg font-extrabold">
          <Money
            value={active.current}
            symbol={active.symbol}
            position={active.pos}
            className="text-white"
          />
        </div>
        <div className="mt-1 text-[10px] text-white/70">
          {isEn ? "Daily change " : "التغير اليومي "}
          <span className="font-semibold text-white/80">
            {formatPercent(report.snapshot.changePercent)}
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        {report.levels.map((level) => {
          const tone =
            level.kind === "support"
              ? "bg-emerald-500"
              : level.kind === "resistance"
                ? "bg-rose-500"
                : "bg-[#C9A24B]";
          const converted = convertTechnicalLevel(
            level.value,
            report.snapshot,
            market
          );
          return (
            <div
              key={`${level.label}-${level.value}`}
              className="flex items-center justify-between gap-3 rounded-xl px-1 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2 text-[#77685A]">
                <span
                  className={cx("h-1.5 w-1.5 shrink-0 rounded-full", tone)}
                  aria-hidden="true"
                />
                <span className="truncate">{level.label}</span>
              </div>
              <span className="shrink-0 font-bold tabular-nums text-[#0B3B2E]">
                <Money
                  value={converted}
                  symbol={active.symbol}
                  position={active.pos}
                />
              </span>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-[10px] leading-5 text-[#77685A]">
        {isEn
          ? `Last completed candle: ${formatDateLong(report.snapshot.candleDate, "en")}`
          : `آخر شمعة مكتملة: ${formatDateLong(report.snapshot.candleDate, "ar")}`}
      </p>
    </section>
  );
}
