import { sampleArchiveItems, sampleReports } from "./sample-data";
import type {
  AnalysisArchiveItem,
  AnalysisArchiveResponse,
  AnalysisReport,
} from "./types";

const ARCHIVE_PAGE_SIZE = 8;

/**
 * Phase 1 data adapter.
 *
 * The public pages only talk to these functions. In phase 2 replace the bodies
 * with D1/KV reads (or fetch the public API) without touching the components.
 */
export function getLatestReport(): AnalysisReport {
  const sorted = [...sampleReports].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sorted[0];
  if (!latest) throw new Error("No sample analysis reports configured");
  return latest;
}

export function getReportByDate(date: string): AnalysisReport | undefined {
  return sampleReports.find((report) => report.date === date);
}

export function getArchiveItems(): AnalysisArchiveItem[] {
  return [...sampleArchiveItems].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArchivePage(page = 1): AnalysisArchiveResponse {
  const items = getArchiveItems();
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / ARCHIVE_PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * ARCHIVE_PAGE_SIZE;
  const pageItems = items.slice(start, start + ARCHIVE_PAGE_SIZE);

  return {
    schemaVersion: 1,
    items: pageItems,
    pagination: {
      page: safePage,
      limit: ARCHIVE_PAGE_SIZE,
      total,
      hasMore: start + ARCHIVE_PAGE_SIZE < total,
    },
  };
}

export function getAdjacentReports(date: string): {
  previous?: AnalysisArchiveItem;
  next?: AnalysisArchiveItem;
} {
  const items = getArchiveItems();
  const index = items.findIndex((item) => item.date === date);
  if (index < 0) return {};
  return {
    previous: items[index + 1],
    next: items[index - 1],
  };
}

export function parsePageParam(value: string | string[] | undefined): number {
  const raw = Array.isArray(value) ? value[0] : value;
  const page = Number.parseInt(raw ?? "1", 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

export { ARCHIVE_PAGE_SIZE };
