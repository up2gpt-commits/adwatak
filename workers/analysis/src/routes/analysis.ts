import {
  ARCHIVE_PAGE_SIZE,
  DEFAULT_FCM_TOPIC,
  REPORT_LANG,
} from "../config";
import { isFcmConfigured } from "../lib/fcm";
import {
  archiveResponse,
  errorResponse,
  readLang,
  readLimit,
  readPage,
  reportResponse,
} from "../http";
import { isComexHoliday, isComexTradingDay, nextReportAt } from "../lib/holidays";
import {
  countPublishedReports,
  getArchivePage,
  getLastPublishedDate,
  getLatestPublishedReport,
  getLatestRun,
  getPublishedReport,
} from "../lib/repository";
import { isStaleReport, isValidDateKey, nyDateKey, nyTimeKey } from "../lib/time";
import type { AnalysisLang, Env } from "../types";

function requireLang(url: URL): AnalysisLang | Response {
  const lang = readLang(url);
  if (!lang) {
    return errorResponse(
      "INVALID_LANG",
      "اللغة غير مدعومة. المتاح: ar, en",
      400
    );
  }
  return lang;
}

export async function handleAnalysisRequest(
  request: Request,
  env: Env,
  url: URL
): Promise<Response> {
  const path = url.pathname.replace(/\/+$/, "");

  if (path === "/api/analysis/latest") {
    const lang = requireLang(url);
    if (lang instanceof Response) return lang;

    const report = await getLatestPublishedReport(env, lang);
    if (!report) {
      return errorResponse(
        "NOT_FOUND",
        "لا يوجد تقرير منشور بعد.",
        404
      );
    }
    const now = new Date();
    return reportResponse(
      request,
      report,
      isStaleReport(report.date, now),
      report.date
    );
  }

  if (path === "/api/analysis/archive") {
    const lang = requireLang(url);
    if (lang instanceof Response) return lang;

    const page = readPage(url);
    const limit = readLimit(url, ARCHIVE_PAGE_SIZE);
    const archive = await getArchivePage(env, lang, page, limit);
    return archiveResponse(request, archive, lang);
  }

  if (path === "/api/analysis/health") {
    try {
      const db = await env.DB.prepare("SELECT 1 AS ok").first<{ ok: number }>();
      await env.CACHE.get("health:ping");
      const lastRun = await getLatestRun(env);
      const lastPublishedDate = await getLastPublishedDate(env, REPORT_LANG);
      const count = await countPublishedReports(env, REPORT_LANG);
      const lastPublishedDateEn = await getLastPublishedDate(env, "en");
      const countEn = await countPublishedReports(env, "en");
      const now = new Date();
      return new Response(
        JSON.stringify({
          status: db?.ok === 1 ? "ok" : "degraded",
          db: db?.ok === 1 ? "ok" : "error",
          kv: "ok",
          lastPublishedDate,
          publishedReports: count,
          lastPublishedDateEn,
          publishedReportsEn: countEn,
          fcmConfigured: isFcmConfigured(env),
          fcmTopic: env.FCM_TOPIC || DEFAULT_FCM_TOPIC,
          lastRun,
          nowNy: nyDateKey(now),
          nyTime: nyTimeKey(now),
          isTradingDay: isComexTradingDay(nyDateKey(now)),
          isHoliday: isComexHoliday(nyDateKey(now)),
          nextExpectedAt: nextReportAt(now),
        }),
        {
          status: db?.ok === 1 ? 200 : 503,
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "no-store",
          },
        }
      );
    } catch (error) {
      return errorResponse(
        "INTERNAL_ERROR",
        error instanceof Error ? error.message : "Health check failed",
        503
      );
    }
  }

  const dateMatch = path.match(/^\/api\/analysis\/(\d{4}-\d{2}-\d{2})$/);
  if (dateMatch) {
    const lang = requireLang(url);
    if (lang instanceof Response) return lang;

    const date = dateMatch[1];
    if (!isValidDateKey(date)) {
      return errorResponse("INVALID_DATE", "صيغة التاريخ غير صالحة.", 400);
    }

    const report = await getPublishedReport(env, date, lang);
    if (!report) {
      return errorResponse(
        "NOT_FOUND",
        "لا يوجد تقرير منشور لهذا التاريخ.",
        404
      );
    }
    return reportResponse(request, report, false, report.date);
  }

  return errorResponse("NOT_FOUND", "المسار غير موجود.", 404);
}
