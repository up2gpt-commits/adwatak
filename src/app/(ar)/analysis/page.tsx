import type { Metadata } from "next";
import { AnalysisJsonLd } from "@/app/components/analysis/AnalysisJsonLd";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import { AnalysisReportView } from "@/app/components/analysis/AnalysisReportView";
import { ANALYSIS_BASE_PATH } from "@/app/components/analysis/config";
import { getLatestReport } from "@/app/components/analysis/data";
import { formatDateLong } from "@/app/components/analysis/format";
import { buildAnalysisMetadata } from "@/app/components/analysis/metadata";
import { Breadcrumbs } from "@/app/components/analysis/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const report = await getLatestReport("ar");
  if (!report) return {};
  // Self-canonical على /analysis لتجميع قوة السيو على كلمات "تحليل الذهب اليوم"
  return buildAnalysisMetadata(report, {
    canonicalPath: ANALYSIS_BASE_PATH,
    lang: "ar",
    isLatest: true,
  });
}

export default async function AnalysisLatestPage() {
  const report = await getLatestReport("ar");
  if (!report) return null;

  const breadcrumbs = [
    { label: "الرئيسية", href: "/" },
    { label: "تحليل الذهب اليوم", href: ANALYSIS_BASE_PATH },
    { label: formatDateLong(report.date, "ar") },
  ];

  return (
    <AnalysisShell active="latest" lang="ar">
      <Breadcrumbs items={breadcrumbs.slice(0, 2)} />
      <AnalysisJsonLd
        report={report}
        breadcrumbs={breadcrumbs.slice(0, 2)}
        canonicalPath={ANALYSIS_BASE_PATH}
        lang="ar"
      />
      <AnalysisReportView report={report} isLatest lang="ar" />
    </AnalysisShell>
  );
}
