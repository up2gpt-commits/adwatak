import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalysisJsonLd } from "@/app/components/analysis/AnalysisJsonLd";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import { AnalysisReportView } from "@/app/components/analysis/AnalysisReportView";
import {
  ANALYSIS_BASE_PATH,
  ANALYSIS_BASE_PATH_EN,
} from "@/app/components/analysis/config";
import { getAdjacentReports, getReportByDate } from "@/app/components/analysis/data";
import { formatDateLong } from "@/app/components/analysis/format";
import {
  buildAnalysisMetadata,
  buildAnalysisNotFoundMetadata,
} from "@/app/components/analysis/metadata";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Breadcrumbs,
} from "@/app/components/analysis/ui";

type PageProps = { params: Promise<{ date: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { date } = await params;
  const report = await getReportByDate(date, "en");
  if (!report) return buildAnalysisNotFoundMetadata("en");
  const arReport = await getReportByDate(date, "ar");
  return buildAnalysisMetadata(report, {
    canonicalPath: `${ANALYSIS_BASE_PATH_EN}/${report.date}`,
    lang: "en",
    hasAlternate: Boolean(arReport),
  });
}

export default async function EnglishAnalysisDatePage({ params }: PageProps) {
  const { date } = await params;
  const report = await getReportByDate(date, "en");
  if (!report) notFound();

  const arReport = await getReportByDate(date, "ar");
  const breadcrumbs = [
    { label: "Home", href: "/en" },
    { label: "Gold Analysis", href: ANALYSIS_BASE_PATH_EN },
    { label: formatDateLong(report.date, "en") },
  ];
  const { previous, next } = await getAdjacentReports(report.date, "en");

  return (
    <AnalysisShell
      active="latest"
      lang="en"
      switchHref={
        arReport
          ? `${ANALYSIS_BASE_PATH}/${report.date}`
          : ANALYSIS_BASE_PATH
      }
    >
      <Breadcrumbs items={breadcrumbs} />
      <AnalysisJsonLd
        report={report}
        breadcrumbs={breadcrumbs}
        canonicalPath={`${ANALYSIS_BASE_PATH_EN}/${report.date}`}
        lang="en"
      />
      <AnalysisReportView report={report} lang="en" />

      <nav
        aria-label="Report navigation"
        className="mt-6 grid gap-3 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`${ANALYSIS_BASE_PATH_EN}/${previous.date}`}
            className="group rounded-2xl border border-[#0B3B2E]/10 bg-white p-4 transition hover:border-[#C9A24B]/50"
          >
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#8A6A1F]">
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              Previous Report
            </div>
            <div className="mt-2 text-xs font-semibold text-[#77685A]">
              {formatDateLong(previous.date, "en")}
            </div>
            <div className="mt-1 line-clamp-2 text-sm font-bold leading-6 text-[#0B3B2E]">
              {previous.headline}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`${ANALYSIS_BASE_PATH_EN}/${next.date}`}
            className="group rounded-2xl border border-[#0B3B2E]/10 bg-white p-4 transition hover:border-[#C9A24B]/50"
          >
            <div className="flex items-center justify-end gap-2 text-[10px] font-bold text-[#8A6A1F]">
              Next Report
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 text-xs font-semibold text-[#77685A]">
              {formatDateLong(next.date, "en")}
            </div>
            <div className="mt-1 line-clamp-2 text-sm font-bold leading-6 text-[#0B3B2E]">
              {next.headline}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </AnalysisShell>
  );
}
