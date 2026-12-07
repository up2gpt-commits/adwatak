import type { AnalysisLang, AnalysisReport } from "./types";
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
  return (
    <div>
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
