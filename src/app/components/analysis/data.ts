import { cache } from "react";
import type {
  AnalysisArchiveItem,
  AnalysisArchiveResponse,
  AnalysisReport,
  AnalysisResponse,
} from "./types";

const ANALYSIS_API_BASE_URL = (
  process.env.ANALYSIS_API_BASE_URL ??
  "https://adwatak-analysis.adwatak.workers.dev"
).replace(/\/+$/, "");

const ARCHIVE_PAGE_SIZE = 8;
const ARCHIVE_MAX_LIMIT = 50;
const REQUEST_TIMEOUT_MS = 12_000;

/**
 * Phase 2 data adapter.
 *
 * The public pages only talk to these functions. They read the published
 * analysis from the standalone analysis Worker through its public API.
 * The site edge cache (worker-cache.js) controls how long the rendered HTML
 * is reused, so these fetches stay fresh on a cache miss.
 */
async function fetchAnalysis<T>(path: string): Promise<T | null> {
  const response = await fetch(`${ANALYSIS_API_BASE_URL}${path}`, {
    headers: { accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(
      `Analysis API ${response.status} for ${path.replace(/\?.*$/, "")}`
    );
  }

  return (await response.json()) as T;
}

export const getLatestReport = cache(async (): Promise<AnalysisReport> => {
  const data = await fetchAnalysis<AnalysisResponse>(
    "/api/analysis/latest?lang=ar"
  );
  if (!data?.report) {
    throw new Error("No published analysis report is available yet");
  }
  return data.report;
});

export const getReportByDate = cache(
  async (date: string): Promise<AnalysisReport | undefined> => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined;
    const data = await fetchAnalysis<AnalysisResponse>(
      `/api/analysis/${encodeURIComponent(date)}?lang=ar`
    );
    return data?.report;
  }
);

export const getArchivePage = cache(
  async (
    page = 1,
    limit = ARCHIVE_PAGE_SIZE
  ): Promise<AnalysisArchiveResponse> => {
    const safePage = Math.max(1, Math.floor(page));
    const safeLimit = Math.min(
      ARCHIVE_MAX_LIMIT,
      Math.max(1, Math.floor(limit))
    );
    const data = await fetchAnalysis<AnalysisArchiveResponse>(
      `/api/analysis/archive?lang=ar&page=${safePage}&limit=${safeLimit}`
    );
    if (!data) throw new Error("Analysis archive is unavailable");
    return data;
  }
);

/**
 * Adjacent reports for the date-page navigation.
 *
 * Archive pages are capped at 50 items, so walk the pages until the current
 * date is found. A cap avoids unbounded subrequests if the archive grows.
 */
export const getAdjacentReports = cache(
  async (
    date: string
  ): Promise<{
    previous?: AnalysisArchiveItem;
    next?: AnalysisArchiveItem;
  }> => {
    const items: AnalysisArchiveItem[] = [];
    let page = 1;

    while (page <= 10) {
      const data = await getArchivePage(page, ARCHIVE_MAX_LIMIT);
      items.push(...data.items);
      if (!data.pagination.hasMore) break;
      page += 1;
    }

    const index = items.findIndex((item) => item.date === date);
    if (index < 0) return {};
    return {
      previous: items[index + 1],
      next: items[index - 1],
    };
  }
);

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number.parseInt(raw ?? "1", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

export { ARCHIVE_PAGE_SIZE };
