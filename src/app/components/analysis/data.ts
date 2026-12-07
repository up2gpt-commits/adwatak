import { cache } from "react";
import type {
  AnalysisArchiveItem,
  AnalysisArchiveResponse,
  AnalysisLang,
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

async function fetchAnalysis<T>(path: string): Promise<T | null> {
  const response = await fetch(`${ANALYSIS_API_BASE_URL}${path}`, {
    headers: { accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  // 404 = no report/date; 400 = this worker build does not support the
  // requested language yet (e.g. lang=en before English generation ships).
  // Both are a clean "no data" for the page, not a 500.
  if (response.status === 404 || response.status === 400) return null;
  if (!response.ok) {
    throw new Error(
      `Analysis API ${response.status} for ${path.replace(/\?.*$/, "")}`
    );
  }

  return (await response.json()) as T;
}

const HIDDEN_AI_SOURCE_PATTERN = /deepseek|openai|chatgpt|claude|gemini|llm/i;

/** Keep model/vendor names out of the public report payload (E-E-A-T). */
function sanitizeReport(report: AnalysisReport): AnalysisReport {
  const original = report.sources ?? [];
  const sources = original.filter(
    (source) =>
      source &&
      source !== "unavailable" &&
      !HIDDEN_AI_SOURCE_PATTERN.test(source)
  );
  return sources.length === original.length ? report : { ...report, sources };
}

export const getLatestReport = cache(
  async (lang: AnalysisLang = "ar"): Promise<AnalysisReport | null> => {
    const data = await fetchAnalysis<AnalysisResponse>(
      `/api/analysis/latest?lang=${lang}`
    );
    if (data?.report && data.report.lang === lang) return sanitizeReport(data.report);

    // A report in the wrong language must never be rendered as if it were the
    // requested locale. For English, return null so the page can show its
    // intentional fallback until the worker publishes lang=en.
    if (lang === "ar") {
      throw new Error("No published analysis report is available yet");
    }
    return null;
  }
);

export const getReportByDate = cache(
  async (
    date: string,
    lang: AnalysisLang = "ar"
  ): Promise<AnalysisReport | undefined> => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return undefined;
    const data = await fetchAnalysis<AnalysisResponse>(
      `/api/analysis/${encodeURIComponent(date)}?lang=${lang}`
    );
    return data?.report?.lang === lang ? sanitizeReport(data.report) : undefined;
  }
);

export const getArchivePage = cache(
  async (
    page = 1,
    limit = ARCHIVE_PAGE_SIZE,
    lang: AnalysisLang = "ar"
  ): Promise<AnalysisArchiveResponse> => {
    const safePage = Math.max(1, Math.floor(page));
    const safeLimit = Math.min(
      ARCHIVE_MAX_LIMIT,
      Math.max(1, Math.floor(limit))
    );
    const data = await fetchAnalysis<AnalysisArchiveResponse>(
      `/api/analysis/archive?lang=${lang}&page=${safePage}&limit=${safeLimit}`
    );
    if (!data) {
      return {
        schemaVersion: 1,
        items: [],
        pagination: { page: safePage, limit: safeLimit, total: 0, hasMore: false },
      };
    }
    // Never show cards from another locale if the worker fell back to Arabic.
    const items = data.items.filter((item) => item.lang === lang);
    if (items.length !== data.items.length) {
      return {
        schemaVersion: 1,
        items,
        pagination: { ...data.pagination, total: items.length, hasMore: false },
      };
    }
    return data;
  }
);

export const getAdjacentReports = cache(
  async (
    date: string,
    lang: AnalysisLang = "ar"
  ): Promise<{
    previous?: AnalysisArchiveItem;
    next?: AnalysisArchiveItem;
  }> => {
    const items: AnalysisArchiveItem[] = [];
    let page = 1;

    while (page <= 10) {
      const data = await getArchivePage(page, ARCHIVE_MAX_LIMIT, lang);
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
