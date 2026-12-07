import type { Metadata } from "next";
import Link from "next/link";
import { AnalysisJsonLd } from "@/app/components/analysis/AnalysisJsonLd";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import { AnalysisReportView } from "@/app/components/analysis/AnalysisReportView";
import {
  ANALYSIS_BASE_PATH,
  ANALYSIS_BASE_PATH_EN,
  SITE_URL,
} from "@/app/components/analysis/config";
import { getLatestReport } from "@/app/components/analysis/data";
import { formatDateLong } from "@/app/components/analysis/format";
import { buildAnalysisMetadata } from "@/app/components/analysis/metadata";
import { Breadcrumbs } from "@/app/components/analysis/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const report = await getLatestReport("en");
  if (!report) {
    const canonical = `${SITE_URL}${ANALYSIS_BASE_PATH_EN}`;
    const title = "Daily Gold Price Analysis & XAU/USD Forecast | Adwatak";
    const description =
      "Daily XAU/USD gold technical & fundamental analysis, key support and resistance levels, and regional prices in USD, SAR, AED, and EGP.";
    const image = `${SITE_URL}/og/adwatak-analysis.png`;
    return {
      title: { absolute: title },
      description,
      alternates: {
        canonical,
        languages: {
          ar: `${SITE_URL}${ANALYSIS_BASE_PATH}`,
          en: canonical,
          "x-default": canonical,
        },
      },
      openGraph: {
        type: "article",
        locale: "en_US",
        siteName: "Adwatak",
        title,
        description,
        url: canonical,
        images: [{ url: image, width: 1200, height: 630, alt: title }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  }
  return buildAnalysisMetadata(report, {
    canonicalPath: ANALYSIS_BASE_PATH_EN,
    lang: "en",
    isLatest: true,
  });
}

export default async function EnglishAnalysisLatestPage() {
  const report = await getLatestReport("en");

  if (!report) {
    return (
      <AnalysisShell active="latest" lang="en">
        <div className="rounded-3xl border border-[#0B3B2E]/10 bg-white p-8 text-center">
          <h1 className="text-2xl font-black text-[#0B3B2E]">
            Daily XAU/USD Gold Analysis
          </h1>
          <h2 className="mt-4 text-base font-extrabold text-[#0B3B2E]">
            English edition status
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-[#77685A]">
            The English daily report is being prepared and will publish automatically on the next trading session. Meanwhile, you can read today's Arabic edition.
          </p>
          <Link
            href={ANALYSIS_BASE_PATH}
            className="mt-5 inline-flex rounded-full bg-[#0B3B2E] px-5 py-2.5 text-xs font-bold text-white"
          >
            Read Arabic Analysis
          </Link>
        </div>
      </AnalysisShell>
    );
  }

  const breadcrumbs = [
    { label: "Home", href: "/en" },
    { label: "Gold Analysis", href: ANALYSIS_BASE_PATH_EN },
    { label: formatDateLong(report.date, "en") },
  ];

  return (
    <AnalysisShell active="latest" lang="en">
      <Breadcrumbs items={breadcrumbs.slice(0, 2)} />
      <AnalysisJsonLd
        report={report}
        breadcrumbs={breadcrumbs.slice(0, 2)}
        canonicalPath={ANALYSIS_BASE_PATH_EN}
        lang="en"
      />
      <AnalysisReportView report={report} isLatest lang="en" />
    </AnalysisShell>
  );
}
