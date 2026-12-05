import {
  ARCHIVE_CACHE_CONTROL,
  REPORT_CACHE_CONTROL,
} from "./config";
import type {
  AnalysisArchiveResponse,
  AnalysisErrorResponse,
  AnalysisReport,
  AnalysisResponse,
  Env,
} from "./types";

export const CORS_HEADERS: Record<string, string> = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,authorization,if-none-match",
  "access-control-max-age": "86400",
};

export function jsonResponse(
  data: unknown,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

export function errorResponse(
  code: AnalysisErrorResponse["error"]["code"],
  message: string,
  status: number,
  extraHeaders: Record<string, string> = {}
): Response {
  const body: AnalysisErrorResponse = { error: { code, message } };
  return jsonResponse(body, status, {
    "cache-control": "no-store",
    ...extraHeaders,
  });
}

export function handleOptions(): Response {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export function etagForReport(report: AnalysisReport): string {
  return `"${report.date}-${report.lang}-${report.publishedAt}-${
    report.isFallback ? "fallback" : "ai"
  }"`;
}

export function etagForArchive(
  response: AnalysisArchiveResponse,
  lang: string
): string {
  const latest = response.items[0]?.publishedAt || "empty";
  return `"archive-${lang}-${response.pagination.page}-${response.pagination.limit}-${response.pagination.total}-${latest}"`;
}

export function notModified(request: Request, etag: string): boolean {
  const ifNoneMatch = request.headers.get("if-none-match");
  return Boolean(ifNoneMatch && ifNoneMatch === etag);
}

export function analysisResponse(
  report: AnalysisReport,
  isStale: boolean,
  lastPublishedDate: string
): AnalysisResponse {
  return {
    schemaVersion: 1,
    report,
    meta: {
      generatedAt: new Date().toISOString(),
      isStale,
      lastPublishedDate,
      cache: {
        etag: etagForReport(report),
        maxAge: 60,
        staleWhileRevalidate: 600,
      },
    },
  };
}

export function reportResponse(
  request: Request,
  report: AnalysisReport,
  isStale: boolean,
  lastPublishedDate: string
): Response {
  const etag = etagForReport(report);
  const headers = {
    "cache-control": REPORT_CACHE_CONTROL,
    etag,
  };
  if (notModified(request, etag)) {
    return new Response(null, { status: 304, headers: { ...CORS_HEADERS, ...headers } });
  }
  return jsonResponse(
    analysisResponse(report, isStale, lastPublishedDate),
    200,
    headers
  );
}

export function archiveResponse(
  request: Request,
  response: AnalysisArchiveResponse,
  lang: string
): Response {
  const etag = etagForArchive(response, lang);
  const headers = {
    "cache-control": ARCHIVE_CACHE_CONTROL,
    etag,
  };
  if (notModified(request, etag)) {
    return new Response(null, { status: 304, headers: { ...CORS_HEADERS, ...headers } });
  }
  return jsonResponse(response, 200, headers);
}

export function readLang(url: URL): "ar" | "en" | null {
  const raw = (url.searchParams.get("lang") || "ar").toLowerCase();
  if (raw === "ar") return "ar";
  if (raw === "en") return "en";
  return null;
}

export function readPage(url: URL): number {
  const value = Number.parseInt(url.searchParams.get("page") || "1", 10);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

export function readLimit(url: URL, fallback = 8): number {
  const value = Number.parseInt(
    url.searchParams.get("limit") || String(fallback),
    10
  );
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

export function isAuthorized(request: Request, env: Env): boolean {
  if (!env.CRON_SECRET) return false;
  const header = request.headers.get("authorization") || "";
  return header === `Bearer ${env.CRON_SECRET}`;
}
