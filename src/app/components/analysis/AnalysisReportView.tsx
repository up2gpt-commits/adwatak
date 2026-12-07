import type { AnalysisLang, AnalysisReport } from "./types";
import { formatDateLong, formatDateTime, isSameNyDate } from "./format";
import { AnalysisExtras } from "./AnalysisExtras";
import { AnalysisHero } from "./AnalysisHero";
import { AnalysisSections } from "./AnalysisSections";
import { AnalysisSidebar } from "./AnalysisSidebar";
import { RegionalPricesStrip } from "./RegionalPricesStrip";

export function AnalysisReportView({
  report,
  isLatest = false,
  lang = "ar",
}: {
  report: AnalysisReport;
  isLatest?: boolean;
  lang?: AnalysisLang;
}) {
  const isEn = lang === "en";
  const isToday = isSameNyDate(report.date);
  return (
    <div>
      {isLatest && !isToday ? (
        <div className="mb-4 rounded-2xl border border-amber-300/70 bg-amber-50 px-4 py-3 text-xs font-bold leading-6 text-amber-900">
          {isEn
            ? `Latest published report: ${formatDateLong(report.date, "en")}. Next edition: ${formatDateTime(report.nextExpectedAt, "en")}.`
            : `آخر تقرير منشور: ${formatDateLong(report.date, "ar")}. الإصدار القادم: ${formatDateTime(report.nextExpectedAt, "ar")}.`}
        </div>
      ) : null}
      <AnalysisHero report={report} isLatest={isLatest} lang={lang} />
      <RegionalPricesStrip snapshot={report.snapshot} lang={lang} />

      <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-8">
          <AnalysisSections report={report} lang={lang} />
        </div>
        <div className="lg:col-span-4">
          <AnalysisSidebar report={report} lang={lang} />
        </div>
      </div>

      <div className="mt-6">
        <AnalysisExtras report={report} lang={lang} />
      </div>
    </div>
  );
}
