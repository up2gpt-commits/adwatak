import { REPORT_LANG } from "../config";
import {
  errorResponse,
  isAuthorized,
  jsonResponse,
} from "../http";
import {
  isComexHoliday,
  isComexTradingDay,
  nextReportAt,
} from "../lib/holidays";
import { generateDailyReport } from "../lib/generator";
import {
  countPublishedReports,
  getLastPublishedDate,
  getLatestPublishedReport,
  getLatestRun,
} from "../lib/repository";
import { isValidDateKey, nyDateKey, nyTimeKey } from "../lib/time";
import type { Env } from "../types";

export async function handleAdminRequest(
  request: Request,
  env: Env,
  url: URL
): Promise<Response> {
  if (!env.CRON_SECRET) {
    return errorResponse(
      "NOT_CONFIGURED",
      "CRON_SECRET غير مضبوط على الـWorker.",
      503
    );
  }
  if (!isAuthorized(request, env)) {
    return errorResponse("UNAUTHORIZED", "غير مصرح.", 401);
  }

  const path = url.pathname.replace(/\/+$/, "");

  if (path === "/api/admin/analysis/status" && request.method === "GET") {
    const now = new Date();
    const [latest, lastRun, lastPublishedDate, publishedReports] =
      await Promise.all([
        getLatestPublishedReport(env, REPORT_LANG),
        getLatestRun(env),
        getLastPublishedDate(env, REPORT_LANG),
        countPublishedReports(env, REPORT_LANG),
      ]);

    return jsonResponse({
      status: "ok",
      nowNy: nyDateKey(now),
      nyTime: nyTimeKey(now),
      isTradingDay: isComexTradingDay(nyDateKey(now)),
      isHoliday: isComexHoliday(nyDateKey(now)),
      nextExpectedAt: nextReportAt(now),
      lastPublishedDate,
      publishedReports,
      latest: latest
        ? {
            date: latest.date,
            headline: latest.headline,
            verdict: latest.verdict,
            confidence: latest.confidence,
            isFallback: latest.isFallback,
            publishedAt: latest.publishedAt,
          }
        : null,
      lastRun,
    });
  }

  if (path === "/api/admin/analysis/run" && request.method === "POST") {
    let body: { date?: string; force?: boolean } = {};
    try {
      body = (await request.json()) as { date?: string; force?: boolean };
    } catch {
      // Empty body is valid; use today.
    }

    const now = new Date();
    const date = body.date || nyDateKey(now);
    if (!isValidDateKey(date)) {
      return errorResponse("INVALID_DATE", "صيغة التاريخ غير صالحة.", 400);
    }

    const result = await generateDailyReport(env, {
      now,
      date,
      trigger: "admin",
      force: body.force === true,
    });

    if (result.status === "failed") {
      return errorResponse(
        "INTERNAL_ERROR",
        result.error || "فشل توليد التقرير.",
        500
      );
    }

    return jsonResponse(result, result.status === "success" ? 200 : 202);
  }

  return errorResponse("NOT_FOUND", "المسار غير موجود.", 404);
}
