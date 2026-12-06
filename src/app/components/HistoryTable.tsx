"use client";

import { useState } from "react";
import Link from "next/link";
import type { GoldHistoryPoint } from "@/lib/daily-data";

export default function HistoryTable({
  rows,
  symbol,
  locale,
  countryName,
}: {
  rows: GoldHistoryPoint[];
  symbol: string;
  locale: string;
  countryName: string;
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleCount = showAll ? rows.length : Math.min(7, rows.length);
  const dayLabel =
    visibleCount === 1
      ? "يوم"
      : visibleCount === 2
        ? "يومان"
        : visibleCount <= 10
          ? "أيام"
          : "يومًا";

  return (
    <section className="mt-6 rounded-2xl border border-[#E3D8C0] bg-white p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-black text-[#083B2E]">
            تاريخ سعر الذهب في {countryName} — آخر {visibleCount} {dayLabel}
          </h2>
          <p className="mt-1 text-xs text-[#5E6B66]">
            مرتّب من الأحدث إلى الأقدم ({symbol} / جرام)
          </p>
        </div>
        <div className="flex items-center gap-3">
          {rows.length > 7 && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-[#E3D8C0] bg-[#FBF7EE] px-3 py-1.5 text-xs font-bold text-[#083B2E] transition hover:border-[#C89B3C]"
            >
              {showAll ? "عرض آخر 7 أيام فقط" : `عرض كل الـ ${rows.length} يومًا`}
            </button>
          )}
          <Link
            href="/gold-price"
            className="text-xs font-bold text-[#0C5A46] underline underline-offset-4"
          >
            كل الدول
          </Link>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#EDE4D3] text-right text-xs text-[#6B5B45]">
              <th className="py-2.5 font-bold">التاريخ</th>
              <th className="py-2.5 font-bold">عيار 24</th>
              <th className="py-2.5 font-bold">عيار 21</th>
              <th className="py-2.5 font-bold">عيار 18</th>
              <th className="py-2.5 font-bold">التغير اليومي</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((point, index) => (
              <tr
                key={point.date}
                className={`border-b border-[#F3EDE1] last:border-0 ${
                  !showAll && index >= 7 ? "hidden" : ""
                }`}
              >
                <td className="py-2.5 text-xs font-semibold text-[#5E6B66]">
                  {point.date}
                  {index === 0 && (
                    <span className="ms-1.5 rounded bg-[#FBF7EE] px-1.5 py-0.5 text-[10px] font-bold text-[#8A5A12]">
                      الأحدث
                    </span>
                  )}
                </td>
                <td className="py-2.5 font-bold tabular-nums text-[#083B2E]">
                  {point.price24.toLocaleString(locale)}
                </td>
                <td className="py-2.5 font-bold tabular-nums text-[#083B2E]">
                  {point.price21.toLocaleString(locale)}
                </td>
                <td className="py-2.5 font-semibold tabular-nums text-[#5E6B66]">
                  {point.price18.toLocaleString(locale)}
                </td>
                <td
                  className={`py-2.5 text-xs font-bold tabular-nums ${
                    point.changePct === null
                      ? "text-[#6B5B45]"
                      : point.changePct >= 0
                        ? "text-emerald-700"
                        : "text-rose-700"
                  }`}
                >
                  {point.changePct !== null
                    ? `${point.changePct >= 0 ? "▲" : "▼"} ${Math.abs(point.changePct).toFixed(2)}%`
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
