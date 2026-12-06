import type { GoldHistoryPoint } from "@/lib/daily-data";

export default function DailyGoldChart({
  history,
  symbol,
}: {
  history: GoldHistoryPoint[];
  symbol: string;
}) {
  const points = history.length >= 2 ? history : [];
  if (points.length < 2) {
    return (
      <div className="rounded-2xl border border-[#E3D8C0] bg-white p-6 text-center text-sm text-[#6B5B45]">
        لا تتوفر بيانات كافية لرسم الحركة اليوم.
      </div>
    );
  }

  const width = 720;
  const height = 260;
  const padX = 34;
  const padY = 26;
  const all = points.flatMap((point) => [point.price21, point.price24]);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const span = max - min || 1;
  const x = (index: number) =>
    padX + (index / (points.length - 1)) * (width - padX * 2);
  const y = (value: number) =>
    height - padY - ((value - min) / span) * (height - padY * 2);
  const path = (field: "price21" | "price24") =>
    points
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"} ${x(index).toFixed(1)} ${y(
            point[field]
          ).toFixed(1)}`
      )
      .join(" ");
  const last = points.at(-1)!;
  const first = points[0];

  return (
    <div className="rounded-2xl border border-[#E3D8C0] bg-white p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-extrabold text-[#083B2E]">
            حركة السعر — آخر {points.length} يوم
          </h2>
          <p className="mt-1 text-[11px] text-[#6B5B45]">
            من {first.date} إلى {last.date} · {symbol}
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

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`رسم بياني لسعر الذهب عيار 21 و24 آخر ${points.length} يوم`}
        className="h-auto w-full"
      >
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1={padX}
            x2={width - padX}
            y1={padY + ratio * (height - padY * 2)}
            y2={padY + ratio * (height - padY * 2)}
            stroke="#EDE4D3"
            strokeDasharray="4 5"
          />
        ))}
        <path d={path("price24")} fill="none" stroke="#0C5A46" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d={path("price21")} fill="none" stroke="#C89B3C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={x(points.length - 1)} cy={y(last.price24)} r="4" fill="#0C5A46" />
        <circle cx={x(points.length - 1)} cy={y(last.price21)} r="4" fill="#C89B3C" />
      </svg>

      <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#6B5B45]">
        <span>{first.date.slice(5)}</span>
        <span>{last.date.slice(5)}</span>
      </div>
    </div>
  );
}
