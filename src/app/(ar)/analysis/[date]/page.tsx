import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnalysisJsonLd } from "@/app/components/analysis/AnalysisJsonLd";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import { AnalysisReportView } from "@/app/components/analysis/AnalysisReportView";
import {
  ANALYSIS_BASE_PATH,
} from "@/app/components/analysis/config";
import {
  getAdjacentReports,
  getArchiveItems,
  getReportByDate,
} from "@/app/components/analysis/data";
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

type PageProps = {
  params: Promise<{ date: string }>;
};

/**
 * Phase 1: only the sample dates are generated.
 * Phase 2: remove this flag and let D1/KV resolve any valid archive date.
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  return getArchiveItems().map((item) => ({ date: item.date }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { date } = await params;
  const report = getReportByDate(date);
  if (!report) return buildAnalysisNotFoundMetadata();
  return buildAnalysisMetadata(report);
}

export default async function AnalysisDatePage({ params }: PageProps) {
  const { date } = await params;
  const report = getReportByDate(date);
  if (!report) notFound();

  const breadcrumbs = [
    { label: "الرئيسية", href: "/" },
    { label: "تحليل الذهب", href: ANALYSIS_BASE_PATH },
    { label: formatDateLong(report.date) },
  ];
  const { previous, next } = getAdjacentReports(report.date);

  return (
    <AnalysisShell active="latest">
      <Breadcrumbs items={breadcrumbs} />
      <AnalysisJsonLd report={report} breadcrumbs={breadcrumbs} />
      <AnalysisReportView report={report} />

      <nav
        aria-label="التنقل بين التقارير"
        className="mt-6 grid gap-3 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`${ANALYSIS_BASE_PATH}/${previous.date}`}
            className="group rounded-2xl border border-[#0B3B2E]/10 bg-white p-4 transition hover:border-[#C9A24B]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
          >
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#8A6A1F]">
              <ArrowRightIcon className="h-3.5 w-3.5" />
              التقرير السابق
            </div>
            <div className="mt-2 text-xs font-semibold text-[#77685A]">
              {formatDateLong(previous.date)}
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
            href={`${ANALYSIS_BASE_PATH}/${next.date}`}
            className="group rounded-2xl border border-[#0B3B2E]/10 bg-white p-4 transition hover:border-[#C9A24B]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
          >
            <div className="flex items-center justify-end gap-2 text-[10px] font-bold text-[#8A6A1F]">
              التقرير التالي
              <ArrowLeftIcon className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 text-xs font-semibold text-[#77685A]">
              {formatDateLong(next.date)}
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
