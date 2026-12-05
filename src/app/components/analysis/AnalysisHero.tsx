import type { ReactNode } from "react";
import {
  formatDateLong,
  formatDateTime,
  formatPercent,
  formatPriceNumber,
} from "./format";
import type { AnalysisReport } from "./types";
import {
  Badge,
  CalendarIcon,
  Money,
  SparkIcon,
  VerdictBadge,
  cx,
} from "./ui";

function MetricCard({
  label,
  value,
  detail,
  tone = "default",
}: {
  label: string;
  value: ReactNode;
  detail?: string;
  tone?: "default" | "positive" | "negative";
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3.5 sm:p-4">
      <div className="text-[11px] font-medium text-white/70">{label}</div>
      <div
        className={cx(
          "mt-1.5 text-lg font-extrabold leading-tight sm:text-xl",
          tone === "positive" && "text-emerald-300",
          tone === "negative" && "text-rose-300",
          tone === "default" && "text-[#F8F2E6]"
        )}
      >
        {value}
      </div>
      {detail ? (
        <div className="mt-1 text-[10px] text-white/70">{detail}</div>
      ) : null}
    </div>
  );
}

function ConfidenceRing({ value }: { value: number }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div
      className="relative grid h-[92px] w-[92px] shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(#C9A24B ${safe * 3.6}deg, rgba(255,255,255,0.12) 0)`,
      }}
      role="img"
      aria-label={`درجة الثقة ${safe}%`}
    >
      <div className="grid h-[78px] w-[78px] place-items-center rounded-full bg-[#0B3B2E] text-center">
        <div>
          <div className="text-xl font-extrabold leading-none text-[#F8F2E6]">
            {safe}%
          </div>
          <div className="mt-1 text-[9px] text-white/70">ثقة</div>
        </div>
      </div>
    </div>
  );
}

export function AnalysisHero({
  report,
  isLatest = false,
}: {
  report: AnalysisReport;
  isLatest?: boolean;
}) {
  const positive = report.snapshot.changePercent >= 0;
  const changeLabel = formatPercent(report.snapshot.changePercent);

  return (
    <article
      className="relative overflow-hidden rounded-[2rem] border border-[#C9A24B]/20 bg-gradient-to-br from-[#0B3B2E] via-[#0A3328] to-[#061E17] p-5 text-white shadow-[0_30px_90px_-40px_rgba(11,59,46,0.9)] sm:p-7 lg:p-9"
      aria-labelledby="analysis-headline"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(201,162,75,0.25), transparent 38%), radial-gradient(circle at 100% 100%, rgba(233,203,132,0.12), transparent 42%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-[#C9A24B]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full border border-[#C9A24B]/10"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="dark">
                <SparkIcon className="h-3.5 w-3.5 text-[#E9CB84]" />
                تحليل جرامك اليومي
              </Badge>
              <Badge tone="dark">
                <CalendarIcon className="h-3.5 w-3.5 text-[#E9CB84]" />
                {formatDateLong(report.date)}
              </Badge>
              {isLatest ? <Badge tone="gold">آخر تقرير منشور</Badge> : null}
              {report.isFallback ? <Badge tone="red">نسخة احتياطية</Badge> : null}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <VerdictBadge verdict={report.verdict} />
              <span className="text-[11px] text-white/70">
                تقرير منشور {formatDateTime(report.publishedAt)} بتوقيت القاهرة
              </span>
            </div>

            <h1
              id="analysis-headline"
              className="mt-4 max-w-3xl text-3xl font-black leading-[1.3] text-[#F8F2E6] sm:text-4xl lg:text-[2.7rem]"
            >
              {report.headline}
            </h1>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-[#D8CDBB] sm:text-base">
              {report.summary}
            </p>
          </div>

          <ConfidenceRing value={report.confidence} />
        </div>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          <MetricCard
            label="عيار 21 / جرام"
            value={
              <Money
                value={report.snapshot.currentEgp21}
                symbol="ج.م"
                position="after"
                className="text-white"
              />
            }
            detail={`آخر شمعة مكتملة: ${formatDateLong(report.snapshot.candleDate)}`}
          />
          <MetricCard
            label="الأوقية العالمية"
            value={
              <Money
                value={report.snapshot.ounceUsd}
                symbol="$"
                position="before"
                className="text-white"
              />
            }
            detail="سعر الأونصة بالدولار"
          />
          <MetricCard
            label="دولار / جنيه"
            value={
              <span className="tabular-nums">
                {formatPriceNumber(report.snapshot.usdToEgp)}
              </span>
            }
            detail="سعر الصرف المستخدم"
          />
          <MetricCard
            label="تغير اليوم"
            value={
              <span className="tabular-nums">
                {positive ? "▲" : "▼"} {changeLabel}
              </span>
            }
            detail="مقارنة بإغلاق الجلسة السابقة"
            tone={positive ? "positive" : "negative"}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-white/70">
          <span>
            التقرير القادم: {formatDateTime(report.nextExpectedAt)} بتوقيت القاهرة
          </span>
          <span>•</span>
          <span>أيام التداول فقط — الاثنين إلى الجمعة</span>
        </div>
      </div>
    </article>
  );
}
