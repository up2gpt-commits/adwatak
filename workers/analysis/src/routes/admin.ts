import { DEFAULT_FCM_TOPIC, REPORT_LANG } from "../config";
import {
  errorResponse,
  isAuthorized,
  jsonResponse,
} from "../http";
import { isFcmConfigured } from "../lib/fcm";
import {
  isComexHoliday,
  isComexTradingDay,
  nextReportAt,
} from "../lib/holidays";
import { generateDailyReport } from "../lib/generator";
import { sendReportPush } from "../lib/push";
import {
  countPublishedReports,
  getLastPublishedDate,
  getLatestPublishedReport,
  getLatestRun,
  getPublishedReport,
  getPushState,
} from "../lib/repository";
import { isValidDateKey, nyDateKey, nyTimeKey } from "../lib/time";
import type { AnalysisLang, Env } from "../types";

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

    let latestPush: Awaited<ReturnType<typeof getPushState>> | null = null;
    if (lastPublishedDate) {
      try {
        latestPush = await getPushState(
          env,
          lastPublishedDate,
          REPORT_LANG
        );
      } catch {
        // Status must still work while a pending migration is being applied.
      }
    }

    return jsonResponse({
      status: "ok",
      nowNy: nyDateKey(now),
      nyTime: nyTimeKey(now),
      isTradingDay: isComexTradingDay(nyDateKey(now)),
      isHoliday: isComexHoliday(nyDateKey(now)),
      nextExpectedAt: nextReportAt(now),
      lastPublishedDate,
      publishedReports,
      fcm: {
        configured: isFcmConfigured(env),
        topic: env.FCM_TOPIC || DEFAULT_FCM_TOPIC,
        latestPush,
      },
      latest: latest
        ? {
            date: latest.date,
            headline: latest.headline,
            verdict: latest.verdict,
            confidence: latest.confidence,
            isFallback: latest.isFallback,
            publishedAt: latest.publishedAt,
            pushSentAt: latestPush?.sentAt || null,
            pushError: latestPush?.error || null,
          }
        : null,
      lastRun,
    });
  }

  if (path === "/api/admin/analysis/run" && request.method === "POST") {
    let body: {
      date?: string;
      force?: boolean;
      lang?: AnalysisLang;
      skipPush?: boolean;
    } = {};
    try {
      body = (await request.json()) as {
        date?: string;
        force?: boolean;
        lang?: AnalysisLang;
        skipPush?: boolean;
      };
    } catch {
      // Empty body is valid; use today.
    }

    const now = new Date();
    const date = body.date || nyDateKey(now);
    if (!isValidDateKey(date)) {
      return errorResponse("INVALID_DATE", "صيغة التاريخ غير صالحة.", 400);
    }
    const lang: AnalysisLang = body.lang === "en" ? "en" : "ar";

    const result = await generateDailyReport(env, {
      now,
      date,
      lang,
      trigger: "admin",
      force: body.force === true,
      skipPush: body.skipPush === true,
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

  if (path === "/api/admin/analysis/push" && request.method === "POST") {
    let body: { date?: string; force?: boolean; lang?: AnalysisLang } = {};
    try {
      body = (await request.json()) as {
        date?: string;
        force?: boolean;
        lang?: AnalysisLang;
      };
    } catch {
      // Empty body is valid; use the latest published report.
    }

    if (body.date && !isValidDateKey(body.date)) {
      return errorResponse("INVALID_DATE", "صيغة التاريخ غير صالحة.", 400);
    }
    const lang: AnalysisLang = body.lang === "en" ? "en" : "ar";

    const report = body.date
      ? await getPublishedReport(env, body.date, lang)
      : await getLatestPublishedReport(env, lang);

    if (!report) {
      return errorResponse(
        "NOT_FOUND",
        "لا يوجد تقرير منشور لإرساله.",
        404
      );
    }

    const push = await sendReportPush(env, report, {
      force: body.force === true,
    });

    return jsonResponse(
      {
        status: push.status,
        date: report.date,
        lang: report.lang,
        reason: push.reason,
        messageId: push.messageId,
        error: push.error,
      },
      push.status === "failed" ? 502 : 200
    );
  }

  return errorResponse("NOT_FOUND", "المسار غير موجود.", 404);
}
