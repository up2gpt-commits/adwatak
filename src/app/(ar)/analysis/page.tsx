import type { Metadata } from "next";
import { AnalysisJsonLd } from "@/app/components/analysis/AnalysisJsonLd";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import { AnalysisReportView } from "@/app/components/analysis/AnalysisReportView";
import { ANALYSIS_BASE_PATH } from "@/app/components/analysis/config";
import { getLatestReport } from "@/app/components/analysis/data";
import { formatDateLong } from "@/app/components/analysis/format";
import { buildAnalysisMetadata } from "@/app/components/analysis/metadata";
import { Breadcrumbs } from "@/app/components/analysis/ui";

// Always read the latest published report on an edge-cache miss. The site
// worker caches the rendered HTML for a short window (see worker-cache.js).
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const report = await getLatestReport();
  return buildAnalysisMetadata(report, {
    canonicalPath: `${ANALYSIS_BASE_PATH}/${report.date}`,
  });
}

export default async function AnalysisLatestPage() {
  const report = await getLatestReport();
  const breadcrumbs = [
    { label: "الرئيسية", href: "/" },
    { label: "تحليل الذهب", href: ANALYSIS_BASE_PATH },
    { label: formatDateLong(report.date) },
  ];

  return (
    <AnalysisShell active="latest">
      <Breadcrumbs items={breadcrumbs.slice(0, 2)} />
      <AnalysisJsonLd report={report} breadcrumbs={breadcrumbs} />
      <AnalysisReportView report={report} isLatest />
    </AnalysisShell>
  );
}
