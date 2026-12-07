import type { Metadata } from "next";
import Link from "next/link";
import { AnalysisArchiveCard } from "@/app/components/analysis/AnalysisArchiveCard";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import {
  ANALYSIS_BASE_PATH_EN,
  ANALYSIS_DISCLAIMER_EN,
  APP_DOWNLOAD_URL,
} from "@/app/components/analysis/config";
import { getArchivePage, parsePageParam } from "@/app/components/analysis/data";
import { buildArchiveMetadata } from "@/app/components/analysis/metadata";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Badge,
  Breadcrumbs,
  ButtonLink,
  CtaCard,
  SectionHeading,
} from "@/app/components/analysis/ui";

type ArchivePageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: ArchivePageProps): Promise<Metadata> {
  const params = await searchParams;
  const requestedPage = parsePageParam(params.page);
  const safePage = (await getArchivePage(requestedPage, undefined, "en")).pagination.page;
  return buildArchiveMetadata(safePage, "en");
}

export default async function EnglishAnalysisArchivePage({
  searchParams,
}: ArchivePageProps) {
  const params = await searchParams;
  const requestedPage = parsePageParam(params.page);
  const { items, pagination } = await getArchivePage(requestedPage, undefined, "en");
  const currentPage = pagination.page;

  const breadcrumbs = [
    { label: "Home", href: "/en" },
    { label: "Gold Analysis", href: ANALYSIS_BASE_PATH_EN },
    { label: "Archive" },
  ];

  return (
    <AnalysisShell active="archive" lang="en">
      <Breadcrumbs items={breadcrumbs} />

      <SectionHeading
        as="h1"
        eyebrow="Adwatak Archive"
        title="Daily Gold Analysis Archive"
        description="Every published XAU/USD daily report with key levels, probabilities, and regional gold prices in USD, SAR, AED, and EGP."
        action={
          <ButtonLink
            href={ANALYSIS_BASE_PATH_EN}
            variant="outline"
            className="w-fit text-xs"
            icon={<ArrowRightIcon className="h-4 w-4" />}
          >
            Latest Report
          </ButtonLink>
        }
      />

      <div className="mt-4 flex items-center gap-2">
        <Badge tone="neutral">{pagination.total} published reports</Badge>
        <Badge tone="gold">Trading days only</Badge>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#0B3B2E]/10 bg-white p-10 text-center">
          <h2 className="text-xl font-extrabold text-[#0B3B2E]">
            No English reports published yet
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#77685A]">
            Once the analysis worker publishes reports with lang=en, they will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <AnalysisArchiveCard key={`${item.date}-${item.lang}`} item={item} lang="en" />
          ))}
        </div>
      )}

      {pagination.total > pagination.limit ? (
        <nav aria-label="Archive pages" className="mt-8 flex items-center justify-center gap-2">
          {currentPage > 1 ? (
            <Link
              href={
                currentPage === 2
                  ? `${ANALYSIS_BASE_PATH_EN}/archive`
                  : `${ANALYSIS_BASE_PATH_EN}/archive?page=${currentPage - 1}`
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B3B2E]"
            >
              <ArrowLeftIcon className="h-3.5 w-3.5" />
              Previous
            </Link>
          ) : null}

          <span className="rounded-full bg-[#0B3B2E] px-3.5 py-2 text-[11px] font-bold text-white">
            {currentPage} / {Math.max(1, Math.ceil(pagination.total / pagination.limit))}
          </span>

          {pagination.hasMore ? (
            <Link
              href={`${ANALYSIS_BASE_PATH_EN}/archive?page=${currentPage + 1}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B3B2E]"
            >
              Next
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </nav>
      ) : null}

      <div className="mt-8 max-w-md">
        <CtaCard
          href={APP_DOWNLOAD_URL}
          title="Get Daily Gold Forecasts"
          description="Follow XAU/USD levels, scenarios, and regional gold prices in one place."
          buttonLabel="Get Gramak App"
          note="Free on Google Play."
          lang="en"
        />
        <p className="mt-4 text-[11px] leading-6 text-[#77685A]">
          {ANALYSIS_DISCLAIMER_EN}
        </p>
      </div>
    </AnalysisShell>
  );
}
