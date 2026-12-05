import type { Metadata } from "next";
import Link from "next/link";
import { AnalysisArchiveCard } from "@/app/components/analysis/AnalysisArchiveCard";
import { AnalysisShell } from "@/app/components/analysis/AnalysisShell";
import {
  ANALYSIS_BASE_PATH,
  ANALYSIS_DISCLAIMER,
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

// The archive grows every trading day; never freeze it at build time.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  searchParams,
}: ArchivePageProps): Promise<Metadata> {
  const params = await searchParams;
  const requestedPage = parsePageParam(params.page);
  const safePage = (await getArchivePage(requestedPage)).pagination.page;
  return buildArchiveMetadata(safePage);
}

export default async function AnalysisArchivePage({
  searchParams,
}: ArchivePageProps) {
  const params = await searchParams;
  const requestedPage = parsePageParam(params.page);
  const { items, pagination } = await getArchivePage(requestedPage);
  const currentPage = pagination.page;

  const breadcrumbs = [
    { label: "الرئيسية", href: "/" },
    { label: "تحليل الذهب", href: ANALYSIS_BASE_PATH },
    { label: "الأرشيف" },
  ];

  return (
    <AnalysisShell active="archive">
      <Breadcrumbs items={breadcrumbs} />

      <SectionHeading
        as="h1"
        eyebrow="أرشيف أدواتك"
        title="أرشيف تحليل الذهب اليومي"
        description="كل تقرير منشور بتاريخه، بعنوانه ومستوياته وسيناريوهاته. ارجع لأي يوم، شارك الرابط، أو قارن بين تقارير الأيام السابقة."
        action={
          <ButtonLink
            href={ANALYSIS_BASE_PATH}
            variant="outline"
            className="w-fit text-xs"
            icon={<ArrowLeftIcon className="h-4 w-4" />}
          >
            آخر تقرير
          </ButtonLink>
        }
      />

      <div className="mt-4 flex items-center gap-2">
        <Badge tone="neutral">{pagination.total} تقارير منشورة</Badge>
        <Badge tone="gold">تحديث أيام التداول فقط</Badge>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#0B3B2E]/10 bg-white p-10 text-center">
          <h2 className="text-xl font-extrabold text-[#0B3B2E]">
            لا توجد تقارير منشورة بعد
          </h2>
          <p className="mt-2 text-sm leading-7 text-[#77685A]">
            أول تقرير هيظهر هنا بعد فتح السوق الأمريكي بساعة في أول يوم تداول.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <AnalysisArchiveCard key={`${item.date}-${item.lang}`} item={item} />
          ))}
        </div>
      )}

      {pagination.total > pagination.limit ? (
        <nav
          aria-label="صفحات الأرشيف"
          className="mt-8 flex items-center justify-center gap-2"
        >
          {currentPage > 1 ? (
            <Link
              href={
                currentPage === 2
                  ? `${ANALYSIS_BASE_PATH}/archive`
                  : `${ANALYSIS_BASE_PATH}/archive?page=${currentPage - 1}`
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B3B2E] transition hover:border-[#C9A24B]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
            >
              <ArrowRightIcon className="h-3.5 w-3.5" />
              السابق
            </Link>
          ) : null}

          <span className="rounded-full bg-[#0B3B2E] px-3.5 py-2 text-[11px] font-bold text-white">
            {currentPage} / {Math.max(1, Math.ceil(pagination.total / pagination.limit))}
          </span>

          {pagination.hasMore ? (
            <Link
              href={`${ANALYSIS_BASE_PATH}/archive?page=${currentPage + 1}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0B3B2E]/20 bg-white px-4 py-2 text-xs font-bold text-[#0B3B2E] transition hover:border-[#C9A24B]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24B]"
            >
              التالي
              <ArrowLeftIcon className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </nav>
      ) : null}

      <div className="mt-8 max-w-md">
        <CtaCard
          href={APP_DOWNLOAD_URL}
          title="عايز التحليل أول بأول؟"
          description="حمّل جرامك، وتابع تقرير اليوم والأسعار والمستويات في مكان واحد."
        />
        <p className="mt-4 text-[11px] leading-6 text-[#77685A]">
          {ANALYSIS_DISCLAIMER}
        </p>
      </div>
    </AnalysisShell>
  );
}
