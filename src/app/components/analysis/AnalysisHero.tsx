import type { ReactNode } from "react";
import {
  deriveRegionalPrices,
  formatDateLong,
  formatDateTime,
  formatPercent,
  getVerdictLabel,
} from "./format";
import type { AnalysisLang, AnalysisReport } from "./types";
import { Badge, CalendarIcon, Money, SparkIcon, cx } from "./ui";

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
      {detail ? <div className="mt-1 text-[10px] text-white/70">{detail}</div> : null}
    </div>
  );
}

function ConfidenceRing({ value, lang }: { value: number; lang: AnalysisLang }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div
      className="relative grid h-[92px] w-[92px] shrink-0 place-items-center rounded-full"
      style={{
        background: `conic-gradient(#C9A24B ${safe * 3.6}deg, rgba(255,255,255,0.12) 0)`,
      }}
      role="img"
      aria-label={lang === "en" ? `Confidence ${safe}%` : `درجة الثقة ${safe}%`}
    >
      <div className="grid h-[78px] w-[78px] place-items-center rounded-full bg-[#0B3B2E] text-center">
        <div>
          <div className="text-xl font-extrabold leading-none text-[#F8F2E6]">
            {safe}%
          </div>
          <div className="mt-1 text-[9px] text-white/70">
            {lang === "en" ? "Confidence" : "ثقة"}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AnalysisHero({
  report,
  isLatest = false,
  lang = "ar",
}: {
  report: AnalysisReport;
  isLatest?: boolean;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const positive = report.snapshot.changePercent >= 0;
  const changeLabel = formatPercent(report.snapshot.changePercent);
  const regional = deriveRegionalPrices(report.snapshot);

  const verdictTone =
    report.verdict === "BULLISH"
      ? "green"
      : report.verdict === "BEARISH"
        ? "red"
        : "gold";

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

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="dark">
                <SparkIcon className="h-3.5 w-3.5 text-[#E9CB84]" />
                {isEn ? "Adwatak Daily Gold Analysis" : "تحليل أدواتك اليومي للذهب"}
              </Badge>
              <Badge tone="dark">
                <CalendarIcon className="h-3.5 w-3.5 text-[#E9CB84]" />
                {formatDateLong(report.date, lang)}
              </Badge>
              {isLatest ? (
                <Badge tone="gold">{isEn ? "Latest Report" : "آخر تقرير منشور"}</Badge>
              ) : null}
              {report.isFallback ? (
                <Badge tone="red">{isEn ? "Backup Edition" : "نسخة احتياطية"}</Badge>
              ) : null}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <Badge tone={verdictTone}>
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {getVerdictLabel(report.verdict, lang)}
              </Badge>
              <span className="text-[11px] text-white/70">
                {isEn
                  ? `Published ${formatDateTime(report.publishedAt, "en")}`
                  : `تقرير منشور ${formatDateTime(report.publishedAt, "ar")} بتوقيت القاهرة`}
              </span>
            </div>

            <h1
              id="analysis-headline"
              className="mt-4 max-w-3xl text-3xl font-black leading-[1.3] text-[#F8F2E6] sm:text-4xl lg:text-[2.6rem]"
            >
              {report.headline}
            </h1>

            <p className="analysis-summary mt-4 max-w-3xl text-sm leading-8 text-[#D8CDBB] sm:text-base">
              {report.summary}
            </p>
          </div>

          <ConfidenceRing value={report.confidence} lang={lang} />
        </div>

        {isEn ? (
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <MetricCard
              label="Spot Gold (XAU/USD)"
              value={<Money value={regional.usd.ounce} symbol="$" position="before" className="text-white" />}
              detail={`Session candle: ${formatDateLong(report.snapshot.candleDate, "en")}`}
            />
            <MetricCard
              label="24K Gold / Gram (USD)"
              value={<Money value={regional.usd.k24} symbol="$" position="before" className="text-white" />}
              detail="Pure 99.9% bullion spot"
            />
            <MetricCard
              label="21K Gold / Gram (USD)"
              value={<Money value={regional.usd.k21} symbol="$" position="before" className="text-white" />}
              detail={`SAR ${regional.sar.k21} · AED ${regional.aed.k21}`}
            />
            <MetricCard
              label="Daily Change"
              value={<span className="tabular-nums">{positive ? "▲" : "▼"} {changeLabel}</span>}
              detail="vs previous session close"
              tone={positive ? "positive" : "negative"}
            />
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <MetricCard
              label="الأوقية العالمية (XAU/USD)"
              value={<Money value={regional.usd.ounce} symbol="$" position="before" className="text-white" />}
              detail={`آخر شمعة: ${formatDateLong(report.snapshot.candleDate, "ar")}`}
            />
            <MetricCard
              label="السعودية — عيار 21"
              value={<Money value={regional.sar.k21} symbol="ر.س" position="after" className="text-white" />}
              detail={`عيار 24: ${regional.sar.k24} ر.س`}
            />
            <MetricCard
              label="مصر — عيار 21"
              value={<Money value={regional.egp.k21} symbol="ج.م" position="after" className="text-white" />}
              detail={`الإمارات عيار 21: ${regional.aed.k21} د.إ`}
            />
            <MetricCard
              label="تغير اليوم"
              value={<span className="tabular-nums">{positive ? "▲" : "▼"} {changeLabel}</span>}
              detail="مقارنة بإغلاق الجلسة السابقة"
              tone={positive ? "positive" : "negative"}
            />
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-white/70">
          <span>
            {isEn
              ? `Next report: ${formatDateTime(report.nextExpectedAt, "en")}`
              : `التقرير القادم: ${formatDateTime(report.nextExpectedAt, "ar")} بتوقيت القاهرة`}
          </span>
          <span>•</span>
          <span>
            {isEn
              ? "Trading days only — Monday to Friday"
              : "أيام التداول فقط — الاثنين إلى الجمعة"}
          </span>
        </div>
      </div>
    </article>
  );
}
