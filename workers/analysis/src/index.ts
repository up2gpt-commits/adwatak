import { handleAdminRequest } from "./routes/admin";
import { handleAdvisorRequest } from "./routes/advisor";
import { handleAnalysisRequest } from "./routes/analysis";
import { errorResponse, handleOptions } from "./http";
import { isComexTradingDay } from "./lib/holidays";
import { generateDailyReport } from "./lib/generator";
import { isPrimaryWindow, isRetryWindow, nyDateKey } from "./lib/time";
import type { Env } from "./types";

export default {
  async fetch(request: Request, env: Env, _ctx: ExecutionContext): Promise<Response> {
    if (request.method === "OPTIONS") {
      return handleOptions();
    }

    const url = new URL(request.url);
    try {
      if (url.pathname === "/api/analysis/advisor") {
        return await handleAdvisorRequest(request, env);
      }
      if (url.pathname.startsWith("/api/analysis")) {
        return await handleAnalysisRequest(request, env, url);
      }
      if (url.pathname.startsWith("/api/admin/analysis")) {
        return await handleAdminRequest(request, env, url);
      }
      return errorResponse("NOT_FOUND", "المسار غير موجود.", 404);
    } catch (error) {
      console.error("Unhandled analysis worker error", error);
      return errorResponse(
        "INTERNAL_ERROR",
        error instanceof Error ? error.message : "Unexpected error",
        500
      );
    }
  },

  async scheduled(
    controller: ScheduledController,
    env: Env,
    _ctx: ExecutionContext
  ): Promise<void> {
    const now = new Date(controller.scheduledTime);
    const date = nyDateKey(now);

    if (!isPrimaryWindow(now) && !isRetryWindow(now)) {
      console.log(
        JSON.stringify({
          event: "cron-skip",
          reason: "not-primary-or-retry-window",
          cron: controller.cron,
          date,
          now: now.toISOString(),
        })
      );
      return;
    }

    if (!isComexTradingDay(date)) {
      console.log(
        JSON.stringify({
          event: "cron-skip",
          reason: "weekend-or-holiday",
          cron: controller.cron,
          date,
        })
      );
      return;
    }

    const trigger = isPrimaryWindow(now) ? "cron-primary" : "cron-retry";
    // Publish both editions independently. An English failure must never block
    // the Arabic report (or vice versa); each language has its own D1 lock.
    for (const lang of ["ar", "en"] as const) {
      try {
        const result = await generateDailyReport(env, {
          now,
          date,
          lang,
          trigger,
          force: false,
        });

        console.log(
          JSON.stringify({
            event: "cron-result",
            cron: controller.cron,
            trigger,
            date,
            lang,
            status: result.status,
            reason: result.reason,
            runId: result.runId,
            dataQuality: result.dataQuality,
            error: result.error,
          })
        );
      } catch (error) {
        console.error(
          JSON.stringify({
            event: "cron-error",
            cron: controller.cron,
            trigger,
            date,
            lang,
            error: error instanceof Error ? error.message : String(error),
          })
        );
      }
    }
  },
};
