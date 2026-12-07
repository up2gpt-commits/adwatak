import Link from "next/link";
import { basePathFor } from "./config";
import { formatDateLong, getVerdictLabel, truncate } from "./format";
import type { AnalysisArchiveItem, AnalysisLang } from "./types";
import { ArrowLeftIcon, ArrowRightIcon, Badge, ProgressBar, ScorePill } from "./ui";

export function AnalysisArchiveCard({
  item,
  lang = "ar",
}: {
  item: AnalysisArchiveItem;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const base = basePathFor(lang);
  const verdictTone =
    item.verdict === "BULLISH"
      ? "green"
      : item.verdict === "BEARISH"
        ? "red"
        : "gold";

  return (
    <Link
      href={`${base}/${item.date}`}
      className="group flex h-full flex-col rounded-3xl border border-[#0B3B2E]/10 bg-white p-5 shadow-[0_18px_50px_-32px_rgba(11,59,46,0.25)] transition hover:-translate-y-0.5 hover:border-[#C9A24B]/50 hover:shadow-[0_24px_60px_-30px_rgba(11,59,46,0.35)]"
      aria-label={
        isEn
          ? `Read analysis for ${formatDateLong(item.date, "en")}`
          : `اقرأ تحليل ${formatDateLong(item.date, "ar")}`
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone="neutral">{formatDateLong(item.date, lang)}</Badge>
        <Badge tone={verdictTone}>{getVerdictLabel(item.verdict, lang)}</Badge>
      </div>

      <h2 className="mt-4 line-clamp-2 text-lg font-extrabold leading-8 text-[#0B3B2E] transition group-hover:text-[#8A6A1F]">
        {item.headline}
      </h2>

      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-7 text-[#77685A]">
        {truncate(item.summary, 180)}
      </p>

      <div className="mt-5 flex items-center gap-3">
        <ScorePill score={item.confidence} />
        <div className="min-w-0 flex-1">
          <ProgressBar
            value={item.confidence}
            tone={item.confidence >= 60 ? "green" : item.confidence <= 40 ? "red" : "gold"}
            className="h-1.5"
            label={isEn ? `Confidence ${item.confidence}%` : `درجة الثقة ${item.confidence}%`}
          />
        </div>
        {item.isFallback ? (
          <Badge tone="red">{isEn ? "Backup" : "احتياطي"}</Badge>
        ) : null}
      </div>

      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6A1F]">
        {isEn ? "Read full analysis" : "اقرأ التحليل"}
        {isEn ? (
          <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
        ) : (
          <ArrowLeftIcon className="h-4 w-4 transition group-hover:-translate-x-0.5" />
        )}
      </div>
    </Link>
  );
}
