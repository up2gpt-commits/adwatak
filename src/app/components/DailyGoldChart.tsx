"use client";

import { useState } from "react";
import type { GoldHistoryPoint } from "@/lib/daily-data";

export default function DailyGoldChart({
  history,
  symbol,
  locale = "ar-SA-u-nu-latn",
}: {
  history: GoldHistoryPoint[];
  symbol: string;
  locale?: string;
}) {
  const points = history.length >= 2 ? history : [];
  const [activeIndex, setActiveIndex] = useState<number>(points.length - 1);

  if (points.length < 2) {
    return (
      <div className="rounded-2xl border border-[#E3D8C0] bg-white p-6 text-center text-sm text-[#6B5B45]">
        لا تتوفر بيانات كافية لرسم الحركة اليوم.
      </div>
    );
  }

  const width = 760;
  const height = 270;
  const padLeft = 58;
  const padRight = 20;
  const padY = 26;

  const all = points.flatMap((point) => [point.price21, point.price24]);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;

  const k21Values = points.map((p) => p.price21);
  const high21 = Math.max(...k21Values);
  const low21 = Math.min(...k21Values);

  const x = (index: number) =>
    padLeft + (index / (points.length - 1)) * (width - padLeft - padRight);
  const y = (value: number) =>
    height - padY - ((value - min) / span) * (height - padY * 2);

  const path = (field: "price21" | "price24") =>
    points
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${x(index).toFixed(1)} ${y(point[field]).toFixed(1)}`
      )
      .join(" ");

  const safeIndex = Math.min(Math.max(0, activeIndex), points.length - 1);
  const activePoint = points[safeIndex];
  const first = points[0];
  const last = points.at(-1)!;
  const yTicks = [max, min + span / 2, min];

  return (
    <section className="rounded-2xl border border-[#E3D8C0] bg-white p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#083B2E]">
            مخطط حركة سعر الذهب — آخر {points.length} يومًا
          </h2>
          <p className="mt-1 text-[11px] text-[#6B5B45]">
            من {first.date} إلى {last.date} · أعلى عيار 21:{" "}
            <strong className="text-[#083B2E]">{high21.toLocaleString(locale)}</strong> · أدنى:{" "}
            <strong className="text-[#083B2E]">{low21.toLocaleString(locale)}</strong> {symbol}
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-bold text-[#5E6B66]">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#C89B3C]" /> عيار 21
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#0C5A46]" /> عيار 24
          </span>
        </div>
      </div>

      {/* شريط قراءة النقطة المحددة */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FBF7EE] px-3.5 py-2 text-xs">
        <span className="font-bold text-[#6B5B45]">التاريخ: {activePoint.date}</span>
        <div className="flex flex-wrap gap-4 tabular-nums">
          <span className="font-extrabold text-[#8A5A12]">
            عيار 21: {activePoint.price21.toLocaleString(locale)} {symbol}
          </span>
          <span className="font-extrabold text-[#083B2E]">
            عيار 24: {activePoint.price24.toLocaleString(locale)} {symbol}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`رسم بياني لسعر الذهب عيار 21 و24 خلال آخر ${points.length} يومًا`}
        className="h-auto w-full select-none"
      >
        {yTicks.map((tick, i) => {
          const posY = y(tick);
          return (
            <g key={i}>
              <line
                x1={padLeft}
                x2={width - padRight}
                y1={posY}
                y2={posY}
                stroke="#EDE4D3"
                strokeDasharray="4 5"
              />
              <text
                x={padLeft - 8}
                y={posY + 4}
                textAnchor="end"
                fontSize="11"
                fill="#6B5B45"
              >
                {Math.round(tick).toLocaleString("en-US")}
              </text>
            </g>
          );
        })}

        <line
          x1={x(safeIndex)}
          x2={x(safeIndex)}
          y1={padY}
          y2={height - padY}
          stroke="#C89B3C"
          strokeOpacity="0.35"
          strokeDasharray="3 3"
        />

        <path
          d={path("price24")}
          fill="none"
          stroke="#0C5A46"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={path("price21")}
          fill="none"
          stroke="#C89B3C"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <circle cx={x(safeIndex)} cy={y(activePoint.price24)} r="5" fill="#0C5A46" />
        <circle cx={x(safeIndex)} cy={y(activePoint.price21)} r="5" fill="#C89B3C" />

        {/* مناطق تفاعل خفيفة لكل يوم */}
        {points.map((point, index) => {
          const step = (width - padLeft - padRight) / (points.length - 1);
          return (
            <rect
              key={point.date}
              x={x(index) - step / 2}
              y={padY}
              width={step}
              height={height - padY * 2}
              fill="transparent"
              className="cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            />
          );
        })}
      </svg>

      <div className="mt-1 flex justify-between px-2 text-[10px] font-semibold text-[#6B5B45]">
        <span>{first.date.slice(5)}</span>
        <span>{points[Math.floor(points.length / 2)].date.slice(5)}</span>
        <span>{last.date.slice(5)}</span>
      </div>
    </section>
  );
}
