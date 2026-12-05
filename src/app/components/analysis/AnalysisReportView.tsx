import type { AnalysisReport } from "./types";
import { AnalysisExtras } from "./AnalysisExtras";
import { AnalysisHero } from "./AnalysisHero";
import { AnalysisSections } from "./AnalysisSections";
import { AnalysisSidebar } from "./AnalysisSidebar";

export function AnalysisReportView({
  report,
  isLatest = false,
}: {
  report: AnalysisReport;
  isLatest?: boolean;
}) {
  return (
    <div>
      <AnalysisHero report={report} isLatest={isLatest} />

      <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-8">
          <AnalysisSections report={report} />
        </div>
        <div className="lg:col-span-4">
          <AnalysisSidebar report={report} />
        </div>
      </div>

      <div className="mt-6">
        <AnalysisExtras report={report} />
      </div>
    </div>
  );
}
