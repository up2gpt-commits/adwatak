"use client";

import { useState } from "react";
import Link from "next/link";
import type { GoldCountryKey } from "@/lib/daily-data";

interface GoldQuickCalculatorProps {
  countryKey: GoldCountryKey;
  prices: {
    k24: number;
    k22: number;
    k21: number;
    k18: number;
    k14: number;
  };
  symbol: string;
  locale: string;
  countryName: string;
  jewelryVatRate: number;
}

type KaratKey = "k24" | "k22" | "k21" | "k18" | "k14";

const KARATS: Array<{ key: KaratKey; label: string }> = [
  { key: "k24", label: "عيار 24" },
  { key: "k22", label: "عيار 22" },
  { key: "k21", label: "عيار 21" },
  { key: "k18", label: "عيار 18" },
  { key: "k14", label: "عيار 14" },
];

const PRESET_WEIGHTS = [
  { label: "1 جرام", value: 1 },
  { label: "5 جرام", value: 5 },
  { label: "جنيه (8ج)", value: 8 },
  { label: "10 جرام", value: 10 },
  { label: "نصاب (85ج)", value: 85 },
];

export default function GoldQuickCalculator({
  countryKey,
  prices,
  symbol,
  locale,
  countryName,
  jewelryVatRate,
}: GoldQuickCalculatorProps) {
  const defaultKarat: KaratKey = countryKey === "uae" ? "k22" : "k21";
  const [karat, setKarat] = useState<KaratKey>(defaultKarat);
  const [grams, setGrams] = useState<string>("10");
  const [workmanship, setWorkmanship] = useState<string>("0");
  const [includeVat, setIncludeVat] = useState<boolean>(jewelryVatRate > 0);

  const weight = Math.max(0, Number(grams) || 0);
  const feePerGram = Math.max(0, Number(workmanship) || 0);
  const unitPrice = prices[karat];
  const rawTotal = unitPrice * weight;
  const feeTotal = feePerGram * weight;
  const subTotal = rawTotal + feeTotal;
  // في السعودية والإمارات: سبائك عيار 24 الاستثمارية (نقاء 99% فأكثر) معفاة من الضريبة
  const effectiveVatRate = includeVat && karat !== "k24" ? jewelryVatRate : 0;
  const vatAmount = subTotal * effectiveVatRate;
  const grandTotal = subTotal + vatAmount;

  const fmt = (n: number) =>
    n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const feeLabel =
    countryKey === "egypt"
      ? `المصنعية والدمغة لكل جرام (${symbol}) — شاملة الضريبة، اختياري`
      : `المصنعية لكل جرام (${symbol}) — اختياري`;

  return (
    <section
      aria-labelledby="quick-calc-heading"
      className="mt-6 rounded-2xl border border-[#C89B3C]/35 bg-[#FBF7EE] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[11px] font-black text-[#8A5A12]">حاسبة فورية بسعر اليوم</p>
          <h2 id="quick-calc-heading" className="mt-0.5 text-xl font-black text-[#083B2E]">
            {countryKey === "egypt"
              ? "احسب سعر الذهب في مصر بالمصنعية والدمغة"
              : `احسب سعر الذهب في ${countryName} بالمصنعية والضريبة`}
          </h2>
        </div>
        <Link
          href="/tools/gold-calculator"
          className="text-xs font-bold text-[#0C5A46] underline underline-offset-4"
        >
          الحاسبة المتقدمة ←
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="gold-karat" className="block text-xs font-bold text-[#5E6B66]">
            العيار
          </label>
          <select
            id="gold-karat"
            value={karat}
            onChange={(e) => setKarat(e.target.value as KaratKey)}
            className="mt-1.5 w-full rounded-xl border border-[#E3D8C0] bg-white px-3 py-2.5 text-sm font-bold text-[#083B2E] outline-none focus:border-[#0C5A46]"
          >
            {KARATS.map((k) => (
              <option key={k.key} value={k.key}>
                {k.label} ({fmt(prices[k.key])} {symbol})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="gold-grams" className="block text-xs font-bold text-[#5E6B66]">
            الوزن بالجرام
          </label>
          <input
            id="gold-grams"
            type="number"
            min="0"
            step="0.1"
            inputMode="decimal"
            value={grams}
            onChange={(e) => setGrams(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E3D8C0] bg-white px-3 py-2.5 text-sm font-bold tabular-nums text-[#083B2E] outline-none focus:border-[#0C5A46]"
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PRESET_WEIGHTS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setGrams(String(p.value))}
                className="rounded-lg border border-[#E3D8C0] bg-white px-2 py-1 text-[11px] font-semibold text-[#5E6B66] transition hover:border-[#C89B3C] hover:text-[#083B2E]"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="gold-fee" className="block text-xs font-bold text-[#5E6B66]">
            {feeLabel}
          </label>
          <input
            id="gold-fee"
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={workmanship}
            onChange={(e) => setWorkmanship(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#E3D8C0] bg-white px-3 py-2.5 text-sm font-bold tabular-nums text-[#083B2E] outline-none focus:border-[#0C5A46]"
          />
          {jewelryVatRate > 0 && (
            <label className="mt-2.5 flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#5E6B66]">
              <input
                type="checkbox"
                checked={includeVat}
                onChange={(e) => setIncludeVat(e.target.checked)}
                className="h-4 w-4 accent-[#0C5A46]"
              />
              <span>
                إضافة ضريبة القيمة المضافة ({Math.round(jewelryVatRate * 100)}%) للمشغولات
              </span>
            </label>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-3 rounded-2xl border border-[#E3D8C0] bg-white p-4 sm:grid-cols-4">
        <div>
          <p className="text-[11px] text-[#6B5B45]">قيمة الذهب الخام</p>
          <p className="mt-1 text-base font-extrabold tabular-nums text-[#083B2E]">
            {fmt(rawTotal)} <span className="text-xs font-semibold">{symbol}</span>
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#6B5B45]">
            {countryKey === "egypt" ? "إجمالي المصنعية والدمغة" : "إجمالي المصنعية"}
          </p>
          <p className="mt-1 text-base font-extrabold tabular-nums text-[#083B2E]">
            {fmt(feeTotal)} <span className="text-xs font-semibold">{symbol}</span>
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#6B5B45]">
            {jewelryVatRate === 0
              ? "الضريبة (مشمولة بالمصنعية)"
              : karat === "k24"
                ? "الضريبة (معفى 0%)"
                : `الضريبة (${Math.round(jewelryVatRate * 100)}%)`}
          </p>
          <p className="mt-1 text-base font-extrabold tabular-nums text-[#083B2E]">
            {fmt(vatAmount)} <span className="text-xs font-semibold">{symbol}</span>
          </p>
        </div>
        <div className="rounded-xl bg-[#0B3B2E] p-3 text-white sm:p-3.5">
          <p className="text-[11px] text-[#E9CB84]">الإجمالي التقديري</p>
          <p className="mt-1 text-lg font-black tabular-nums text-[#F8F2E6]">
            {fmt(grandTotal)} <span className="text-xs font-bold text-[#E9CB84]">{symbol}</span>
          </p>
        </div>
      </div>

      {countryKey === "egypt" ? (
        <p className="mt-3 text-[10px] leading-5 text-[#6B5B45]">
          أدخل المصنعية والدمغة شاملة أي ضريبة؛ الحاسبة لا تضيف ضريبة منفصلة على
          قيمة الذهب الخام.
        </p>
      ) : (
        jewelryVatRate > 0 && (
          <p className="mt-3 text-[10px] leading-5 text-[#6B5B45]">
            الإعفاء الضريبي لعيار 24 ينطبق على السبائك الاستثمارية بنقاء 99% فأكثر،
            وليس على المشغولات.
          </p>
        )
      )}
    </section>
  );
}
